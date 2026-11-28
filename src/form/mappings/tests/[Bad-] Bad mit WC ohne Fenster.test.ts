import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad mit WC ohne Fenster": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit WC ohne Fenster": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit WC ohne Fenster": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1973, Ost: true, "Bad mit WC ohne Fenster": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad mit WC ohne Fenster", fall),
);
