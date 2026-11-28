import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld hat Parkplatz": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Wohnumfeld hat Parkplatz": "Ja" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Parkplatz"],
    },
    {
      antworten: { "Wohnumfeld hat Parkplatz": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Parkplatz"],
    },
    {
      antworten: { "Wohnumfeld hat Parkplatz": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld hat Parkplatz"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Umfeld+] Vom Vermieter zur Verfügung gestellter Parkplatz",
    fall,
  ),
);
