import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Einbauküche": "Ja" },
      erwartet: "checked",
      sichtbar: ["Küche hat Einbauküche"],
    },
    {
      antworten: { "Küche hat Einbauküche": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Einbauküche"],
    },
    {
      antworten: { "Küche hat Einbauküche": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Einbauküche"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat Einbauküche", fall),
);
