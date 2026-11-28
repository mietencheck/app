import { expect, test } from "vitest";

import { getMerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import {
  contractScenarios,
  reachQuestions,
} from "~/form/verification/flow-paths";

const positive = [
  "[Gebäude+] Energieverbrauchskennwert kleiner als 120",
  "[Gebäude+] Energieverbrauchskennwert kleiner als 100",
  "[Gebäude+] Energieverbrauchskennwert kleiner als 80",
] as const;
const negative = [
  "[Gebäude-] Energieverbrauchskennwert größer als 170/155/145",
  "[Gebäude-] Energieverbrauchskennwert größer als 210/195",
  "[Gebäude-] Energieverbrauchskennwert größer als 250/235",
] as const;

const bands = [
  { antwort: "---", checked: negative },
  { antwort: "--", checked: negative.slice(0, 2) },
  { antwort: "-", checked: negative.slice(0, 1) },
  { antwort: "0", checked: [] },
  { antwort: "+", checked: positive.slice(0, 1) },
  { antwort: "++", checked: positive.slice(0, 2) },
  { antwort: "+++", checked: positive },
] as const;

test.each(
  contractScenarios().flatMap((scenario) =>
    (["Energieverbrauchskennwert", "Energiebedarfskennwert"] as const).flatMap(
      (frage) => bands.map((band) => ({ ...band, scenario, frage })),
    ),
  ),
)(
  "$scenario.label: $frage $antwort",
  ({ scenario, frage, antwort, checked }) => {
    const path = reachQuestions({ [frage]: antwort }, scenario, () => true);
    expect(path).toBeDefined();
    const { answers, visible } = path!;
    const andereFrage =
      frage === "Energieverbrauchskennwert"
        ? "Energiebedarfskennwert"
        : "Energieverbrauchskennwert";
    expect(visible.has(andereFrage)).toBe(false);

    // Ein gespeicherter Wert aus dem jeweils anderen Zweig darf nicht mitzählen.
    const states = getMerkmalStates(
      {
        ...answers,
        [andereFrage]: antwort.startsWith("-") ? "+++" : "---",
      } as FinalAnswers,
      visible,
    );
    for (const merkmal of [...positive, ...negative]) {
      expect(states[merkmal], merkmal).toBe(
        checked.some((key) => key === merkmal) ? "checked" : "unchecked",
      );
    }
  },
);
