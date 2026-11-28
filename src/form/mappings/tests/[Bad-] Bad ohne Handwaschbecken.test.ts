import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad & WC ohne Waschbecken": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nicht sicher",
        "Bad nur kleines Waschbecken": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nicht sicher",
        "Bad nur kleines Waschbecken": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nicht sicher",
        "Bad nur kleines Waschbecken": "Nein",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nein",
        "Bad nur kleines Waschbecken": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nein",
        "Bad nur kleines Waschbecken": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Bad & WC ohne Waschbecken": "Nein",
        "Bad nur kleines Waschbecken": "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad ohne Handwaschbecken", fall),
);
