import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat großen Wohnraum": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat großen Wohnraum"],
    },
    {
      antworten: { "Wohnung hat großen Wohnraum": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat großen Wohnraum"],
    },
    {
      antworten: { "Wohnung hat großen Wohnraum": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat großen Wohnraum"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat großen Wohnraum", fall),
);
