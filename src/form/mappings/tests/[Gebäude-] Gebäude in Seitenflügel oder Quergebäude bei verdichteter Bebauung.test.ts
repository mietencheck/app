import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude ist dicht bebaut": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude ist dicht bebaut"],
    },
    {
      antworten: { "Gebäude ist dicht bebaut": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude ist dicht bebaut"],
    },
    {
      antworten: { "Gebäude ist dicht bebaut": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude ist dicht bebaut"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude-] Gebäude in Seitenflügel oder Quergebäude bei verdichteter Bebauung",
    fall,
  ),
);
