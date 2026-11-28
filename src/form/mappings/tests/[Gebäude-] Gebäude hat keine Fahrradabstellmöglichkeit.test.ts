import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Fahrradabstellmöglichkeit": "Nein" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Fahrradabstellmöglichkeit"],
    },
    {
      antworten: { "Gebäude hat Fahrradabstellmöglichkeit": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Fahrradabstellmöglichkeit"],
    },
    {
      antworten: { "Gebäude hat Fahrradabstellmöglichkeit": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat Fahrradabstellmöglichkeit"],
    },
    {
      antworten: { "Gebäude hat Fahrradabstellmöglichkeit": "Nein" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude-] Gebäude hat keine Fahrradabstellmöglichkeit", fall),
);
