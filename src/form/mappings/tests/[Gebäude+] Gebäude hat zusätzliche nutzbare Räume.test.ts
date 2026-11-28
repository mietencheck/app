import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat zusätzliche Räume": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat zusätzliche Räume"],
    },
    {
      antworten: { "Gebäude hat zusätzliche Räume": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude hat zusätzliche Räume"],
    },
    {
      antworten: { "Gebäude hat zusätzliche Räume": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude hat zusätzliche Räume"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat zusätzliche nutzbare Räume", fall),
);
