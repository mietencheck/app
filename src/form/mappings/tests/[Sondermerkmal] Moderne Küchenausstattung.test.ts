import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Moderne Küche": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Moderne Küche": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Moderne Küche": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: true,
        "Sondermerkmal Moderne Küche": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Moderne Küche"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Moderne Küche": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Moderne Küche"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Moderne Küchenausstattung", fall),
);
