import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Wohnung hat Balkon": "Ja",
        "Wohnung hat großen Balkon": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Ja",
        "Wohnung hat großen Balkon": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat Balkon": "Ja",
        "Wohnung hat großen Balkon": "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Wohnung hat Balkon": "Nicht sicher" },
      erwartet: "unchecked",
      weitereMerkmale: { "[Wohnung-] Wohnung hat kein Balkon": "maybe" },
      übrigeNeutral: true,
    },
    {
      antworten: { "Wohnung hat Balkon": "Nein" },
      erwartet: "unchecked",
      weitereMerkmale: { "[Wohnung-] Wohnung hat kein Balkon": "checked" },
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat großen Balkon", fall),
);
