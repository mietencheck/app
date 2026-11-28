import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Schallschutzfenster": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat Schallschutzfenster"],
    },
    {
      antworten: { "Wohnung hat Schallschutzfenster": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat Schallschutzfenster"],
    },
    {
      antworten: { "Wohnung hat Schallschutzfenster": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat Schallschutzfenster"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Wohnung+] Wohnung hat Schallschutzfenster/Wärmeschutzverglasung",
    fall,
  ),
);
