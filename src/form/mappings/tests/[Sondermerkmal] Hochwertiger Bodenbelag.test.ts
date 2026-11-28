import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Bodenbelag": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Bodenbelag": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Bodenbelag": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1973, Ost: true, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Bodenbelag"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Bodenbelag": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Bodenbelag"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Hochwertiger Bodenbelag", fall),
);
