import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist geruchsbelastet": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Wohnumfeld ist geruchsbelastet": "Ja" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld ist geruchsbelastet"],
    },
    {
      antworten: { "Wohnumfeld ist geruchsbelastet": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld ist geruchsbelastet"],
    },
    {
      antworten: { "Wohnumfeld ist geruchsbelastet": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnumfeld ist geruchsbelastet"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld-] Lage ist besonders geruchsbelastet", fall),
);
