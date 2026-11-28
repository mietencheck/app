import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Gebäude hat gute Wärmedämmung": "Ja",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "checked",
      sichtbar: ["Gebäude hat gute Wärmedämmung"],
    },
    {
      antworten: {
        "Gebäude hat gute Wärmedämmung": "Nicht sicher",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "maybe",
    },
    {
      antworten: { "Gebäude hat gute Wärmedämmung": "Nein" },
      erwartet: "unchecked",
    },
    {
      antworten: {
        "Gebäude hat moderne Heizanlage": "Ja",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "checked",
      sichtbar: ["Gebäude hat moderne Heizanlage"],
    },
    {
      antworten: {
        "Gebäude hat moderne Heizanlage": "Nicht sicher",
        "Kennt Energieverbrauch oder Energiebedarf": "Nein",
      },
      erwartet: "maybe",
    },
    {
      antworten: { "Gebäude hat moderne Heizanlage": "Nein" },
      erwartet: "unchecked",
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal("[Gebäude+] Gebäude hat zusätzliche Wärmedämmung", fall),
);
