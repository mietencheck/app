import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat privaten Abstellraum": "Nein" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Gebäude hat privaten Abstellraum"],
    },
    {
      antworten: { "Gebäude hat privaten Abstellraum": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Gebäude hat privaten Abstellraum": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Gebäude hat privaten Keller": "Nein" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Gebäude hat privaten Keller"],
    },
    {
      antworten: { "Gebäude hat privaten Keller": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
    {
      antworten: { "Gebäude hat privaten Keller": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude-] Gebäude hat keinen Mieterkeller oder Kellerersatzraum",
    fall,
  ),
);
