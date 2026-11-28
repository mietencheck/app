import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche hat Dunstabzug": "Ja" },
      erwartet: "checked",
      sichtbar: ["Küche hat Dunstabzug"],
    },
    {
      antworten: { "Küche hat Dunstabzug": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Küche hat Dunstabzug"],
    },
    {
      antworten: { "Küche hat Dunstabzug": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche hat Dunstabzug"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat Dunstabzugshaube", fall),
);
