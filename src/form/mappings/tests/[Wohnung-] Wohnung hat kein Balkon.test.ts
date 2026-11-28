import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Balkon": "Ja" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nicht sicher",
        "Wohnung keinen Balkon weil unmöglich": "Ja",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nicht sicher",
        "Wohnung keinen Balkon weil unmöglich": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nicht sicher",
        "Wohnung keinen Balkon weil unmöglich": "Nein",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nein",
        "Wohnung keinen Balkon weil unmöglich": "Ja",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nein",
        "Wohnung keinen Balkon weil unmöglich": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Nein",
        "Wohnung keinen Balkon weil unmöglich": "Nein",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat kein Balkon", fall),
);
