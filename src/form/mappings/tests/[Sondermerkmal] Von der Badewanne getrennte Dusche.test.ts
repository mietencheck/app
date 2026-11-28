import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Dusche Und Badewanne": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Dusche Und Badewanne": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Dusche Und Badewanne": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: true,
        "Sondermerkmal Dusche Und Badewanne": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Dusche Und Badewanne": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Dusche Und Badewanne"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Von der Badewanne getrennte Dusche", fall),
);
