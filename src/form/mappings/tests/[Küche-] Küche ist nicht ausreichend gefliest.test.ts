import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche ist gefliest": "Nein" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: { "Küche ist gefliest": "Nein" },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche ist gefliest"],
    },
    {
      antworten: { "Küche ist gefliest": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche ist gefliest"],
    },
    {
      antworten: { "Küche ist gefliest": "nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche ist gefliest"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ist nicht ausreichend gefliest", fall),
);
