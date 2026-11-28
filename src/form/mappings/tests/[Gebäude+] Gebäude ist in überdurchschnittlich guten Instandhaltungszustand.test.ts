import { test } from "vitest";

import { mietspiegelTestfälle, prüfeMerkmal } from "./merkmal-testfall";

test.each(
  mietspiegelTestfälle([
    {
      antworten: { Baujahr: 1918, "Gebäude ist in gutem Zustand": "Ja" },
      erwartet: "checked",
      übrigeNeutral: true,
    },
    {
      antworten: {
        Baujahr: 1918,
        "Gebäude ist in gutem Zustand": "Nicht sicher",
      },
      erwartet: "maybe",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 1918, "Gebäude ist in gutem Zustand": "Nein" },
      erwartet: "unchecked",
      übrigeNeutral: true,
    },
    {
      antworten: { Baujahr: 2016, "Gebäude ist in gutem Zustand": "Ja" },
      erwartet: "unchecked",
      ausgaben: ["2024"],
      ausgeblendet: ["Gebäude ist in gutem Zustand"],
      vorzeitigerAusstieg: true,
      übrigeNeutral: true,
    },
  ]),
)("$ausgabe · $antworten → $erwartet", (fall) =>
  prüfeMerkmal(
    "[Gebäude+] Gebäude ist in überdurchschnittlich gutem Instandhaltungszustand",
    fall,
  ),
);
