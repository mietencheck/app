import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad mindestens 4qm": "Ja" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mindestens 4qm": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mindestens 4qm": "Nein" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1991,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
        "Bad mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1973, Ost: true, "Bad mindestens 4qm": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad ist klein", fall),
);
