import { expect, test } from "vitest";

import { getMerkmalStates, getSondermerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import {
  BASE_ANSWERS,
  contractScenarios,
  evaluateAnswers,
} from "~/form/verification/flow-paths";
import { Sondermerkmal } from "~/mietspiegel/types";

import {
  MERKMAL_RESET_ANSWERS,
  SONDERMERKMAL_RESET_ANSWERS,
} from "../answer-reset";

const baualtersklassen = [
  { baujahr: 1918, ost: false },
  { baujahr: 1919, ost: false },
  { baujahr: 1950, ost: false },
  { baujahr: 1965, ost: false },
  { baujahr: 1973, ost: false },
  { baujahr: 1973, ost: true },
  { baujahr: 1991, ost: false },
  { baujahr: 2003, ost: false },
];

type SondermerkmalCase = [
  merkmal: Sondermerkmal,
  frage: keyof FinalAnswers,
  antwort: "Ja" | "Nein",
  west: number[],
  ost?: number[],
];

// Berliner Mietspiegel 2015, Tabelle 10.1, Baualtersspezifische Sondermerkmale.
const sondermerkmale: SondermerkmalCase[] = [
  [
    "[Sondermerkmal] Hochwertiger Bodenbelag",
    "Sondermerkmal Bodenbelag",
    "Ja",
    [1918, 1919, 1950, 1973, 1991],
  ],
  [
    "[Sondermerkmal] Moderne Küchenausstattung",
    "Sondermerkmal Moderne Küche",
    "Ja",
    [1918, 1950, 1965, 1973, 1991],
  ],
  [
    "[Sondermerkmal] Von der Badewanne getrennte Dusche",
    "Sondermerkmal Dusche Und Badewanne",
    "Ja",
    [1918],
  ],
  [
    "[Sondermerkmal] Kleines Bad",
    "Sondermerkmal Badezimmer mindestens 4qm",
    "Nein",
    [1991],
  ],
  [
    "[Sondermerkmal] Modernes Bad",
    "Sondermerkmal Modernes Bad",
    "Ja",
    [1918, 1919, 1950, 1965],
    [1973],
  ],
  [
    "[Sondermerkmal] Isolierverglasung/Schallschutzfenster",
    "Sondermerkmal Schallschutzfenster",
    "Ja",
    [1918],
  ],
  ["[Sondermerkmal] Aufzug im Haus", "Sondermerkmal Aufzug", "Ja", [1918]],
];

test.each(
  sondermerkmale.flatMap(([merkmal, frage, antwort, west, ost = []]) =>
    baualtersklassen.map(({ baujahr, ost: istOst }) => ({
      merkmal,
      frage,
      antwort,
      baujahr,
      ost: istOst,
      gilt: (istOst ? ost : west).includes(baujahr),
    })),
  ),
)(
  "$merkmal, Baujahr $baujahr, Ost $ost",
  ({ merkmal, frage, antwort, baujahr, ost, gilt }) => {
    const { answers, visible } = evaluateAnswers({
      ...BASE_ANSWERS,
      ...SONDERMERKMAL_RESET_ANSWERS,
      Vertragsdatum: "2015-2016",
      Baujahr: baujahr,
      Ost: ost,
      [frage]: antwort,
    });
    expect(visible.has(frage)).toBe(gilt);
    expect(
      getSondermerkmalStates(answers as FinalAnswers, visible)?.[merkmal],
    ).toBe(gilt ? "checked" : "unchecked");
  },
);

test.each(contractScenarios().filter(({ jahr }) => jahr !== "2015"))(
  "$label: keine Sondermerkmale nach 2015",
  ({ pinned }) => {
    const { answers, visible } = evaluateAnswers({
      ...BASE_ANSWERS,
      ...pinned,
      Baujahr: 1918,
      "Sondermerkmal Modernes Bad": "Ja",
    });
    expect(visible.has("Sondermerkmal Modernes Bad")).toBe(false);
    expect(
      getSondermerkmalStates(answers as FinalAnswers, visible),
    ).toBeUndefined();
  },
);

test.each([
  {
    baujahr: 1918,
    sonderfrage: "Sondermerkmal Modernes Bad",
    sondermerkmal: "[Sondermerkmal] Modernes Bad",
    frage: "Bad hat Einhebelmischbatterie",
    merkmal: "[Bad+] Bad hat Einhebelmischbatterie",
    sondermerkmalGilt: true,
  },
  {
    baujahr: 1991,
    sonderfrage: "Sondermerkmal Modernes Bad",
    sondermerkmal: "[Sondermerkmal] Modernes Bad",
    frage: "Bad hat Einhebelmischbatterie",
    merkmal: "[Bad+] Bad hat Einhebelmischbatterie",
    sondermerkmalGilt: false,
  },
  {
    baujahr: 1918,
    sonderfrage: "Sondermerkmal Moderne Küche",
    sondermerkmal: "[Sondermerkmal] Moderne Küchenausstattung",
    frage: "Küche hat Kühlschrank",
    merkmal: "[Küche+] Küche hat Kühlschrank",
    sondermerkmalGilt: true,
  },
  {
    baujahr: 1919,
    sonderfrage: "Sondermerkmal Moderne Küche",
    sondermerkmal: "[Sondermerkmal] Moderne Küchenausstattung",
    frage: "Küche hat Kühlschrank",
    merkmal: "[Küche+] Küche hat Kühlschrank",
    sondermerkmalGilt: false,
  },
] as const)(
  "2015, Baujahr $baujahr: $merkmal und $sondermerkmal",
  ({
    baujahr,
    sonderfrage,
    sondermerkmal,
    frage,
    merkmal,
    sondermerkmalGilt,
  }) => {
    const { answers, visible } = evaluateAnswers({
      ...BASE_ANSWERS,
      ...MERKMAL_RESET_ANSWERS,
      ...SONDERMERKMAL_RESET_ANSWERS,
      Vertragsdatum: "2015-2016",
      Baujahr: baujahr,
      [sonderfrage]: "Ja",
      [frage]: "Ja",
    });
    expect(visible.has(sonderfrage)).toBe(sondermerkmalGilt);
    expect(visible.has(frage)).toBe(!sondermerkmalGilt);
    expect(
      getSondermerkmalStates(answers as FinalAnswers, visible)?.[sondermerkmal],
    ).toBe(sondermerkmalGilt ? "checked" : "unchecked");
    expect(getMerkmalStates(answers as FinalAnswers, visible)[merkmal]).toBe(
      sondermerkmalGilt ? "unchecked" : "checked",
    );
  },
);
