import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist stark vernachlässigt": "Ja" },
      erwartet: "checked",
      ausgaben: ["2015", "2017", "2019", "2021", "2023", "2024"],
      sichtbar: ["Wohnumfeld ist stark vernachlässigt"],
    },
    {
      antworten: { "Wohnumfeld ist stark vernachlässigt": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2015", "2017", "2019", "2021", "2023", "2024"],
      sichtbar: ["Wohnumfeld ist stark vernachlässigt"],
    },
    {
      antworten: { "Wohnumfeld ist stark vernachlässigt": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2015", "2017", "2019", "2021", "2023", "2024"],
      sichtbar: ["Wohnumfeld ist stark vernachlässigt"],
    },
    {
      antworten: { "Wohnumfeld ist stark vernachlässigt": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2026"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld-] Lage in vernachlässigter Umgebung", fall),
);
