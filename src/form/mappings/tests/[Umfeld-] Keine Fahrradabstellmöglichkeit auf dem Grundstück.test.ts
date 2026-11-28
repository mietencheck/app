import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld hat Fahrradabstellmöglichkeiten": "Nein" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Wohnumfeld hat Fahrradabstellmöglichkeiten": "Nein" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Fahrradabstellmöglichkeiten"],
    },
    {
      antworten: { "Wohnumfeld hat Fahrradabstellmöglichkeiten": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Fahrradabstellmöglichkeiten"],
    },
    {
      antworten: {
        "Wohnumfeld hat Fahrradabstellmöglichkeiten": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Fahrradabstellmöglichkeiten"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Umfeld-] Keine Fahrradabstellmöglichkeit auf dem Grundstück",
    fall,
  ),
);
