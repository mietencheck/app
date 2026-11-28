import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle(
    [
      {
        antworten: {
          "Wohnung im Erdgeschoss": "Ja",
          "Wohnung hat Einbruchsicherung oder Sichtschutz": "Nein",
        },
        erwartet: "checked",
        übrigeNeutral: true,
      },
      {
        antworten: {
          "Wohnung im Erdgeschoss": "Ja",
          "Wohnung hat Einbruchsicherung oder Sichtschutz": "Nicht sicher",
        },
        erwartet: "maybe",
        übrigeNeutral: true,
      },
      {
        antworten: {
          "Wohnung im Erdgeschoss": "Ja",
          "Wohnung hat Einbruchsicherung oder Sichtschutz": "Ja",
        },
        erwartet: "unchecked",
        übrigeNeutral: true,
      },
      {
        antworten: {
          "Wohnung im Erdgeschoss": "Nicht sicher",
          "Wohnung hat Einbruchsicherung oder Sichtschutz": "Ja",
        },
        erwartet: "unchecked",
        übrigeNeutral: true,
      },
      {
        antworten: {
          "Wohnung im Erdgeschoss": "Nicht sicher",
          "Wohnung hat Einbruchsicherung oder Sichtschutz": "Nicht sicher",
        },
        erwartet: "maybe",
        übrigeNeutral: true,
      },
      {
        antworten: { "Wohnung im Erdgeschoss": "Nein" },
        erwartet: "unchecked",
        übrigeNeutral: true,
      },
    ],
    ["2026"],
  ),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Wohnung-] Kein Einbruch- oder Sichtschutz bei Erdgeschosswohnung",
    fall,
  ),
);
