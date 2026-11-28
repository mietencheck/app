import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat Einhebelmischbatterie": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Bad hat Einhebelmischbatterie"],
    },
    {
      antworten: { "Bad hat Einhebelmischbatterie": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Bad hat Einhebelmischbatterie"],
    },
    {
      antworten: { "Bad hat Einhebelmischbatterie": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Bad hat Einhebelmischbatterie"],
    },
    {
      antworten: { "Bad hat Einhebelmischbatterie": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat Einhebelmischbatterie", fall),
);
