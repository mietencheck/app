import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: {
        Energieverbrauchskennwert: "---",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "--",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "-",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "0",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "+",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "++",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energieverbrauchskennwert: "+++",
        "Kennt Energieverbrauch oder Energiebedarf": "Energieverbrauchswert",
        Energiebedarfskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energieverbrauchskennwert"],
      ausgeblendet: ["Energiebedarfskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "---",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "--",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "-",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "+++",
      },
      erwartet: "checked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "0",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "+",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "++",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
    {
      antworten: {
        Energiebedarfskennwert: "+++",
        "Kennt Energieverbrauch oder Energiebedarf": "Ernergiebedarfswert",
        Energieverbrauchskennwert: "---",
      },
      erwartet: "unchecked",
      sichtbar: ["Energiebedarfskennwert"],
      ausgeblendet: ["Energieverbrauchskennwert"],
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude-] Energieverbrauchskennwert größer als 170/155/145",
    fall,
  ),
);
