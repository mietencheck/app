import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist besonders leise": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnumfeld ist besonders leise"],
    },
    {
      antworten: { "Wohnumfeld ist besonders leise": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnumfeld ist besonders leise"],
    },
    {
      antworten: { "Wohnumfeld ist besonders leise": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnumfeld ist besonders leise"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld+] Besonders ruhige Lage", fall),
);
