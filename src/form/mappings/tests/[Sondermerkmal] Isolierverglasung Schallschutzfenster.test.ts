import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Schallschutzfenster": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Schallschutzfenster": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Schallschutzfenster": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: true,
        "Sondermerkmal Schallschutzfenster": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Schallschutzfenster": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Schallschutzfenster"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Isolierverglasung/Schallschutzfenster", fall),
);
