import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 2009, "Küche hat hochwertigen Fußboden": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 2009,
        "Küche hat hochwertigen Fußboden": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 2009, "Küche hat hochwertigen Fußboden": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 2010, "Küche hat hochwertigen Fußboden": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche hat hochwertigen Bodenbelag", fall),
);
