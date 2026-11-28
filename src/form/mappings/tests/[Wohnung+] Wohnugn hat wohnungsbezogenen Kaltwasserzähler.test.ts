import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
      sichtbar: [
        "Wohnung hat Kaltwasserzähler",
        "Mieter zahlt für Kaltwasserzähler",
      ],
    },
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Nicht sicher",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "maybe",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Nein",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: {
        Baujahr: 1997,
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2017"],
      sichtbar: ["Wohnung hat Kaltwasserzähler"],
    },
    {
      antworten: {
        Baujahr: 1998,
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017"],
      ausgeblendet: ["Wohnung hat Kaltwasserzähler"],
    },
    {
      antworten: {
        Baujahr: 1990,
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2019", "2021", "2023"],
      sichtbar: ["Wohnung hat Kaltwasserzähler"],
    },
    {
      antworten: {
        Baujahr: 1991,
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2019", "2021", "2023"],
      ausgeblendet: ["Wohnung hat Kaltwasserzähler"],
    },
    {
      antworten: {
        "Wohnung hat Kaltwasserzähler": "Ja",
        "Mieter zahlt für Kaltwasserzähler": "Nein",
      },
      erwartet: "nicht anwendbar",
      ausgaben: ["2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Wohnung+] Wohnugn hat wohnungsbezogenen Kaltwasserzähler",
    fall,
  ),
);
