import { expect, test } from "vitest";

import { contractScenarios, questionNodeById } from "./flow-paths";
import { askedCopyIds } from "./merkmal-coverage";

/**
 * The energy questions offer kWh/(m²a) bands. Their edges must match the
 * thresholds of the Orientierungshilfe ("größer als 145", "kleiner als 120").
 * Per Mietspiegel, thresholds for an Energiebedarfskennwert are 20 % higher.
 */
type Band = { lo: number; hi: number; label: string };

function parseBand(label: string): Band {
  const between = /Zwischen (\d+) und (\d+)/i.exec(label);
  if (between) return { lo: +between[1], hi: +between[2], label };
  const above = /Größer als (\d+)/i.exec(label);
  if (above) return { lo: +above[1] + 1, hi: Infinity, label };
  const below = /Kleiner als (\d+)/i.exec(label);
  if (below) return { lo: 0, hi: +below[1] - 1, label };
  throw new Error(`Unknown band: ${label}`);
}

// Orientierungshilfe zur Spanneneinordnung, Merkmalgruppe Gebäude.
const upperThresholds = {
  "2015": [170, 210, 250],
  "2017": [155, 195, 235],
  "2019": [155, 195, 235],
  "2021": [155, 195, 235],
  "2023": [155, 195, 235],
  "2024": [145, 195, 235],
  "2026": [145, 195, 235],
};
const lowerThresholds = [120, 100, 80];

/** Problems in the bands of one question copy, in words. */
function bandProblems(labels: string[], above: number[], below: number[]) {
  const bands = labels.map(parseBand).sort((a, b) => a.lo - b.lo);
  const problems: string[] = [];
  bands.slice(1).forEach((band, i) => {
    const previous = bands[i];
    if (band.lo !== previous.hi + 1)
      problems.push(
        `gap/overlap between "${previous.label}" and "${band.label}"`,
      );
  });
  for (const t of above) {
    // "größer als t": the first value counting as worse is floor(t) + 1.
    const start = Math.floor(t) + 1;
    if (!bands.some((b) => b.lo === start))
      problems.push(`no band starts at ${start} (größer als ${t})`);
  }
  for (const t of below) {
    // "kleiner als t": the last value counting as better is ceil(t) - 1.
    const end = Math.ceil(t) - 1;
    if (!bands.some((b) => b.hi === end))
      problems.push(`no band ends at ${end} (kleiner als ${t})`);
  }
  return problems;
}

const cases = contractScenarios()
  .filter((s) => s.label.startsWith("unterschrieben"))
  .flatMap((scenario) =>
    (["Energieverbrauchskennwert", "Energiebedarfskennwert"] as const).map(
      (alias) => ({ jahr: scenario.jahr, alias, scenario }),
    ),
  );

test.each(cases)(
  "$jahr: $alias bands match the thresholds",
  ({ jahr, alias, scenario }) => {
    const factor = alias === "Energiebedarfskennwert" ? 1.2 : 1;
    const ids = askedCopyIds(alias, scenario);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const labels = (questionNodeById.get(id)!.answer.options ?? []).map(
        (o) => o.text ?? "",
      );
      expect(
        bandProblems(
          labels,
          upperThresholds[jahr].map((t) => Math.round(t * factor * 100) / 100),
          lowerThresholds.map((t) => Math.round(t * factor * 100) / 100),
        ),
      ).toEqual([]);
    }
  },
);
