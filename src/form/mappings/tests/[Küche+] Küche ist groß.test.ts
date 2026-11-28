import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche ist separater Raum": "Ja", "Küche ist groß": "Ja" },
      erwartet: "checked",
      sichtbar: ["Küche ist separater Raum", "Küche ist groß"],
    },
    {
      antworten: {
        "Küche ist separater Raum": "Nicht sicher",
        "Küche ist groß": "Ja",
      },
      erwartet: "maybe",
    },
    {
      antworten: { "Küche ist separater Raum": "Nein", "Küche ist groß": "Ja" },
      erwartet: "unchecked",
    },
    {
      antworten: {
        "Küche ist separater Raum": "Ja",
        "Küche ist groß": "Nicht sicher",
      },
      erwartet: "maybe",
    },
    {
      antworten: { "Küche ist separater Raum": "Ja", "Küche ist groß": "Nein" },
      erwartet: "unchecked",
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche+] Küche ist groß", fall),
);
