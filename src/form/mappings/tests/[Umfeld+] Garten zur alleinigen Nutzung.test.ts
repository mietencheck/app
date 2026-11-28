import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Wohnumfeld hat eigenen Garten": "Ja" },
      erwartet: "checked",
      sichtbar: ["Wohnumfeld hat eigenen Garten"],
    },
    {
      antworten: { "Wohnumfeld hat eigenen Garten": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Wohnumfeld hat eigenen Garten"],
    },
    {
      antworten: { "Wohnumfeld hat eigenen Garten": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Wohnumfeld hat eigenen Garten"],
    },
    {
      antworten: {
        "Wohnumfeld hat eigenen Garten": "Nein",
        "Wohnumfeld hat Gemeinschaftsgarten": "Ja",
      },
      erwartet: "unchecked",
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Umfeld+] Garten zur alleinigen Nutzung", fall),
);
