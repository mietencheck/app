import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Fußbodenheizung": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat Fußbodenheizung"],
    },
    {
      antworten: { "Wohnung hat Fußbodenheizung": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat Fußbodenheizung"],
    },
    {
      antworten: { "Wohnung hat Fußbodenheizung": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat Fußbodenheizung"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung+] Wohnung hat Fußbodenheizung", fall),
);
