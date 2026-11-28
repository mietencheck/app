import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist geräuschs- oder geruchsbelastet": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld ist geräuschs- oder geruchsbelastet"],
    },
    {
      antworten: { "Wohnumfeld ist geräuschs- oder geruchsbelastet": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld ist geräuschs- oder geruchsbelastet"],
    },
    {
      antworten: {
        "Wohnumfeld ist geräuschs- oder geruchsbelastet": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld ist geräuschs- oder geruchsbelastet"],
    },
    {
      antworten: { "Wohnumfeld ist geräuschs- oder geruchsbelastet": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Umfeld-] Lage ist regelmäßig beeinträchtigt durch Geräusche oder Gerüche von Gewerbe",
    fall,
  ),
);
