import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Heizung": "Nein" },
      erwartet: "checked",
      sichtbar: ["Küche hat Heizung"],
    },
    {
      antworten: { "Küche hat Heizung": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Heizung"],
    },
    {
      antworten: { "Küche hat Heizung": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Heizung"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne Heizung", fall),
);
