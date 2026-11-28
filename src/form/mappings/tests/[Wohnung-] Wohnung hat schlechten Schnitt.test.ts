import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnung hat Durchgangszimmer": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnung hat Durchgangszimmer"],
    },
    {
      antworten: { "Wohnung hat Durchgangszimmer": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnung hat Durchgangszimmer"],
    },
    {
      antworten: { "Wohnung hat Durchgangszimmer": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnung hat Durchgangszimmer"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Wohnung-] Wohnung hat schlechten Schnitt", fall),
);
