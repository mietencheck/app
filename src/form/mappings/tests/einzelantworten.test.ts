import { expect, test } from "vitest";

import { getMerkmalStates } from "~/form/api";
import { FinalAnswers } from "~/form/flow-machine-runtime";
import {
  BASE_ANSWERS,
  contractScenarios,
  evaluateAnswers,
  reachQuestions,
} from "~/form/verification/flow-paths";
import { Merkmal } from "~/mietspiegel/types";

type MappingCase = [
  merkmal: Merkmal,
  frage: keyof FinalAnswers,
  zutreffend: "Ja" | "Nein",
  ausgaben?: { ab?: number; bis?: number },
];

// Orientierungshilfe zur Spanneneinordnung, Berliner Mietspiegel 2015–2026.
const mappings: MappingCase[] = [
  [
    "[Bad+] Bad hat Einhebelmischbatterie",
    "Bad hat Einhebelmischbatterie",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Bad+] Bad hat von Badewanne getrennte Dusche",
    "Bad hat Dusche und Wanne",
    "Ja",
  ],
  ["[Bad+] Bad hat Strukturheizkörper", "Bad mit Strukturheizkörper", "Ja"],
  [
    "[Bad+] Bad hat bodengleiche Dusche",
    "Bad hat bodengleiche Dusche",
    "Ja",
    { ab: 2024 },
  ],
  ["[Küche-] Küche ohne Fenster/Entlüftung", "Küche hat Lüftung", "Nein"],
  ["[Küche-] Küche ohne Spüle", "Küche hat Spüle", "Nein"],
  [
    "[Küche-] Küche ohne ausreichende Warmwasserversorgung",
    "Küche hat Warmwasser",
    "Nein",
  ],
  ["[Küche-] Küche ohne Heizung", "Küche hat Heizung", "Nein"],
  [
    "[Küche-] Küche ohne Geschirrspüler Anschluss",
    "Küche kann Spülmaschine",
    "Nein",
  ],
  [
    "[Küche-] Küche ist nicht ausreichend gefliest",
    "Küche ist gefliest",
    "Nein",
    { ab: 2024 },
  ],
  ["[Küche+] Küche hat Einbauküche", "Küche hat Einbauküche", "Ja"],
  ["[Küche+] Küche hat Dunstabzugshaube", "Küche hat Dunstabzug", "Ja"],
  ["[Küche+] Küche hat Kühlschrank", "Küche hat Kühlschrank", "Ja"],
  [
    "[Küche+] Küche hat freistehenden Küchenblock",
    "Küche hat Kücheninsel",
    "Ja",
    { ab: 2024 },
  ],
  [
    "[Wohnung-] Wohnung hat Einfachverglasung",
    "Wohnung hat einfach verglaste Fenster",
    "Ja",
  ],
  [
    "[Wohnung-] Wohnung hat schlechten Schnitt",
    "Wohnung hat Durchgangszimmer",
    "Ja",
  ],
  [
    "[Wohnung-] Wohnung hat sichtbare Elektroinstallation",
    "Wohnung hat nicht sichtbare Elektroinstallation",
    "Nein",
  ],
  [
    "[Wohnung-] Wohnung hat kein Breitbandanschluss",
    "Wohnung hat Kabelanschluss",
    "Nein",
    { bis: 2015 },
  ],
  [
    "[Wohnung-] Wohnung hat kein Waschmaschinen Anschluss",
    "Wohnung kann Waschmaschiene",
    "Nein",
  ],
  [
    "[Wohnung-] Wohnung hat sichtbare Bewässerungsleitungen",
    "Wohnnung hat sichtbare Bewässerungsleitungen",
    "Ja",
  ],
  [
    "[Wohnung+] Wohnung hat großen Wohnraum",
    "Wohnung hat großen Wohnraum",
    "Ja",
  ],
  [
    "[Wohnung+] Wohnung hat Einbauschrank/Abstellraum",
    "Wohnung hat Abstellraum",
    "Ja",
  ],
  [
    "[Wohnung+] Wohnung hat Schallschutzfenster/Wärmeschutzverglasung",
    "Wohnung hat Schallschutzfenster",
    "Ja",
  ],
  ["[Wohnung+] Wohnung hat Rollläden", "Wohnung hat Rollläden", "Ja"],
  ["[Wohnung+] Wohnugn ist barrierearm", "Wohnung ist barrierearm", "Ja"],
  [
    "[Wohnung+] Wohnung hat zusätzliche Einbruchssicherung",
    "Wohnung hat verstärkte Tür",
    "Ja",
    { ab: 2017 },
  ],
  [
    "[Wohnung+] Wohnung hat Fußbodenheizung",
    "Wohnung hat Fußbodenheizung",
    "Ja",
  ],
  [
    "[Wohnung+] Wohnung hat nicht sichtbare Heizungsrohre",
    "Wohnung hat sichtbare Heizungsrohe",
    "Nein",
  ],
  [
    "[Wohnung+] Wohnung hat hochwertigen Boden",
    "Wohnung hat hochwertigen Bodenbelag",
    "Ja",
  ],
  [
    "[Wohnung+] Wohnung hat rückkanalfähigen Breitbandanschluss",
    "Wohnung hat Internetanschluss",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Wohnung+] Wohnung hat aufwändige Deckenverkleidung",
    "Wohnung hat aufwendige Wand- und Deckenverkleidung",
    "Ja",
  ],
  [
    "[Gebäude-] Gebäude hat keine Gegensprechanlage",
    "Gebäude hat Gegensprechanlage",
    "Nein",
  ],
  [
    "[Gebäude-] Gebäude Treppenbereich/Eingangsbereich in schlechtem Zustand",
    "Gebäude hat Treppenhaus in schlechtem Zustand",
    "Ja",
  ],
  [
    "[Gebäude-] Gebäude in schlechten Instandhaltungszustand",
    "Gebäude ist in schlechtem Zustand",
    "Ja",
  ],
  [
    "[Gebäude-] Gebäude hat keine Fahrradabstellmöglichkeit",
    "Gebäude hat Fahrradabstellmöglichkeit",
    "Nein",
    { bis: 2015 },
  ],
  [
    "[Gebäude-] Gebäude in Seitenflügel oder Quergebäude bei verdichteter Bebauung",
    "Gebäude ist dicht bebaut",
    "Ja",
  ],
  [
    "[Gebäude+] Gebäude hat zusätzliche Einbruchsicherung",
    "Gebäude hat sichere Haustür",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Gebäude+] Gebäude hat Gegensprechanlage mit Video",
    "Gebäude hat Gegensprechanlage mit Kamera",
    "Ja",
  ],
  [
    "[Gebäude+] Gebäude hat hochwertigen Eingangsbereich",
    "Gebäude hat Treppenhaus in gutem Zustand",
    "Ja",
  ],
  [
    "[Gebäude+] Gebäude hat zusätzliche nutzbare Räume",
    "Gebäude hat zusätzliche Räume",
    "Ja",
  ],
  [
    "[Gebäude+] Gebäude hat Auto Stellplatz",
    "Gebäude hat Parkplatz",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Gebäude+] Gebäude und Wohnung hat schwellenarmen Zugang",
    "Gebäude hat schwellenarmen Zugang",
    "Ja",
    { ab: 2024 },
  ],
  [
    "[Umfeld-] Lage ist besonders lärmbelastet",
    "Wohnumfeld ist besonders laut",
    "Ja",
  ],
  [
    "[Umfeld-] Lage ist regelmäßig beeinträchtigt durch Geräusche oder Gerüche von Gewerbe",
    "Wohnumfeld ist geräuschs- oder geruchsbelastet",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Umfeld-] Lage ist besonders geruchsbelastet",
    "Wohnumfeld ist geruchsbelastet",
    "Ja",
    { ab: 2017 },
  ],
  [
    "[Umfeld-] Ungepflegte und offene Müllstandfläche",
    "Wohnumfeld hat ungepflegte Müllstandsfläche",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Umfeld-] Keine Fahrradabstellmöglichkeit auf dem Grundstück",
    "Wohnumfeld hat Fahrradabstellmöglichkeiten",
    "Nein",
    { ab: 2017 },
  ],
  [
    "[Umfeld-] Lage in vernachlässigter Umgebung",
    "Wohnumfeld ist stark vernachlässigt",
    "Ja",
    { bis: 2024 },
  ],
  [
    "[Umfeld+] Bevorzugte Citylage",
    "Wohnumfeld ist repräsentativ",
    "Ja",
    { bis: 2024 },
  ],
  ["[Umfeld+] Besonders ruhige Lage", "Wohnumfeld ist besonders leise", "Ja"],
  [
    "[Umfeld+] Aufwändig gestaltetes Wohnumfeld auf dem Grundstück",
    "Wohnumfeld ist aufwendig gestaltet",
    "Ja",
  ],
  [
    "[Umfeld+] Gepflegte Müllstandsfläche",
    "Wohnumfeld hat gepflegte Müllstandsfläche",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Umfeld+] Villenartige Mehrfamilienhäuser",
    "Wohnumfeld hat villenartige Mehrfamilienhäuser",
    "Ja",
    { bis: 2015 },
  ],
  [
    "[Umfeld+] Vom Vermieter zur Verfügung gestellter Parkplatz",
    "Wohnumfeld hat Parkplatz",
    "Ja",
    { ab: 2017 },
  ],
  [
    "[Umfeld+] Garten zur alleinigen Nutzung",
    "Wohnumfeld hat eigenen Garten",
    "Ja",
  ],
];

test.each(
  mappings.flatMap(
    ([merkmal, frage, zutreffend, { ab = 2015, bis = 2026 } = {}]) =>
      contractScenarios().map((scenario) => ({
        merkmal,
        frage,
        zutreffend,
        scenario,
        gilt: Number(scenario.jahr) >= ab && Number(scenario.jahr) <= bis,
      })),
  ),
)(
  "$scenario.label: $merkmal",
  ({ merkmal, frage, zutreffend, scenario, gilt }) => {
    if (!gilt) {
      const { answers, visible } = evaluateAnswers({
        ...BASE_ANSWERS,
        ...scenario.pinned,
        Baujahr: 1918,
        [frage]: zutreffend,
      });
      expect(
        getMerkmalStates(answers as FinalAnswers, visible),
      ).not.toHaveProperty(merkmal);
      return;
    }

    const path = reachQuestions({ [frage]: zutreffend }, scenario, () => true);
    expect(path, `Kein Fragebogenpfad für ${frage}`).toBeDefined();

    const nichtZutreffend = zutreffend === "Ja" ? "Nein" : "Ja";
    const cases = [
      [zutreffend, "checked"],
      [nichtZutreffend, "unchecked"],
      ["Nicht sicher", "maybe"],
    ] as const;

    for (const [antwort, expected] of cases) {
      const { answers, visible } = evaluateAnswers({
        ...path!.answers,
        [frage]: antwort,
      });
      expect(visible.has(frage), frage).toBe(true);
      expect(
        getMerkmalStates(answers as FinalAnswers, visible)[merkmal],
        antwort,
      ).toBe(expected);
    }
  },
);

test.each(contractScenarios())(
  "$label: gespeicherte Antwort zum Gemeinschaftsgarten",
  ({ pinned }) => {
    const { answers, visible } = evaluateAnswers({
      ...BASE_ANSWERS,
      ...pinned,
      Baujahr: 1918,
      "Wohnumfeld hat eigenen Garten": "Nein",
      "Wohnumfeld hat Gemeinschaftsgarten": "Ja",
    });
    expect(
      getMerkmalStates(answers as FinalAnswers, visible)[
        "[Umfeld+] Garten zur alleinigen Nutzung"
      ],
    ).toBe("unchecked");
  },
);
