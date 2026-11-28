import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude ist in schlechtem Zustand": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude ist in schlechtem Zustand"],
    },
    {
      antworten: { "Gebäude ist in schlechtem Zustand": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude ist in schlechtem Zustand"],
    },
    {
      antworten: { "Gebäude ist in schlechtem Zustand": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude ist in schlechtem Zustand"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude-] Gebäude in schlechten Instandhaltungszustand", fall),
);
