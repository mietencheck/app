import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Ja",
        "Küche hat Gas/Elektroherd ohne Backofen": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Ja",
        "Küche hat Gas/Elektroherd ohne Backofen": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Ja",
        "Küche hat Gas/Elektroherd ohne Backofen": "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Nicht sicher",
        "Küche hat Gas/Elektroherd ohne Backofen": "Ja",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Nicht sicher",
        "Küche hat Gas/Elektroherd ohne Backofen": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Küche hat Kochmöglichkeit": "Nicht sicher",
        "Küche hat Gas/Elektroherd ohne Backofen": "Nein",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne Kochmöglichkeit", fall),
);
