import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat aufwendige Wand- und Deckenverkleidung": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat aufwendige Wand- und Deckenverkleidung"],
    },
    {
      antworten: {
        "Wohnung hat aufwendige Wand- und Deckenverkleidung": "Nein",
      },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat aufwendige Wand- und Deckenverkleidung"],
    },
    {
      antworten: {
        "Wohnung hat aufwendige Wand- und Deckenverkleidung": "Nicht sicher",
      },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat aufwendige Wand- und Deckenverkleidung"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat aufwändige Deckenverkleidung", fall),
);
