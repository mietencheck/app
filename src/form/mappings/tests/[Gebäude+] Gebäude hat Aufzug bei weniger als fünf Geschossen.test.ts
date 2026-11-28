import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Gebäude hat Fahrstuhl": "Ja",
        "Gebäude hat <5 Stockwerke und Fahrstuhl": "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat <5 Stockwerke und Fahrstuhl": "Ja",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat <5 Stockwerke und Fahrstuhl": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat <5 Stockwerke und Fahrstuhl": "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Gebäude hat Fahrstuhl": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Sondermerkmal Aufzug": "Ja",
        "Gebäude hat Fahrstuhl": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude+] Gebäude hat Aufzug bei weniger als fünf Geschossen",
    fall,
  ),
);
