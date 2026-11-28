import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat hochwertigen Bodenbelag": "Ja", Baujahr: 1965 },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
    {
      antworten: {
        "Wohnung hat hochwertigen Bodenbelag": "Nein",
        Baujahr: 1965,
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
    {
      antworten: {
        "Wohnung hat hochwertigen Bodenbelag": "Nicht sicher",
        Baujahr: 1965,
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
    {
      antworten: { "Wohnung hat hochwertigen Bodenbelag": "Ja" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
    {
      antworten: { "Wohnung hat hochwertigen Bodenbelag": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
    {
      antworten: { "Wohnung hat hochwertigen Bodenbelag": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat hochwertigen Bodenbelag"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat hochwertigen Boden", fall),
);
