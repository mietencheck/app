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
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Moderne Küche": "Ja",
        "Küche hat Kühlschrank": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Sondermerkmal Moderne Küche"],
      ausgeblendet: ["Küche hat Kühlschrank"],
      weitereMerkmale: {
        "[Sondermerkmal] Moderne Küchenausstattung": "checked",
      },
    },
    {
      antworten: {
        Baujahr: 1919,
        "Sondermerkmal Moderne Küche": "Ja",
        "Küche hat Kühlschrank": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Küche hat Kühlschrank"],
      ausgeblendet: ["Sondermerkmal Moderne Küche"],
      weitereMerkmale: {
        "[Sondermerkmal] Moderne Küchenausstattung": "unchecked",
      },
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat Kühlschrank", fall),
);
