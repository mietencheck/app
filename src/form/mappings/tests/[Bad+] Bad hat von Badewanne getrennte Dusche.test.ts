import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat Dusche und Wanne": "Ja" },
      erwartet: "checked",
      sichtbar: ["Bad hat Dusche und Wanne"],
    },
    {
      antworten: { "Bad hat Dusche und Wanne": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Bad hat Dusche und Wanne"],
    },
    {
      antworten: { "Bad hat Dusche und Wanne": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Bad hat Dusche und Wanne"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat von Badewanne getrennte Dusche", fall),
);
