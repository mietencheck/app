import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1900, "Bad Boden und Wand hochwertig": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1900,
        "Bad Boden und Wand hochwertig": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1900, "Bad Boden und Wand hochwertig": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 2018, "Bad Boden und Wand hochwertig": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024", "2026"],
      ausgeblendet: ["Bad Boden und Wand hochwertig"],
      vorzeitigerAusstieg: true,
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Bad hat hochwertige Boden- oder Wandfliesen", fall),
);
