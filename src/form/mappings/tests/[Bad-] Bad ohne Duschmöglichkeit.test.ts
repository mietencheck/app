import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat Duschmöglichkeit": "Ja" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad hat Duschmöglichkeit": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad hat Duschmöglichkeit": "Nein" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad ohne Duschmöglichkeit", fall),
);
