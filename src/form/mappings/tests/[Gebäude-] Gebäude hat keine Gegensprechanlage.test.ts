import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Gegensprechanlage": "Nein" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Gegensprechanlage"],
    },
    {
      antworten: { "Gebäude hat Gegensprechanlage": "Ja" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude hat Gegensprechanlage"],
    },
    {
      antworten: { "Gebäude hat Gegensprechanlage": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude hat Gegensprechanlage"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude-] Gebäude hat keine Gegensprechanlage", fall),
);
