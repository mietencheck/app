import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Küche hat Ceran-/Induktionsherd": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Küche hat Ceran-/Induktionsherd": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Küche hat Ceran-/Induktionsherd": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Sondermerkmal Moderne Küche": "Ja",
        "Küche hat Ceran-/Induktionsherd": "Ja",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 2002, "Küche hat Ceran-/Induktionsherd": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat Ceran-/Induktionsherd", fall),
);
