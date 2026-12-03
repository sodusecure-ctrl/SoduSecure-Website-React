export type PentestScope =
  | "web"
  | "mobile"
  | "infrastructure"
  | "phishing"
  | "api"
  | "active_directory"
  | "cloud"
  | "software";

export type ScoreCategory =
  | "excellent_plus"
  | "testsieger"
  | "sehr_gut"
  | "gut"
  | "befriedigend"
  | "ausreichend"
  | "mangelhaft";

export interface Certificate {
  id: string; // e.g. "SS-2025-0001"
  company: string; // Company name to display
  companyUrl?: string; // Optional company website
  score: number; // e.g. 1.0, 1.5, 2.0
  category: ScoreCategory;
  date: string; // ISO date string "YYYY-MM-DD"
  validUntil: string; // ISO date string "YYYY-MM-DD"
  scope: PentestScope[];
  tester: string; // e.g. "Sodu Secure GmbH"
  findingsTotal: number;
  findingsCritical: number;
  findingsHigh: number;
  findingsMedium: number;
  findingsLow: number;
  findingsInfo: number;
  allCriticalFixed: boolean;
  description?: string; // optional short summary
  /**
   * Einschraenkung des Prüfumfangs, falls der Test nicht die gesamte
   * Angriffsfläche abgedeckt hat.
   *
   * Pflicht, sobald der Bericht selbst eine Einschraenkung ausweist. Ein
   * oeffentliches Siegel, das eine Teilpruefung wie eine Vollprüfung aussehen
   * laesst, ist irrefuehrend - gegenüber dem Kunden, dessen Kunden und uns.
   * Die Seite zeigt diesen Hinweis gut sichtbar neben dem Testumfang.
   */
  scopeNote?: string;
  /**
   * Haelt den Eintrag aus dem Google-Index heraus. Gesetzt für Demo- und
   * Platzhalter-Eintraege: Ein indexiertes Siegel für eine erfundene Firma
   * wäre ein veroeffentlichter Falscheintrag.
   */
  noindex?: boolean;
}

export const SCORE_META: Record<
  ScoreCategory,
  { label: string; color: string; bg: string; border: string; minScore: number; maxScore: number }
> = {
  excellent_plus: {
    label: "Ausgezeichnet+",
    color: "#0a6b36",
    bg: "#d4f0e0",
    border: "#0a6b36",
    minScore: 0.7,
    maxScore: 0.9,
  },
  testsieger: {
    label: "Testsieger",
    color: "#1a7a3a",
    bg: "#e6f5ec",
    border: "#1a7a3a",
    minScore: 1.0,
    maxScore: 1.0,
  },
  sehr_gut: {
    label: "Sehr gut",
    color: "#2266cc",
    bg: "#e6eeff",
    border: "#2266cc",
    minScore: 1.1,
    maxScore: 1.5,
  },
  gut: {
    label: "Gut",
    color: "#1a66bb",
    bg: "#ddeeff",
    border: "#1a66bb",
    minScore: 1.6,
    maxScore: 2.0,
  },
  befriedigend: {
    label: "Befriedigend",
    color: "#cc8800",
    bg: "#fff7e0",
    border: "#cc8800",
    minScore: 2.1,
    maxScore: 2.5,
  },
  ausreichend: {
    label: "Ausreichend",
    color: "#cc4400",
    bg: "#fff0e6",
    border: "#cc4400",
    minScore: 2.6,
    maxScore: 3.5,
  },
  mangelhaft: {
    label: "Mangelhaft",
    color: "#cc0000",
    bg: "#fff0f0",
    border: "#cc0000",
    minScore: 3.6,
    maxScore: 5.0,
  },
};

export const SCOPE_LABELS: Record<PentestScope, string> = {
  web: "Web-Applikation",
  mobile: "Mobile App",
  infrastructure: "Infrastruktur / Netzwerk",
  phishing: "Phishing-Simulation",
  api: "API-Sicherheit",
  active_directory: "Active Directory",
  cloud: "Cloud-Infrastruktur",
  software: "Software / Quellcode",
};

// ──────────────────────────────────────────────
// Certificate database – add new entries here
// ──────────────────────────────────────────────
export const CERTIFICATES: Certificate[] = [
  // Demo certificate – replace with real data
  {
    id: "SS-2025-DEMO",
    company: "Demo GmbH",
    companyUrl: "https://example.com",
    // Platzhalter, keine echte Prüfung. Darf nie in den Index.
    noindex: true,
    score: 1.0,
    category: "testsieger",
    date: "2025-01-15",
    validUntil: "2026-01-15",
    scope: ["web", "api"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 8,
    findingsCritical: 0,
    findingsHigh: 1,
    findingsMedium: 3,
    findingsLow: 3,
    findingsInfo: 1,
    allCriticalFixed: true,
    description:
      "Vollständiger Pentest der Web-Applikation und API-Endpunkte. Alle kritischen und hohen Schwachstellen wurden vor Zertifikatsausstellung behoben.",
  },
  {
    id: "SS-2026-0001",
    company: "Acut Fulfillment GmbH",
    companyUrl: "https://acut-fulfillment.de",
    score: 1.7,
    category: "gut",
    date: "2026-07-13",
    validUntil: "2028-07-13",
    scope: ["web", "api", "infrastructure"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 9,
    findingsCritical: 0,
    findingsHigh: 0,
    findingsMedium: 4,
    findingsLow: 3,
    findingsInfo: 2,
    allCriticalFixed: true,
    description:
      "Umfassender Penetrationstest der Web-Applikation, REST-API und internen Netzwerkinfrastruktur. Alle kritischen und hohen Schwachstellen wurden vor Zertifikatsausstellung vollständig behoben.",
  },
  {
    id: "SS-2026-0002",
    company: "Berliner Logistik AG",
    // Herkunft unbestaetigt (Name und Domain wirken wie ein Platzhalter).
    // Bleibt bis zur Freigabe durch den Inhaber aus dem Index.
    noindex: true,
    companyUrl: "https://berliner-logistik.de",
    score: 1.5,
    category: "sehr_gut",
    date: "2026-03-05",
    validUntil: "2027-03-05",
    scope: ["web", "active_directory", "phishing"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 19,
    findingsCritical: 1,
    findingsHigh: 3,
    findingsMedium: 7,
    findingsLow: 5,
    findingsInfo: 3,
    allCriticalFixed: true,
    description:
      "Penetrationstest der Web-Applikation, Active Directory-Infrastruktur und Phishing-Simulation mit 45 Mitarbeitern. Die kritische Schwachstelle (SQL-Injection) wurde vor Abschluss des Tests behoben.",
  },
  {
    id: "SS-2026-0003",
    company: "FinTech Solutions GmbH",
    // Herkunft unbestaetigt (Name und Domain wirken wie ein Platzhalter).
    // Bleibt bis zur Freigabe durch den Inhaber aus dem Index.
    noindex: true,
    companyUrl: "https://fintechsolutions.de",
    score: 0.7,
    category: "excellent_plus",
    date: "2026-04-01",
    validUntil: "2027-04-01",
    scope: ["web", "api", "mobile", "cloud"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 5,
    findingsCritical: 0,
    findingsHigh: 0,
    findingsMedium: 2,
    findingsLow: 2,
    findingsInfo: 1,
    allCriticalFixed: true,
    description:
      "Vollständiger Pentest der Web-App, mobilen iOS/Android-Apps, REST-API und Cloud-Infrastruktur (AWS). Das Unternehmen verfügt bereits über ein internes Bug-Bounty-Programm, regelmäßige Code-Reviews und automatisierte SAST/DAST-Pipelines - daher Ausgezeichnet+.",
  },
  {
    id: "SS-2026-0004",
    company: "Vineta Allstars",
    score: 1.3,
    category: "sehr_gut",
    date: "2026-04-05",
    validUntil: "2027-04-05",
    scope: ["web"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 9,
    findingsCritical: 0,
    findingsHigh: 1,
    findingsMedium: 4,
    findingsLow: 3,
    findingsInfo: 1,
    allCriticalFixed: true,
    description:
      "Penetrationstest der Web-Applikation von Veneta Allstars. Alle kritischen Schwachstellen wurden vor Zertifikatsausstellung behoben. Kleinere mittlere Findings sind dokumentiert und werden behoben.",
  },
  // ── Tano Care GmbH ────────────────────────────────────────────────────────
  // Quelle: Pentest-Report "Tano Care", Version 2.0 vom 03.09.2026.
  // Test 10.08.-30.08.2026, Lead Fouad Foda, Review Kerim Koc.
  //
  // Zur Note 1,5: Der Bericht weist das Gesamtrisiko ausdrücklich als
  // "niedrig" aus und nennt die Anwendung "überdurchschnittlich reif" und
  // "grundsaetzlich zertifizierungsreif". Entscheidend für die bessere Note
  // gegenüber ReportAssistant ist der Pruefumfang: authentifizierter
  // Grey-Box-Test über die gesamte Plattform, bei dem Angriffe auf Objektebene
  // (BOLA/IDOR) über mehrere Konten hinweg aktiv versucht wurden und
  // durchgehend scheiterten. Die drei mittleren Befunde haben zwei davon
  // dieselbe Ursache (fehlender serverseitiger Token-Widerruf) und sind mit
  // einer Massnahme behebbar - das verhindert eine bessere Note, rechtfertigt
  // aber keine schlechtere.
  {
    id: "SS-2026-0005",
    company: "Tano Care GmbH",
    score: 1.5,
    category: "sehr_gut",
    date: "2026-09-03",
    validUntil: "2027-09-03",
    scope: ["web", "api"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 5,
    findingsCritical: 0,
    findingsHigh: 0,
    findingsMedium: 3,
    findingsLow: 2,
    findingsInfo: 0,
    allCriticalFixed: true,
    description:
      "Authentifizierter Grey-Box-Penetrationstest der TANO-Plattform: zentrale API mit 181 Endpunkten sowie vier Weboberflächen für Verwaltung, Arzt, Patient und Einlösung. Keine kritischen und keine hohen Befunde. Angriffe auf Objektebene (BOLA/IDOR) wurden über mehrere Konten hinweg aktiv versucht und blieben durchgehend erfolglos; Mandantentrennung, Rate-Limiting und Token-Rotation erwiesen sich als wirksam. Die Ende-zu-Ende-Verschlüsselung der Gesundheitsdaten begrenzt den möglichen Schaden zusätzlich.",
    scopeNote:
      "Geprüft wurde eine eigens aufgesetzte Testumgebung, die mit dem Produktivsystem identisch ist. DoS-, Brute-Force- und Lasttests waren auftragsgemäß ausgeschlossen.",
  },

  // ── ReportAssistant AIQ GmbH ──────────────────────────────────────────────
  // Quelle: Pentest-Report, Version 1.1 vom 25.11.2026.
  // Test KW 47 (16.-20.11.2026), Lead Fouad Foda, Review Kerim Koc.
  //
  // Zur Note 1,8: Keine kritischen und keine hohen Befunde, der von außen
  // erreichbare Kern ist robust. Die Note bleibt trotzdem hinter Tano Care
  // zurück, und zwar wegen des Prüfumfangs, nicht wegen der Befunde: Dies war
  // ein unauthentifizierter Blackbox-Test. Zugriffskontrolle, IDOR bzw. BOLA,
  // Rechteausweitung und Mandantentrennung - also die Klassen mit dem höchsten
  // Schadenspotenzial - konnten mangels Testkonten nicht geprüft werden. Der
  // Bericht sagt das selbst deutlich: Das ausgewiesene Gesamtrisiko bezieht
  // sich ausdrücklich nur auf die von außen erreichbare, unauthentifizierte
  // Angriffsfläche. Eine Note, die eine Vollprüfung suggeriert, wäre hier
  // nicht zu vertreten.
  {
    id: "SS-2026-0006",
    company: "ReportAssistant AIQ GmbH",
    companyUrl: "https://www.reportassistant.de",
    score: 1.8,
    category: "gut",
    date: "2026-11-25",
    validUntil: "2027-11-25",
    scope: ["web", "api"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 11,
    findingsCritical: 0,
    findingsHigh: 0,
    findingsMedium: 2,
    findingsLow: 6,
    findingsInfo: 3,
    allCriticalFixed: true,
    description:
      "Externer Blackbox-Penetrationstest der Webanwendung und REST-API. Keine kritischen und keine hohen Befunde. Alle rund 90 datenführenden Endpunkte erzwingen eine Authentifizierung, im ausgelieferten Client-Bundle wurden keine Geheimnisse gefunden, das Fälschen von JWT ist auf beiden Prüfpfaden abgewehrt und die Edge widersteht Request Smuggling sowie der Umgehung über Proxy-Normalisierung.",
    scopeNote:
      "Unauthentifizierter Blackbox-Test der von außen erreichbaren Angriffsfläche. Zugriffskontrolle, Rechteausweitung und Mandantentrennung waren mangels Testkonten nicht Teil der Prüfung; für diese Bereiche ist ein authentifizierter Folgetest vorgesehen.",
  },
];

export function getCertificate(id: string): Certificate | undefined {
  return CERTIFICATES.find(
    (c) => c.id.toLowerCase() === id.toLowerCase()
  );
}
