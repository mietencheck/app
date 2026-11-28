import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung ist barrierearm": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung ist barrierearm"],
    },
    {
      antworten: { "Wohnung ist barrierearm": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung ist barrierearm"],
    },
    {
      antworten: { "Wohnung ist barrierearm": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung ist barrierearm"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnugn ist barrierearm", fall),
);
