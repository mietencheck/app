import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

// Berliner Mietspiegel 2015, Tabelle 10.1.
test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        Baujahr: 1991,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1991,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1919,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1950,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1965,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: false,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1973,
        Ost: true,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1991,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 2003,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Badezimmer mindestens 4qm": "Nein",
      },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      ausgeblendet: ["Sondermerkmal Badezimmer mindestens 4qm"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Sondermerkmal] Kleines Bad", fall),
);
