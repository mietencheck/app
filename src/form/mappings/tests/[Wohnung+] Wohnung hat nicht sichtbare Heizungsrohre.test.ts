import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat sichtbare Heizungsrohe": "Nein" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat sichtbare Heizungsrohe"],
    },
    {
      antworten: { "Wohnung hat sichtbare Heizungsrohe": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat sichtbare Heizungsrohe"],
    },
    {
      antworten: { "Wohnung hat sichtbare Heizungsrohe": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat sichtbare Heizungsrohe"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat nicht sichtbare Heizungsrohre", fall),
);
