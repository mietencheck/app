import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Küche kann Spülmaschine": "Nein" },
      erwartet: "checked",
      sichtbar: ["Küche kann Spülmaschine"],
    },
    {
      antworten: { "Küche kann Spülmaschine": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Küche kann Spülmaschine"],
    },
    {
      antworten: { "Küche kann Spülmaschine": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Küche kann Spülmaschine"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Küche-] Küche ohne Geschirrspüler Anschluss", fall),
);
