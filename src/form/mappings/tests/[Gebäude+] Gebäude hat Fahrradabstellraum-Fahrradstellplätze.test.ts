import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Ja",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": undefined,
      },
      erwartet: "checked",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Nein",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Nicht sicher",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Nein",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Nein",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit":
          "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrradabstellraum": "Nicht sicher",
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Nein",
      },
      erwartet: "maybe",
      ausgaben: ["2017"],
      übrigeNeutral: true,
    },
    {
      antworten: { "Gebäude hat Fahrradabstellraum": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Fahrradabstellraum"],
    },
    {
      antworten: { "Gebäude hat Fahrradabstellraum": "Nicht sicher" },
      erwartet: "maybe",
    },
    {
      antworten: { "Gebäude hat Fahrradabstellraum": "Nein" },
      erwartet: "unchecked",
    },
    {
      antworten: {
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit"],
    },
    {
      antworten: {
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit":
          "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
    {
      antworten: {
        "Gebäude hat Fahrradstellplätze mit Anschließmöglichkeit": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude+] Gebäude hat Fahrradabstellraum/Fahrradstellplätze",
    fall,
  ),
);
