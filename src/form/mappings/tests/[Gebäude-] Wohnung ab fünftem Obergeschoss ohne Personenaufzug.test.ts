import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Ja",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Ja",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nicht sicher",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Ja",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Ja",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nicht sicher",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nein",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nein",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1950,
        "Gebäude hat Fahrstuhl": "Nein",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1948,
        "Gebäude hat Fahrstuhl": "Ja",
        "Gebäude hat >=5 Stockwerke und kein Fahrstuhl": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2024"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude-] Wohnung ab fünftem Obergeschoss ohne Personenaufzug",
    fall,
  ),
);
