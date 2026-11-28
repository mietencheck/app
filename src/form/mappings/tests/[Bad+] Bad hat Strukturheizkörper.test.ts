import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad mit Strukturheizkörper": "Ja" },
      erwartet: "checked",
      sichtbar: ["Bad mit Strukturheizkörper"],
    },
    {
      antworten: { "Bad mit Strukturheizkörper": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Bad mit Strukturheizkörper"],
    },
    {
      antworten: { "Bad mit Strukturheizkörper": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Bad mit Strukturheizkörper"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat Strukturheizkörper", fall),
);
