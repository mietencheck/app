import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Aufzug": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Aufzug": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1973, Ost: false, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1973, Ost: true, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Aufzug": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Aufzug"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Aufzug im Haus", fall),
);
