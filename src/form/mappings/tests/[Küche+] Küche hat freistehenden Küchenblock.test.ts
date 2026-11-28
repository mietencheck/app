import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Kücheninsel": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015", "2017", "2019", "2021", "2023"],
    },
    {
      antworten: { "Küche hat Kücheninsel": "Ja" },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche hat Kücheninsel"],
    },
    {
      antworten: { "Küche hat Kücheninsel": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche hat Kücheninsel"],
    },
    {
      antworten: { "Küche hat Kücheninsel": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Küche hat Kücheninsel"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat freistehenden Küchenblock", fall),
);
