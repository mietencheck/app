import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Treppenhaus in schlechtem Zustand": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Treppenhaus in schlechtem Zustand"],
    },
    {
      antworten: { "Gebäude hat Treppenhaus in schlechtem Zustand": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude hat Treppenhaus in schlechtem Zustand"],
    },
    {
      antworten: {
        "Gebäude hat Treppenhaus in schlechtem Zustand": "Nicht sicher",
      },
      erwartet: "maybe",
      sichtbar: ["Gebäude hat Treppenhaus in schlechtem Zustand"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude-] Gebäude Treppenbereich/Eingangsbereich in schlechtem Zustand",
    fall,
  ),
);
