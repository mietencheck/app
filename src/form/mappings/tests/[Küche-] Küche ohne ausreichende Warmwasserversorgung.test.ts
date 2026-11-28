import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Warmwasser": "Nein" },
      erwartet: "checked",
      sichtbar: ["Küche hat Warmwasser"],
    },
    {
      antworten: { "Küche hat Warmwasser": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Warmwasser"],
    },
    {
      antworten: { "Küche hat Warmwasser": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Warmwasser"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne ausreichende Warmwasserversorgung", fall),
);
