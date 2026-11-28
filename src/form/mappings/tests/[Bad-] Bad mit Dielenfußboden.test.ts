import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad mit Dielenfußboden": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit Dielenfußboden": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad mit Dielenfußboden": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad mit Dielenfußboden", fall),
);
