import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat bodengleiche Dusche": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: { "Bad hat bodengleiche Dusche": "Ja" },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Bad hat bodengleiche Dusche"],
    },
    {
      antworten: { "Bad hat bodengleiche Dusche": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Bad hat bodengleiche Dusche"],
    },
    {
      antworten: { "Bad hat bodengleiche Dusche": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Bad hat bodengleiche Dusche"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat bodengleiche Dusche", fall),
);
