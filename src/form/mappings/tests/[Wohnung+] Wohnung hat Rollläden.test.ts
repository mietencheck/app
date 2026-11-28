import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Rollläden": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat Rollläden"],
    },
    {
      antworten: { "Wohnung hat Rollläden": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat Rollläden"],
    },
    {
      antworten: { "Wohnung hat Rollläden": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat Rollläden"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat Rollläden", fall),
);
