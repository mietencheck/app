import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat schwellenarmen Zugang": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: { "Gebäude hat schwellenarmen Zugang": "Ja" },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Gebäude hat schwellenarmen Zugang"],
    },
    {
      antworten: { "Gebäude hat schwellenarmen Zugang": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Gebäude hat schwellenarmen Zugang"],
    },
    {
      antworten: { "Gebäude hat schwellenarmen Zugang": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Gebäude hat schwellenarmen Zugang"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude+] Gebäude und Wohnung hat schwellenarmen Zugang",
    fall,
  ),
);
