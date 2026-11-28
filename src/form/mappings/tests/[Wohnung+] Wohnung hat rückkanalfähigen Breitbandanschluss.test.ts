import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Internetanschluss": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Internetanschluss"],
    },
    {
      antworten: { "Wohnung hat Internetanschluss": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Internetanschluss"],
    },
    {
      antworten: { "Wohnung hat Internetanschluss": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Internetanschluss"],
    },
    {
      antworten: { "Wohnung hat Internetanschluss": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Wohnung+] Wohnung hat rückkanalfähigen Breitbandanschluss",
    fall,
  ),
);
