import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung kann Waschmaschiene": "Nein" },
      erwartet: "checked",
      sichtbar: ["Wohnung kann Waschmaschiene"],
    },
    {
      antworten: { "Wohnung kann Waschmaschiene": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung kann Waschmaschiene"],
    },
    {
      antworten: { "Wohnung kann Waschmaschiene": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung kann Waschmaschiene"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat kein Waschmaschinen Anschluss", fall),
);
