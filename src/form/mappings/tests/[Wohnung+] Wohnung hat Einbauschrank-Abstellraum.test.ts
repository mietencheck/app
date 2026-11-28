import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Abstellraum": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat Abstellraum"],
    },
    {
      antworten: { "Wohnung hat Abstellraum": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat Abstellraum"],
    },
    {
      antworten: { "Wohnung hat Abstellraum": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat Abstellraum"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat Einbauschrank/Abstellraum", fall),
);
