import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Ja",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Ja",
      },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Ja",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Ja",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Nicht sicher",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Ja",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Nicht sicher",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Duschen nur in freistehender Badewanne": "Nicht sicher",
        "Duschen nur in freistehender Badewanne in nicht modernisiertem Bad":
          "Nein",
      },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Duschen nur in freistehender Badewanne": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Bad-] Bad ohne separate Dusche mit frei stehender Wanne",
    fall,
  ),
);
