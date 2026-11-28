import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld ist aufwendig gestaltet": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnumfeld ist aufwendig gestaltet"],
    },
    {
      antworten: { "Wohnumfeld ist aufwendig gestaltet": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnumfeld ist aufwendig gestaltet"],
    },
    {
      antworten: { "Wohnumfeld ist aufwendig gestaltet": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnumfeld ist aufwendig gestaltet"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Umfeld+] Aufwändig gestaltetes Wohnumfeld auf dem Grundstück",
    fall,
  ),
);
