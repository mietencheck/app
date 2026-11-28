import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad mit hochwertiger Ausstattung": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit hochwertiger Ausstattung": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit hochwertiger Ausstattung": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat hochwertige Ausstattung", fall),
);
