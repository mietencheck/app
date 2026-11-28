import { describe, expect, test } from "vitest";

import { getMerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import { MERKMAL_RESET_ANSWERS } from "~/form/mappings/answer-reset";
import { answersToMerkmalStateMapping } from "~/form/mappings/merkmale";

import { BASE_ANSWERS, evaluateAnswers, isValidAnswer } from "./flow-paths";
import {
  allScenarios,
  answerAlternatives,
  coverageFor,
  mappingFor,
  ScenarioCoverage,
} from "./merkmal-coverage";

const coverages: ScenarioCoverage[] = allScenarios().map(coverageFor);

test("every mapping condition refers to an existing question and answer option", () => {
  const invalid = Object.keys(answersToMerkmalStateMapping).flatMap((merkmal) =>
    answerAlternatives(mappingFor(merkmal)).flatMap((answers) =>
      Object.entries(answers)
        .filter(([alias, value]) => !isValidAnswer(alias, value))
        .map(([alias, value]) => `${merkmal}: ${alias} = ${String(value)}`),
    ),
  );
  expect(invalid).toEqual([]);
});

describe.each(coverages)("$scenario.jahr, $scenario.label", (coverage) => {
  const { scenario, periods } = coverage;

  test("every Merkmal can be marked as present in some construction period", () => {
    const never = coverage.rows
      .filter((row) => !Object.values(row.checkable).some(Boolean))
      .map((row) => row.merkmal);
    expect(never).toEqual([]);
  });

  test.each(periods)(
    "$label: neutral answers mark no Merkmal and reach the result",
    (period) => {
      const evaluation = evaluateAnswers({
        ...BASE_ANSWERS,
        ...MERKMAL_RESET_ANSWERS,
        ...scenario.pinned,
        Baujahr: Math.max(period.from, 1918),
        ...(period.ost === undefined ? {} : { Ost: period.ost }),
      });
      expect(evaluation.lastStep?.type).not.toBe("Exit");
      const states = getMerkmalStates(
        evaluation.answers as FinalAnswers,
        evaluation.visible,
      );
      expect(
        Object.entries(states).filter(([, state]) => state !== "unchecked"),
      ).toEqual([]);
    },
  );
});
