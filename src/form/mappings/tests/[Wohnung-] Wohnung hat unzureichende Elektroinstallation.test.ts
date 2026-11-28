import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Ja",
        "Wohnung hat Raum mit <2 Steckdosen": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Ja",
        "Wohnung hat Raum mit <2 Steckdosen": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Ja",
        "Wohnung hat Raum mit <2 Steckdosen": "Nein",
      },
      erwartet: "unchecked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nicht sicher",
        "Wohnung hat Raum mit <2 Steckdosen": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nicht sicher",
        "Wohnung hat Raum mit <2 Steckdosen": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nein",
        "Wohnung hat Raum mit <2 Steckdosen": "Ja",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nein",
        "Wohnung hat Raum mit <2 Steckdosen": "Nicht sicher",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nein",
        "Wohnung hat Raum mit <2 Steckdosen": "Nein",
      },
      erwartet: "checked",
      ausgaben: ["2015"],
      übrigeNeutral: true,
    },
    {
      antworten: { "Wohnung hat ausreichende Elektroinstallation": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: {
        "Wohnung hat ausreichende Elektroinstallation": "Nicht sicher",
      },
      erwartet: "maybe",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
    {
      antworten: { "Wohnung hat ausreichende Elektroinstallation": "Nein" },
      erwartet: "checked",
      ausgaben: ["2017", "2019", "2021", "2023", "2024", "2026"],
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Wohnung-] Wohnung hat unzureichende Elektroinstallation",
    fall,
  ),
);
