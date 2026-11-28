import { expect } from "vitest";

import { getMerkmalStates, getSondermerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import { MerkmalState } from "~/form/utils/mapMerkmalStateToMerkmalGruppen";
import {
  BASE_ANSWERS,
  contractScenarios,
  evaluateAnswers,
} from "~/form/verification/flow-paths";
import { Merkmal, Mietspiegeljahr, Sondermerkmal } from "~/mietspiegel/types";

import {
  MERKMAL_RESET_ANSWERS,
  SONDERMERKMAL_RESET_ANSWERS,
} from "../answer-reset";
import {
  MERKMAL_DEFAULT_STATE,
  SONDERMERKMAL_DEFAULT_STATE,
} from "./merkmal-default-state";

type MerkmalTestfall = {
  antworten: Record<string, unknown>;
  erwartet: MerkmalState | "nicht anwendbar";
  ausgaben?: Mietspiegeljahr[];
  sichtbar?: (keyof FinalAnswers)[];
  ausgeblendet?: (keyof FinalAnswers)[];
  weitereMerkmale?: Partial<Record<Merkmal | Sondermerkmal, MerkmalState>>;
  übrigeNeutral?: true;
  vorzeitigerAusstieg?: true;
};

export function mietspiegelTestfälle(
  fälle: MerkmalTestfall[],
  ausgaben?: Mietspiegeljahr[],
) {
  const vertragsfälle = contractScenarios();
  return fälle.flatMap((fall) =>
    vertragsfälle
      .filter(({ jahr }) => (fall.ausgaben ?? ausgaben)?.includes(jahr) ?? true)
      .map(({ label, pinned }) => ({
        ...fall,
        ausgabe: label,
        vertragsdaten: pinned,
      })),
  );
}

export function prüfeMerkmal(
  merkmal: Merkmal | Sondermerkmal,
  fall: ReturnType<typeof mietspiegelTestfälle>[number],
) {
  const { answers, visible, lastStep } = evaluateAnswers({
    ...BASE_ANSWERS,
    ...MERKMAL_RESET_ANSWERS,
    ...SONDERMERKMAL_RESET_ANSWERS,
    Baujahr: 1900,
    ...fall.vertragsdaten,
    ...fall.antworten,
  });
  expect(lastStep?.type === "Exit").toBe(fall.vorzeitigerAusstieg ?? false);
  for (const frage of fall.sichtbar ?? []) {
    expect(visible.has(frage), frage).toBe(true);
  }
  for (const frage of fall.ausgeblendet ?? []) {
    expect(visible.has(frage), frage).toBe(false);
  }

  const regular = getMerkmalStates(answers as FinalAnswers, visible);
  const special = getSondermerkmalStates(answers as FinalAnswers, visible);
  const isSondermerkmal = merkmal.startsWith("[Sondermerkmal]");
  const actual:
    | Partial<Record<Merkmal | Sondermerkmal, MerkmalState>>
    | undefined = isSondermerkmal ? special : regular;
  const expected =
    fall.erwartet === "nicht anwendbar" ? undefined : fall.erwartet;
  if (expected === undefined) {
    if (isSondermerkmal) expect(special).toBeUndefined();
    else expect(regular).not.toHaveProperty(merkmal);
  } else {
    expect(actual?.[merkmal]).toBe(expected);
  }
  for (const [key, state] of Object.entries(fall.weitereMerkmale ?? {})) {
    expect(
      { ...regular, ...special }[key as Merkmal | Sondermerkmal],
      key,
    ).toBe(state);
  }

  if (fall.übrigeNeutral) {
    const baseline = isSondermerkmal
      ? SONDERMERKMAL_DEFAULT_STATE
      : MERKMAL_DEFAULT_STATE[
          answers.Vertragsdatum as keyof typeof MERKMAL_DEFAULT_STATE
        ];
    expect(actual).toEqual({
      ...baseline,
      ...(expected === undefined ? {} : { [merkmal]: expected }),
      ...fall.weitereMerkmale,
    });
  }
}
