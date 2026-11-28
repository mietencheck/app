import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Kabelanschluss": "Nein" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Kabelanschluss"],
    },
    {
      antworten: { "Wohnung hat Kabelanschluss": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Kabelanschluss"],
    },
    {
      antworten: { "Wohnung hat Kabelanschluss": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat Kabelanschluss"],
    },
    {
      antworten: { "Wohnung hat Kabelanschluss": "Nein" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat kein Breitbandanschluss", fall),
);
