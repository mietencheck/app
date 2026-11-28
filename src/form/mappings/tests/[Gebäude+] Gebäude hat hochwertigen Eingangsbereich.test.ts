import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Treppenhaus in gutem Zustand": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Treppenhaus in gutem Zustand"],
    },
    {
      antworten: { "Gebäude hat Treppenhaus in gutem Zustand": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude hat Treppenhaus in gutem Zustand"],
    },
    {
      antworten: { "Gebäude hat Treppenhaus in gutem Zustand": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude hat Treppenhaus in gutem Zustand"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat hochwertigen Eingangsbereich", fall),
);
