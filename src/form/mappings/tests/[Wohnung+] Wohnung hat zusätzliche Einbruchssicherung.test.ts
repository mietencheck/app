import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat verstärkte Tür": "Ja" },
      erwartet: "nicht anwendbar",
      ausgaben: ["2015"],
    },
    {
      antworten: { "Wohnung hat verstärkte Tür": "Ja" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat verstärkte Tür"],
    },
    {
      antworten: { "Wohnung hat verstärkte Tür": "Nein" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat verstärkte Tür"],
    },
    {
      antworten: { "Wohnung hat verstärkte Tür": "Nicht sicher" },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      sichtbar: ["Wohnung hat verstärkte Tür"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat zusätzliche Einbruchssicherung", fall),
);
