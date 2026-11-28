import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad hat wandhängendes WC": "Ja" },
      erwartet: "checked",
      sichtbar: ["Bad hat wandhängendes WC"],
    },
    {
      antworten: { "Bad hat wandhängendes WC": "Nicht sicher" },
      erwartet: "maybe",
    },
    {
      antworten: { "Bad hat wandhängendes WC": "Nein" },
      erwartet: "unchecked",
    },
    {
      antworten: { "Bad hat hochwertiges Stand-WC": "Ja" },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Bad hat hochwertiges Stand-WC"],
    },
    {
      antworten: { "Bad hat hochwertiges Stand-WC": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2024", "2026"],
    },
    {
      antworten: { "Bad hat hochwertiges Stand-WC": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
    },
    {
      antworten: {
        Baujahr: 2002,
        "Bad hat wandhängendes WC": "Ja",
        "Bad hat hochwertiges Stand-WC": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2024", "2026"],
      sichtbar: ["Bad hat hochwertiges Stand-WC"],
      ausgeblendet: ["Bad hat wandhängendes WC"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat wandhängendes WC", fall),
);
