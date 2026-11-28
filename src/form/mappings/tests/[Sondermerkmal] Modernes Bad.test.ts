import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Modernes Bad": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Modernes Bad": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 1919, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 1950, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 1965, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Modernes Bad": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: true,
        "Sondermerkmal Modernes Bad": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 1991, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 2003, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Modernes Bad"],
    },
    {
      antworten: { Baujahr: 1918, "Sondermerkmal Modernes Bad": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Modernes Bad"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Modernes Bad", fall),
);
