import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Kühlschrank": "Ja" },
      erwartet: "checked",
      sichtbar: ["Küche hat Kühlschrank"],
    },
    {
      antworten: { "Küche hat Kühlschrank": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Kühlschrank"],
    },
    {
      antworten: { "Küche hat Kühlschrank": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Kühlschrank"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat Kühlschrank", fall),
);
