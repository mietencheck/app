import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad ohne Heizung": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad ohne Heizung": "Nicht sicher",
        "Bad mit alter Heizung": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad ohne Heizung": "Nicht sicher",
        "Bad mit alter Heizung": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad ohne Heizung": "Nicht sicher",
        "Bad mit alter Heizung": "Nein",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad ohne Heizung": "Nein", "Bad mit alter Heizung": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad ohne Heizung": "Nein",
        "Bad mit alter Heizung": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad ohne Heizung": "Nein",
        "Bad mit alter Heizung": "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad ohne Heizung", fall),
);
