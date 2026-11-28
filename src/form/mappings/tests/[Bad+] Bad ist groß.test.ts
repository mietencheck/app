import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad größer als 8qm": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad größer als 8qm": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad größer als 8qm": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad ist groß", fall),
);
