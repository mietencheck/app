import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Spüle": "Nein" },
      erwartet: "checked",
      sichtbar: ["Küche hat Spüle"],
    },
    {
      antworten: { "Küche hat Spüle": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Spüle"],
    },
    {
      antworten: { "Küche hat Spüle": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Spüle"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne Spüle", fall),
);
