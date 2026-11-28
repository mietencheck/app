import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld hat villenartige Mehrfamilienhäuser": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld hat villenartige Mehrfamilienhäuser"],
    },
    {
      antworten: { "Wohnumfeld hat villenartige Mehrfamilienhäuser": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld hat villenartige Mehrfamilienhäuser"],
    },
    {
      antworten: {
        "Wohnumfeld hat villenartige Mehrfamilienhäuser": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      sichtbar: ["Wohnumfeld hat villenartige Mehrfamilienhäuser"],
    },
    {
      antworten: { "Wohnumfeld hat villenartige Mehrfamilienhäuser": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld+] Villenartige Mehrfamilienhäuser", fall),
);
