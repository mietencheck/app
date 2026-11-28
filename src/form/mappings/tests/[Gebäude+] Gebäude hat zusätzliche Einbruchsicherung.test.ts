import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat sichere Haustür": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat sichere Haustür"],
    },
    {
      antworten: { "Gebäude hat sichere Haustür": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat sichere Haustür"],
    },
    {
      antworten: { "Gebäude hat sichere Haustür": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat sichere Haustür"],
    },
    {
      antworten: { "Gebäude hat sichere Haustür": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat zusätzliche Einbruchsicherung", fall),
);
