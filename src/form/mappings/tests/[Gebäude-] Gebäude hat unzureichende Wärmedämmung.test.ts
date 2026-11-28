import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Gebäude hat schlechte Wärmedämmung": "Ja",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "checked",
      sichtbar: ["Gebäude hat schlechte Wärmedämmung"],
    },
    {
      antworten: {
        "Gebäude hat schlechte Wärmedämmung": "Nicht sicher",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "maybe",
    },
    {
      antworten: { "Gebäude hat schlechte Wärmedämmung": "Nein" },
      erwartet: "unchecked",
    },
    {
      antworten: {
        "Gebäude hat Heizanlage mit ungünstigem Wirkungsgrad": "Ja",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "checked",
      sichtbar: ["Gebäude hat Heizanlage mit ungünstigem Wirkungsgrad"],
    },
    {
      antworten: {
        "Gebäude hat Heizanlage mit ungünstigem Wirkungsgrad": "Nicht sicher",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "maybe",
    },
    {
      antworten: {
        "Gebäude hat Heizanlage mit ungünstigem Wirkungsgrad": "Nein",
      },
      erwartet: "unchecked",
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude-] Gebäude hat unzureichende Wärmedämmung", fall),
);
