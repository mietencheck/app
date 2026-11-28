import { expect, test } from "vitest";

import { getMerkmalStates } from "~/form/api";
import { FinalAnswers, getVisibleQuestionAliases } from "~/form/flow-machine";
import {
  MERKMAL_RESET_ANSWERS,
  SCHNELLTEST_RESET_ANSWERS,
  SONDERMERKMAL_RESET_ANSWERS,
} from "~/form/mappings/answer-reset";

import { MERKMAL_DEFAULT_STATE } from "./merkmal-default-state";

test.each([
  ["Ja", undefined, "checked"],
  ["Nein", "Ja", "checked"],
  ["Nicht sicher", "Ja", "checked"],
  ["Nein", "Nein", "unchecked"],
  ["Nein", "Nicht sicher", "maybe"],
  ["Nicht sicher", "Nein", "maybe"],
] as const)(
  "Mietspiegel 2017: Raum %s, Stellplätze %s → %s",
  (raum, stellplaetze, expected) => {
    const answers: FinalAnswers = {
      ...SCHNELLTEST_RESET_ANSWERS,
      ...MERKMAL_RESET_ANSWERS,
      ...SONDERMERKMAL_RESET_ANSWERS,
      Typ: "Miete",
      Vertragsdatum: "2016-2018",
      "Gebäude hat Fahrradabstellraum": raum,
      "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": stellplaetze,
    };

    expect(
      getMerkmalStates(answers, getVisibleQuestionAliases(answers)),
    ).toEqual({
      ...MERKMAL_DEFAULT_STATE["2016-2018"],
      "[Gebäude+] Gebäude hat Fahrradabstellraum/Fahrradstellplätze": expected,
    });
  },
);
