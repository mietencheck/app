import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat einfach verglaste Fenster": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat einfach verglaste Fenster"],
    },
    {
      antworten: { "Wohnung hat einfach verglaste Fenster": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat einfach verglaste Fenster"],
    },
    {
      antworten: { "Wohnung hat einfach verglaste Fenster": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat einfach verglaste Fenster"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat Einfachverglasung", fall),
);
