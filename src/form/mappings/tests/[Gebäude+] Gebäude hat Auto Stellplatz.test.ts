import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Parkplatz": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Parkplatz"],
    },
    {
      antworten: { "Gebäude hat Parkplatz": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Parkplatz"],
    },
    {
      antworten: { "Gebäude hat Parkplatz": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Parkplatz"],
    },
    {
      antworten: { "Gebäude hat Parkplatz": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat Auto Stellplatz", fall),
);
