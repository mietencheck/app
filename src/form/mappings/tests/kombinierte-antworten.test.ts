import { expect, test } from "vitest";

import { getMerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import {
  BASE_ANSWERS,
  contractScenarios,
  evaluateAnswers,
  reachQuestions,
} from "~/form/verification/flow-paths";
import { Merkmal } from "~/mietspiegel/types";

import { MERKMAL_RESET_ANSWERS } from "../answer-reset";

type MappingCase = {
  merkmal: Merkmal;
  antworten: FinalAnswers;
  ab?: number;
  bis?: number;
};

const conjunctiveCases: MappingCase[] = [
  {
    merkmal: "[Küche+] Küche ist groß",
    antworten: { "Küche ist separater Raum": "Ja", "Küche ist groß": "Ja" },
  },
  {
    merkmal: "[Wohnung+] Wohnugn hat wohnungsbezogenen Kaltwasserzähler",
    antworten: {
      "Wohnung hat Kaltwasserzähler": "Ja",
      "Mieter zahlt für Kaltwasserzähler": "Nein",
    },
    bis: 2023,
  },
];

const alternativeCases: MappingCase[] = [
  {
    merkmal: "[Bad+] Bad hat wandhängendes WC",
    antworten: { "Bad hat wandhängendes WC": "Ja" },
  },
  {
    merkmal: "[Bad+] Bad hat wandhängendes WC",
    antworten: { "Bad hat hochwertiges Stand-WC": "Ja" },
    ab: 2024,
  },
  {
    merkmal: "[Gebäude-] Gebäude hat keinen Mieterkeller oder Kellerersatzraum",
    antworten: { "Gebäude hat privaten Abstellraum": "Nein" },
    bis: 2015,
  },
  {
    merkmal: "[Gebäude-] Gebäude hat keinen Mieterkeller oder Kellerersatzraum",
    antworten: { "Gebäude hat privaten Keller": "Nein" },
    ab: 2017,
  },
  {
    merkmal: "[Gebäude+] Gebäude hat Fahrradabstellraum/Fahrradstellplätze",
    antworten: { "Gebäude hat Fahrradabstellraum": "Ja" },
  },
  {
    merkmal: "[Gebäude+] Gebäude hat Fahrradabstellraum/Fahrradstellplätze",
    antworten: {
      "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Ja",
    },
    ab: 2017,
  },
  {
    merkmal: "[Gebäude-] Gebäude hat unzureichende Wärmedämmung",
    antworten: { "Gebäude hat schlechte Wärmedämmung": "Ja" },
  },
  {
    merkmal: "[Gebäude-] Gebäude hat unzureichende Wärmedämmung",
    antworten: { "Gebäude hat Heizanlage mit ungünstigem Wirkungsgrad": "Ja" },
  },
  {
    merkmal: "[Gebäude+] Gebäude hat zusätzliche Wärmedämmung",
    antworten: { "Gebäude hat gute Wärmedämmung": "Ja" },
  },
  {
    merkmal: "[Gebäude+] Gebäude hat zusätzliche Wärmedämmung",
    antworten: { "Gebäude hat moderne Heizanlage": "Ja" },
  },
];

test.each(
  [...conjunctiveCases, ...alternativeCases].flatMap(
    ({ merkmal, antworten, ab = 2015, bis = 2026 }) =>
      contractScenarios()
        .filter(({ jahr }) => Number(jahr) >= ab && Number(jahr) <= bis)
        .map((scenario) => ({ merkmal, antworten, scenario })),
  ),
)(
  "$scenario.label: $merkmal ($antworten)",
  ({ merkmal, antworten, scenario }) => {
    const path = reachQuestions(antworten, scenario, () => true);
    expect(path, "Die auslösenden Fragen müssen sichtbar sein").toBeDefined();

    const states = (overrides: FinalAnswers) => {
      const { answers, visible } = evaluateAnswers({
        ...MERKMAL_RESET_ANSWERS,
        ...path!.answers,
        ...overrides,
      });
      return getMerkmalStates(answers as FinalAnswers, visible);
    };

    expect(states(antworten)[merkmal]).toBe("checked");

    for (const [frage, antwort] of Object.entries(antworten)) {
      expect(states({ [frage]: "Nicht sicher" })[merkmal], frage).toBe("maybe");
      expect(
        states({ [frage]: antwort === "Ja" ? "Nein" : "Ja" })[merkmal],
        frage,
      ).toBe("unchecked");
    }
  },
);

test.each(contractScenarios().filter(({ jahr }) => Number(jahr) >= 2024))(
  "$label: hochwertiges Stand-WC bleibt ab Baujahr 2002 sichtbar",
  ({ pinned, label }) => {
    const { answers, visible } = evaluateAnswers({
      ...BASE_ANSWERS,
      ...pinned,
      Baujahr: 2002,
      "Bad hat wandhängendes WC": "Ja",
      "Bad hat hochwertiges Stand-WC": "Ja",
    });
    expect(visible.has("Bad hat wandhängendes WC"), label).toBe(false);
    expect(visible.has("Bad hat hochwertiges Stand-WC")).toBe(true);
    expect(
      getMerkmalStates(answers as FinalAnswers, visible)[
        "[Bad+] Bad hat wandhängendes WC"
      ],
    ).toBe("checked");
  },
);

test.each([
  { jahr: "2017", baujahr: 1997, gilt: true },
  { jahr: "2017", baujahr: 1998, gilt: false },
  { jahr: "2019", baujahr: 1990, gilt: true },
  { jahr: "2019", baujahr: 1991, gilt: false },
  { jahr: "2021", baujahr: 1990, gilt: true },
  { jahr: "2021", baujahr: 1991, gilt: false },
  { jahr: "2023", baujahr: 1990, gilt: true },
  { jahr: "2023", baujahr: 1991, gilt: false },
])("$jahr, Baujahr $baujahr: Kaltwasserzähler", ({ jahr, baujahr, gilt }) => {
  const { pinned } = contractScenarios().find(
    (scenario) => scenario.jahr === jahr,
  )!;
  const { answers, visible } = evaluateAnswers({
    ...BASE_ANSWERS,
    ...pinned,
    Baujahr: baujahr,
    "Wohnung hat Kaltwasserzähler": "Ja",
    "Mieter zahlt für Kaltwasserzähler": "Nein",
  });
  expect(visible.has("Wohnung hat Kaltwasserzähler")).toBe(gilt);
  expect(
    getMerkmalStates(answers as FinalAnswers, visible)[
      "[Wohnung+] Wohnugn hat wohnungsbezogenen Kaltwasserzähler"
    ],
  ).toBe(gilt ? "checked" : "unchecked");
});
