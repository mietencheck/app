import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Bad Wände ausreichend gefließt": "Ja" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad Wände ausreichend gefließt": "Nicht sicher" },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { "Bad Wände ausreichend gefließt": "Nein" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Bad-] Bad Wände nicht gefliest", fall),
);
