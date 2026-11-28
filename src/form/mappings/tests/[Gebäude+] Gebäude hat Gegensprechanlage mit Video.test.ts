import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { "Gebäude hat Gegensprechanlage mit Kamera": "Ja" },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Gegensprechanlage mit Kamera"],
    },
    {
      antworten: { "Gebäude hat Gegensprechanlage mit Kamera": "Nein" },
      erwartet: "unchecked",
      sichtbar: ["Gebäude hat Gegensprechanlage mit Kamera"],
    },
    {
      antworten: { "Gebäude hat Gegensprechanlage mit Kamera": "Nicht sicher" },
      erwartet: "maybe",
      sichtbar: ["Gebäude hat Gegensprechanlage mit Kamera"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat Gegensprechanlage mit Video", fall),
);
