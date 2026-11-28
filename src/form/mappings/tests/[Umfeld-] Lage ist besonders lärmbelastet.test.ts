import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist besonders laut": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnumfeld ist besonders laut"],
    },
    {
      antworten: { "Wohnumfeld ist besonders laut": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnumfeld ist besonders laut"],
    },
    {
      antworten: { "Wohnumfeld ist besonders laut": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnumfeld ist besonders laut"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld-] Lage ist besonders lärmbelastet", fall),
);
