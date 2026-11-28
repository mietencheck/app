/**
 * Test support: for every Mietspiegel edition, contract situation and
 * construction period, determines which Merkmale the questionnaire can mark
 * as present ("checked"). Used by the Merkmal reachability test.
 */
import { getMerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import {
  answersToMerkmalStateMapping,
  Condition,
  ConditionGroup,
} from "~/form/mappings/merkmale";
import { merkmaleByYear } from "~/mietspiegel/merkmale";
import { Merkmal } from "~/mietspiegel/types";

import {
  contractScenarios,
  evaluateAnswers,
  findAnswers,
  Period,
  periodsFor,
  questionCopiesByAlias,
  reachQuestions,
  Scenario,
} from "./flow-paths";

type Mapping = { checked_if: Condition | ConditionGroup };

/** Alternative answer sets, each of which would satisfy the mapping. */
export function answerAlternatives(
  mapping: Mapping,
): Record<string, unknown>[] {
  const checkedIf = mapping.checked_if as Record<string, unknown>;
  if ("conditions" in checkedIf && "logic" in checkedIf) {
    const conditions = checkedIf.conditions as Record<string, unknown>[];
    return checkedIf.logic === "and"
      ? [Object.assign({}, ...conditions)]
      : conditions.map((c) => ({ ...c }));
  }
  return [{ ...checkedIf }];
}

export const mappingFor = (merkmal: string) =>
  (answersToMerkmalStateMapping as Record<string, Mapping>)[merkmal];

function isChecked(merkmal: string) {
  return (e: ReturnType<typeof evaluateAnswers>) =>
    getMerkmalStates(e.answers as FinalAnswers, e.visible)[
      merkmal as Merkmal
    ] === "checked";
}

/** Answers marking `merkmal` as present in the scenario, or undefined. */
export function reachMerkmal(merkmal: string, scenario: Scenario) {
  for (const required of answerAlternatives(mappingFor(merkmal))) {
    const found = reachQuestions(required, scenario, isChecked(merkmal));
    if (found) return found;
  }
  return undefined;
}

export type CoverageRow = {
  merkmal: string;
  /** Period label → whether the Merkmal can be marked as present. */
  checkable: Record<string, boolean>;
};

export type ScenarioCoverage = {
  scenario: Scenario;
  periods: Period[];
  rows: CoverageRow[];
};

/** Flats first occupied after 2014 always leave the flow (Neubau, § 556f BGB). */
export const LAST_BAUJAHR_IN_SCOPE = 2014;

export function coverageFor(scenario: Scenario): ScenarioCoverage {
  const periods = periodsFor(scenario.jahr).filter(
    (period) => period.from <= LAST_BAUJAHR_IN_SCOPE,
  );
  const merkmale = [...merkmaleByYear[scenario.jahr]];
  const rows = merkmale.map((merkmal) => ({
    merkmal,
    checkable: Object.fromEntries(
      periods.map((period) => [
        period.label,
        Boolean(reachMerkmal(merkmal, { ...scenario, period })),
      ]),
    ),
  }));
  return { scenario, periods, rows };
}

const askedCopyCache = new Map<string, string[]>();

/** Ids of the copies of `alias` that can be asked in the scenario. */
export function askedCopyIds(alias: string, scenario: Scenario): string[] {
  const key = `${scenario.jahr}|${scenario.label}|${alias}`;
  if (!askedCopyCache.has(key)) {
    askedCopyCache.set(
      key,
      (questionCopiesByAlias.get(alias) ?? [])
        .filter((copy) =>
          findAnswers(
            copy.literals,
            {},
            scenario,
            (e) => e.nodeIds.get(alias) === copy.node.id,
          ),
        )
        .map((copy) => copy.node.id),
    );
  }
  return askedCopyCache.get(key)!;
}

export const allScenarios = contractScenarios;
