import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Lüftung": "Nein" },
      erwartet: "checked",
      sichtbar: ["Küche hat Lüftung"],
    },
    {
      antworten: { "Küche hat Lüftung": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Lüftung"],
    },
    {
      antworten: { "Küche hat Lüftung": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Lüftung"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne Fenster/Entlüftung", fall),
);
