import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat Warmwasser": "Ja" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad hat Warmwasser": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad hat Warmwasser": "Nein" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad ohne ausreichende Warmwasserversorgung", fall),
);
