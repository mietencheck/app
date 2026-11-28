import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Mehrere WCs": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Mehrere WCs": "Nicht sicher", "Getrenntes WC": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Mehrere WCs": "Nicht sicher",
        "Getrenntes WC": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Mehrere WCs": "Nicht sicher", "Getrenntes WC": "Nein" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Mehrere WCs": "Nein", "Getrenntes WC": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Mehrere WCs": "Nein", "Getrenntes WC": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Mehrere WCs": "Nein", "Getrenntes WC": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad+] Zweites WC oder Bad/WC getrennt", fall),
);
