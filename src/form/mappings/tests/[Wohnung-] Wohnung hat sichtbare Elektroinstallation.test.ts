import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat nicht sichtbare Elektroinstallation": "Nein" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat nicht sichtbare Elektroinstallation"],
    },
    {
      antworten: { "Wohnung hat nicht sichtbare Elektroinstallation": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat nicht sichtbare Elektroinstallation"],
    },
    {
      antworten: {
        "Wohnung hat nicht sichtbare Elektroinstallation": "Nicht sicher",
      },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat nicht sichtbare Elektroinstallation"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat sichtbare Elektroinstallation", fall),
);
