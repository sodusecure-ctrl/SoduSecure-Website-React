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
  /**
   * Zahl der Befunde, die in einem Nachtest als behoben bestaetigt wurden.
   *
   * Nur gesetzt, wenn tatsaechlich ein Retest stattgefunden hat. Ohne dieses
   * Feld muesste ein Retest-Zertifikat entweder die urspruengliche Verteilung
   * zeigen - dann sieht ein geschlossener hoher Befund aus wie ein offener -
   * oder nur die Restbefunde, dann verschwindet die Pruefleistung. Beides waere
   * falsch. Die Seite zeigt die Zahl neben der Gesamtzahl.
   */
  findingsFixed?: number;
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
  // ── SEMDATEX GmbH ─────────────────────────────────────────────────────────
  // Quelle: Pentest-Report "Penetrationstest fuer MoRe Care (Retest)",
  // Version 3.3 vom 27.10.2026. Ersttest 01.09.-21.09.2026, Retest 20.10.2026,
  // Nachtest Connection-Controller 21.10.2026, Klaerung A3/A5 am 27.10.2026.
  // Lead Kerim Koc, Review Fouad Foda.
  //
  // Befundverteilung aus dem Bericht (CVSS 3.1): A1 8,8 und A2 8,1 hoch;
  // A4 6,5, B1 5,3, C1 5,3, C2 5,3, D1 4,3 mittel; D2 3,1, A3 2,7, A5 2,7
  // niedrig. Summe 10, davon acht im Retest als behoben bestaetigt.
  //
  // Zur Note 1,5: Der Bericht weist nach dem Retest keinen offenen Befund ab
  // Stufe mittel mehr aus; beide zuvor hohen Befunde - Cross-Tenant-Zugriff im
  // Connection-Controller und fehlende Objektautorisierung im Dienst fuer
  // kardiale Alarm-Schwellen - sind geschlossen und nachgetestet. Damit trifft
  // die Definition von "sehr gut" wortwoertlich zu: alle kritischen und hohen
  // Befunde waren vor Abschluss behoben. Der Pruefumfang ist der breiteste der
  // bisherigen Zertifikate (authentifizierter Grey-Box-Test ueber fuenf Hosts
  // plus AWS- und Kubernetes-Umgebung), was die Aussage zusaetzlich traegt.
  //
  // Keine bessere Note als 1,5, und zwar bewusst am unteren Rand des Bandes:
  // Der Ersttest fand zwei hohe Befunde zur Mandantentrennung in einer
  // Medizinprodukt-Software. Das gute Ergebnis ist das Produkt konsequenter
  // Nachbesserung, nicht einer von Anfang an reifen Anwendung - dieser
  // Unterschied soll in der Note sichtbar bleiben. Zwei niedrige Befunde sind
  // ausserdem weiterhin offen, auch wenn sie als spezifiziertes Verhalten fuer
  // MVP V1.0 akzeptiert und im Nachtest bestaetigt sind.
  {
    id: "SS-2026-0007",
    company: "SEMDATEX GmbH",
    companyUrl: "https://www.semdatex.com",
    score: 1.5,
    category: "sehr_gut",
    date: "2026-10-27",
    validUntil: "2027-10-27",
    scope: ["web", "api", "infrastructure", "cloud"],
    tester: "Sodu Secure GmbH",
    findingsTotal: 10,
    findingsCritical: 0,
    findingsHigh: 2,
    findingsMedium: 5,
    findingsLow: 3,
    findingsInfo: 0,
    findingsFixed: 8,
    allCriticalFixed: true,
    description:
      "Authentifizierter Grey-Box-Penetrationstest der cloudbasierten Medizinprodukt-Software MoRe Care mit anschließendem Retest. Geprüft wurden Frontend, zentrale REST-API, HAPI-FHIR-Server, der Dienst für kardiale Alarm-Schwellen, der Keycloak-Identity-Provider sowie die AWS- und Kubernetes-Umgebung. Von zehn Befunden sind acht behoben und im Retest bestätigt, darunter beide hohen Befunde zur Mandantentrennung. Nach dem Retest ist kein Befund ab Stufe mittel mehr offen. Der Authentifizierungskern mit Keycloak und RS256 bleibt solide, der Patientenkern ist wirksam nach Mandant getrennt, von außen sind nur die Ports 80 und 443 erreichbar.",
    scopeNote:
      "Geprüft wurde die bereitgestellte Testumgebung, Produktivsysteme waren nicht Gegenstand des Tests. Social Engineering und destruktive Schreibzugriffe auf Fremdobjekte waren auftragsgemäß ausgeschlossen. Zwei niedrige Befunde bleiben offen und sind nach Klärung mit dem Kunden als spezifiziertes Verhalten für MVP V1.0 akzeptiert.",
  },
];

export function getCertificate(id: string): Certificate | undefined {
  return CERTIFICATES.find(
    (c) => c.id.toLowerCase() === id.toLowerCase()
  );
}
