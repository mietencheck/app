import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnnung hat sichtbare Bewässerungsleitungen": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnnung hat sichtbare Bewässerungsleitungen"],
    },
    {
      antworten: { "Wohnnung hat sichtbare Bewässerungsleitungen": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnnung hat sichtbare Bewässerungsleitungen"],
    },
    {
      antworten: {
        "Wohnnung hat sichtbare Bewässerungsleitungen": "Nicht sicher",
      },
      erwartet: "maybe",
      sichtbar: ["Wohnnung hat sichtbare Bewässerungsleitungen"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat sichtbare Bewässerungsleitungen", fall),
);
