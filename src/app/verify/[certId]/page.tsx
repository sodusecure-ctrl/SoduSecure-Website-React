import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getCertificate,
  SCORE_META,
  SCOPE_LABELS,
  CERTIFICATES,
  type Certificate,
} from "@/data/certificates";
import {
  Shield,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  ExternalLink,
  ArrowRight,
  Copy,
} from "lucide-react";

/**
 * Kurzbedeutung je Notenstufe.
 *
 * Steht bewusst hier und nicht in certificates.ts: Es ist Darstellung, keine
 * Zertifikatsdaten. Vorher lag dieselbe Erklaerung als sieben Absaetze lange
 * Textwand in einer eigenen Karte unter der Skala - auf jeder der sechs
 * Zertifikatsseiten identisch. Das machte die Seiten untereinander fast
 * deckungsgleich, was bei unserem Indexierungsproblem genau falsch ist. Jetzt
 * steht die Erklaerung dort, wo die Note steht.
 */
const SCORE_BEDEUTUNG: Record<string, string> = {
  excellent_plus:
    "Alle Prüfungen bestanden und darüber hinaus eigene Sicherheitsprozesse im Betrieb, etwa ein Bug-Bounty-Programm oder wiederkehrende Tests.",
  testsieger:
    "Höchstnote. Alle geprüften Bereiche bestanden, zum Zeitpunkt der Ausstellung kein kritischer und kein hoher Befund offen.",
  sehr_gut:
    "Kleinere Schwachstellen gefunden. Alle kritischen und hohen Befunde waren vor Abschluss des Tests behoben.",
  gut: "Mehrere Schwachstellen gefunden. Kritische Befunde behoben, einzelne mittlere offen, mit dokumentiertem Behebungsplan.",
  befriedigend:
    "Mittlere bis hohe Schwachstellen gefunden, die Nachbesserung läuft. Keine unmittelbare Gefahr für Nutzerdaten.",
  ausreichend:
    "Deutliche Schwachstellen gefunden. Der Betrieb ist vertretbar, die Behebung aber dringend.",
  mangelhaft:
    "Erhebliche Schwachstellen offen. Ein Zertifikat wird in der Regel erst nach vollständiger Behebung ausgestellt.",
};

/**
 * Interne Verlinkung. Jedes Modul aus dem Testumfang verlinkt auf die Seite,
 * die genau dieses Modul beschreibt - wer das Siegel prueft, hat gerade eine
 * konkrete Frage ("was heisst API-Sicherheit?") und soll die Antwort finden,
 * ohne zur Startseite zurueckzugehen.
 */
const SCOPE_LINKS: Record<string, { href: string; titel: string; text: string }> = {
  web: {
    href: "/services/web-application-testing",
    titel: "Webanwendungen prüfen",
    text: "Wie wir Anmeldung, Rechteverwaltung, Eingaben und Sitzungen einer Webanwendung angreifen.",
  },
  api: {
    href: "/services/api-security-testing",
    titel: "API-Sicherheit prüfen",
    text: "Was an Schnittstellen schiefgeht: fehlende Zugriffskontrolle, offene Endpunkte, manipulierbare Objekt-IDs.",
  },
  infrastructure: {
    href: "/services/infrastructure-testing",
    titel: "Infrastruktur prüfen",
    text: "Von außen erreichbare Systeme, offene Dienste und Fehlkonfigurationen am Netzwerkrand.",
  },
  mobile: {
    href: "/services/mobile-app-testing",
    titel: "Mobile Apps prüfen",
    text: "App, lokale Datenhaltung und Backend-Kommunikation unter iOS und Android.",
  },
  active_directory: {
    href: "/services/active-directory",
    titel: "Active Directory prüfen",
    text: "Der Weg vom ersten Benutzerkonto zum Domänenadministrator, Schritt für Schritt nachgestellt.",
  },
  cloud: {
    href: "/services/cloud-devops-testing",
    titel: "Cloud und DevOps prüfen",
    text: "Berechtigungen, Speicher und Build-Pipelines in AWS, Azure und Google Cloud.",
  },
  phishing: {
    href: "/phishing-simulation",
    titel: "Phishing-Simulation",
    text: "Wie weit ein Angreifer kommt, ohne eine einzige technische Schwachstelle zu nutzen.",
  },
  software: {
    href: "/sodu-audit-ai",
    titel: "Quellcode prüfen",
    text: "Code-Audit, das Schwachstellen dort findet, wo sie entstehen - vor dem Deployment.",
  },
};

const BASIS_LINKS = [
  {
    href: "/penetrationstest",
    titel: "Was ein Penetrationstest ist",
    text: "Ablauf, Abgrenzung zum Schwachstellenscan und die Frage, wann ein Test sinnvoll ist.",
  },
  {
    href: "/pentest-kosten",
    titel: "Was ein Penetrationstest kostet",
    text: "Preisspannen nach Umfang und die Faktoren, die den Aufwand tatsächlich treiben.",
  },
  {
    href: "/pentest-konfigurator",
    titel: "Eigenen Prüfumfang festlegen",
    text: "In wenigen Minuten zusammenstellen, was geprüft werden soll, und eine Preisspanne erhalten.",
  },
  {
    href: "/penetrationstest-anbieter",
    titel: "Anbieter vergleichen",
    text: "Woran sich ein belastbarer Prüfbericht erkennen lässt und welche Warnsignale es gibt.",
  },
  {
    href: "/verify",
    titel: "Weiteres Zertifikat prüfen",
    text: "Kennung eingeben und ein anderes von uns ausgestelltes Siegel nachprüfen.",
  },
];

// ── Static params for pre-rendering ──────────────────────────────────────────
export async function generateStaticParams() {
  return CERTIFICATES.map((c) => ({ certId: c.id }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ certId: string }>;
}): Promise<Metadata> {
  const { certId } = await params;
  const cert = getCertificate(certId);
  if (!cert) {
    return { title: "Zertifikat nicht gefunden" };
  }
  const meta = SCORE_META[cert.category];
  const score = cert.score.toFixed(1).replace(".", ",");
  const url = `https://sodusecure.com/verify/${cert.id}`;

  // Firmenname zuerst, Kennung hinten: Wer hier sucht, sucht nach der Firma
  // oder nach "Zertifikat prüfen" - nicht nach "SS-2026-0005".
  const title = `${cert.company}: Pentest-Zertifikat geprüft (${meta.label})`;
  const beschreibung =
    `Verifiziertes Pentest-Zertifikat ${cert.id} für ${cert.company}. ` +
    `Bewertung ${meta.label} mit ${score}, ausgestellt am ` +
    `${new Date(cert.date).toLocaleDateString("de-DE")}, geprüft von Sodu Secure.`;

  return {
    title: { absolute: title },
    description: beschreibung.slice(0, 155),
    // Platzhalter-Eintraege bleiben draussen: Ein indexiertes Siegel fuer eine
    // erfundene Firma waere ein veroeffentlichter Falscheintrag.
    ...(cert.noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: `Verifizierter Penetrationstest von Sodu Secure. Bewertung: ${score} (${meta.label}).`,
      url,
      siteName: "Sodu Secure",
    },
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function isExpired(validUntil: string) {
  return new Date(validUntil) < new Date();
}

function FindingBar({
  label,
  count,
  color,
  max,
}: {
  label: string;
  count: number;
  color: string;
  max: number;
}) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-20 shrink-0 text-gray-400">{label}</span>
      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="w-6 text-right font-semibold text-white">{count}</span>
    </div>
  );
}

// ── Badge embed code helper ───────────────────────────────────────────────────
// Bewusst nur <a> + <img> ohne style-Attribute: der Schnipsel funktioniert damit
// unverändert in HTML, CMS-Baukästen UND React/JSX (style-Strings würden dort
// eine Client-Exception werfen).
/**
 * Einbettungscode fuer die Kundenwebsite.
 *
 * Der Anker tragt bewusst nur rel="noopener noreferrer" - das sind
 * Sicherheitsattribute, keine Crawl-Direktiven. Der Link ist also dofollow.
 *
 * Bei einem Bild-Link wertet Google das alt-Attribut als Ankertext. Vorher
 * stand dort "Security-Zertifikat SS-2026-0006: Gut (1,8)" - der Link zaehlte,
 * der Ankertext war verschenkt, weil weder "Penetrationstest" noch irgendein
 * anderer relevanter Begriff vorkam.
 *
 * Jetzt steht das Fachwort genau einmal darin, dazu der Firmenname und die
 * Bewertung. Mehr bewusst nicht: Badge-Links mit keywordgespickten Ankertexten
 * sind der Lehrbuchfall eines Linkschemas, und ein auf vielen Kundenseiten
 * wiederholter Ankertext faellt doppelt auf. Ein beschreibender Satz, der
 * stimmt, ist hier der belastbare Weg.
 */
function getBadgeCode(cert: Certificate): string {
  const meta = SCORE_META[cert.category];
  const scoreDisplay = cert.score.toFixed(1).replace(".", ",");
  const altText = `Penetrationstest durch Sodu Secure bestanden: ${cert.company}, Bewertung ${meta.label} (${scoreDisplay})`;
  return `<a href="https://sodusecure.com/verify/${cert.id}" target="_blank" rel="noopener noreferrer">
  <img src="https://sodusecure.com/badge/${cert.id}" width="200" height="256" loading="lazy" alt="${altText}" />
</a>`;
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function VerifyPage({
  params,
}: {
  params: Promise<{ certId: string }>;
}) {
  const { certId } = await params;
  const cert = getCertificate(certId);
  if (!cert) notFound();

  const meta = SCORE_META[cert.category];
  const expired = isExpired(cert.validUntil);
  const scoreDisplay = cert.score.toFixed(1).replace(".", ",");
  const embedCode = getBadgeCode(cert);

  // Zuerst die Module aus dem Testumfang, danach die Grundlagen.
  const weiterLinks = [
    ...cert.scope.map((sc) => SCOPE_LINKS[sc]).filter(Boolean),
    ...BASIS_LINKS,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Certification",
    name: `Sodu Secure Security-Zertifikat ${cert.id}`,
    description: cert.description ?? `Verifizierter Penetrationstest für ${cert.company}`,
    dateCreated: cert.date,
    validThrough: cert.validUntil,
    certificationStatus: expired ? "Expired" : "Active",
    issuedBy: {
      "@type": "Organization",
      name: "Sodu Secure GmbH",
      url: "https://sodusecure.com",
    },
    recognizedBy: {
      "@type": "Organization",
      name: cert.company,
      url: cert.companyUrl,
    },
    // Der Geltungsbereich gehoert mit ins Schema, nicht nur in den sichtbaren
    // Text - sonst zitieren KI-Systeme die Bewertung ohne die Einschraenkung.
    ...(cert.scopeNote ? { usageInfo: cert.scopeNote } : {}),
    about: cert.scope.map((sc) => ({ "@type": "Thing", name: SCOPE_LABELS[sc] })),
    url: `https://sodusecure.com/verify/${cert.id}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="verify-page min-h-screen bg-[#0a0a0a] text-white">
        {/* ── Top bar ── */}
        <div className="border-b border-white/10 bg-[#111]">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-white hover:text-red-400 transition-colors"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="100" height="100" rx="20" fill="#cc0000" />
                <path
                  d="M50 10 L82 26 L82 58 C82 74 65 88 50 92 C35 88 18 74 18 58 L18 26 Z"
                  fill="white"
                />
                <text
                  x="50"
                  y="66"
                  textAnchor="middle"
                  fontSize="38"
                  fontWeight="900"
                  fill="#cc0000"
                  fontFamily="Segoe UI,sans-serif"
                >
                  S
                </text>
              </svg>
              <div className="leading-tight">
                <div className="font-bold text-base">SODU</div>
                <div className="text-xs text-gray-400 -mt-1">Secure</div>
              </div>
            </Link>
            <span className="text-xs text-gray-500 uppercase tracking-widest">
              Zertifikats-Verifikation
            </span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">

          {/* ── Kopf ──
              Die Seite hatte keine H1. Auf einer Seite, die indexiert werden
              soll, fehlt damit das wichtigste Ueberschriftensignal - und
              optisch begann sie ohne Titel, direkt mit dem Statusbanner. */}
          <header className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              <Shield size={14} className="shrink-0" />
              Verifiziertes Pentest-Zertifikat
            </div>
            <h1 className="text-3xl md:text-[2.6rem] font-black leading-[1.1] text-white">
              {cert.company}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-gray-400">
              Diese Seite belegt einen Penetrationstest, den{" "}
              <strong className="font-semibold text-white">Sodu Secure</strong> durchgeführt hat.
              Bewertung, Prüfumfang und Befunde stehen hier so, wie sie im Prüfbericht vom{" "}
              {formatDate(cert.date)} dokumentiert sind - nachprüfbar unter der Kennung{" "}
              <span className="font-mono font-semibold text-red-400">{cert.id}</span>.
            </p>
          </header>

          {/* ── Status banner ── */}
          {expired ? (
            <div className="flex items-center gap-3 bg-yellow-900/30 border border-yellow-700/50 rounded-xl px-5 py-4 text-yellow-300">
              <AlertTriangle className="shrink-0" size={20} />
              <span className="text-sm font-medium">
                Dieses Zertifikat ist abgelaufen (gültig bis{" "}
                {formatDate(cert.validUntil)}). Der Pentest-Status muss erneuert werden.
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3 bg-green-900/30 border border-green-700/50 rounded-xl px-5 py-4 text-green-300">
              <CheckCircle className="shrink-0" size={20} />
              <span className="text-sm font-medium">
                Dieses Zertifikat ist <strong>aktiv und verifiziert</strong>. Gültig bis{" "}
                {formatDate(cert.validUntil)}.
              </span>
            </div>
          )}

          {/* ── Hero card ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Score card */}
            <div
              className="flex flex-col items-center justify-center rounded-2xl p-8 text-center"
              style={{
                background: `${meta.bg}18`,
                border: `2px solid ${meta.border}55`,
              }}
            >
              <div className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                Security Score
              </div>
              <div
                className="text-6xl font-black leading-none mb-2"
                style={{ color: meta.color }}
              >
                {scoreDisplay}
              </div>
              <div className="text-sm text-gray-500 mb-4">von 1,0 (Bestwert)</div>
              <div
                className="px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider"
                style={{ background: meta.bg, color: meta.color, border: `1px solid ${meta.border}` }}
              >
                {meta.label}
              </div>
            </div>

            {/* Details */}
            <div className="md:col-span-2 bg-[#111] border border-white/10 rounded-2xl p-6 space-y-4">
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                  Unternehmen
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-white">{cert.company}</span>
                  {cert.companyUrl && (
                    <Link
                      href={cert.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    Zertifikat-ID
                  </div>
                  <div className="font-mono text-red-400 font-semibold">{cert.id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    Prüfer
                  </div>
                  <div className="text-white">{cert.tester}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    Ausgestellt am
                  </div>
                  <div className="flex items-center gap-1.5 text-white">
                    <Calendar size={13} className="text-gray-500" />
                    {formatDate(cert.date)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                    Gültig bis
                  </div>
                  <div
                    className={`flex items-center gap-1.5 ${
                      expired ? "text-yellow-400" : "text-white"
                    }`}
                  >
                    <Calendar size={13} className="text-gray-500" />
                    {formatDate(cert.validUntil)}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                  Testumfang (Scope)
                </div>
                <div className="flex flex-wrap gap-2">
                  {cert.scope.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-3 py-1 rounded-full bg-red-900/30 border border-red-800/50 text-red-300"
                    >
                      {SCOPE_LABELS[s]}
                    </span>
                  ))}
                </div>
              </div>

              {cert.description && (
                <div className="text-sm text-gray-400 border-t border-white/10 pt-3">
                  {cert.description}
                </div>
              )}
            </div>
          </div>

          {/* ── Geltungsbereich ──
              Eigener Abschnitt statt Randnotiz in der Detailkarte: Die
              Einschraenkung entscheidet darueber, was das Siegel aussagt, und
              gehoert deshalb nicht ins Kleingedruckte. Die Farbwerte stehen als
              .verify-scope* auch in globals.css - die Amber-Toene von Tailwind
              sind auf dunklen Grund gerechnet, im Light-Mode stand sonst heller
              Text auf hellem Grund. */}
          {cert.scopeNote && (
            <section className="verify-scope rounded-2xl border border-amber-500/35 bg-amber-500/[0.08] p-6">
              <div className="flex items-center gap-2.5">
                <AlertTriangle size={17} className="shrink-0 text-amber-400" />
                <h2 className="verify-scope-title text-sm font-bold uppercase tracking-widest text-amber-300">
                  Geltungsbereich der Prüfung
                </h2>
              </div>
              <p className="verify-scope-text mt-3 max-w-4xl text-[0.95rem] leading-relaxed text-amber-50">
                {cert.scopeNote}
              </p>
              <p className="verify-scope-note mt-3 max-w-4xl text-xs leading-relaxed text-amber-200/80">
                Einschränkungen des Prüfumfangs weisen wir offen aus. Ein Siegel, das eine
                Teilprüfung wie eine Vollprüfung aussehen lässt, hält keiner technischen
                Rückfrage stand.
              </p>
            </section>
          )}

          {/* ── Findings ── */}
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-1">Testergebnisse</h2>
            <p className="text-xs text-gray-500 mb-5">
              {typeof cert.findingsFixed === "number"
                ? "Alle im Test identifizierten Schwachstellen nach Schweregrad, einschließlich der im Nachtest geschlossenen"
                : "Anzahl identifizierter Schwachstellen nach Schweregrad"}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <FindingBar
                  label="Kritisch"
                  count={cert.findingsCritical}
                  color="#cc0000"
                  max={cert.findingsTotal || 1}
                />
                <FindingBar
                  label="Hoch"
                  count={cert.findingsHigh}
                  color="#e05c00"
                  max={cert.findingsTotal || 1}
                />
                <FindingBar
                  label="Mittel"
                  count={cert.findingsMedium}
                  color="#cc8800"
                  max={cert.findingsTotal || 1}
                />
                <FindingBar
                  label="Niedrig"
                  count={cert.findingsLow}
                  color="#2266cc"
                  max={cert.findingsTotal || 1}
                />
                <FindingBar
                  label="Info"
                  count={cert.findingsInfo}
                  color="#555"
                  max={cert.findingsTotal || 1}
                />
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-gray-400">Gefundene Schwachstellen gesamt</span>
                  <span className="font-bold text-white text-lg">{cert.findingsTotal}</span>
                </div>
                {/* Nur bei Zertifikaten mit Retest. Ohne diese Zeile sieht ein
                    geschlossener hoher Befund in der Verteilung oben aus wie ein
                    offener - die Pruefleistung waere nicht ablesbar. */}
                {typeof cert.findingsFixed === "number" && (
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="text-gray-400">Im Nachtest als behoben bestätigt</span>
                    <span className="flex items-center gap-1.5 font-semibold text-green-400">
                      <CheckCircle size={15} />
                      {cert.findingsFixed} von {cert.findingsTotal}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Alle kritischen Findings behoben</span>
                  {cert.allCriticalFixed ? (
                    <span className="flex items-center gap-1.5 text-green-400 font-semibold">
                      <CheckCircle size={15} /> Ja
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-red-400 font-semibold">
                      <XCircle size={15} /> Nein
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Zertifikatsstatus</span>
                  {expired ? (
                    <span className="text-yellow-400 font-semibold">Abgelaufen</span>
                  ) : (
                    <span className="text-green-400 font-semibold">Aktiv</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Bewertungsskala ──
              Vorher zwei Karten: die Skala und darunter eine Textwand aus
              sieben Absaetzen, die auf allen Zertifikatsseiten identisch war.
              Die Erklaerung steht jetzt in der jeweiligen Stufe - kuerzer,
              klarer und ohne dass sich die Seiten gegenseitig kannibalisieren. */}
          <section className="bg-[#111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-1">Wie diese Note zustande kommt</h2>
            <p className="text-xs leading-relaxed text-gray-500 mb-5 max-w-3xl">
              Der Security Score folgt dem Schulnotenprinzip, 1,0 ist der Bestwert. Maßgeblich sind
              Schweregrad und Anzahl der Befunde, der Stand ihrer Behebung bei Abschluss des Tests
              und der Prüfumfang: Ein Test, der große Teile der Angriffsfläche nicht erreicht, kann
              keine Spitzennote tragen.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(SCORE_META).map(([key, m]) => {
                const aktiv = key === cert.category;
                return (
                  <div
                    key={key}
                    className={`rounded-xl p-4 border ${aktiv ? "outline outline-2" : ""}`}
                    style={{
                      background: `${m.bg}${aktiv ? "2E" : "18"}`,
                      borderColor: `${m.border}${aktiv ? "70" : "40"}`,
                      outlineColor: aktiv ? m.border : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: m.color }}
                      >
                        {m.label}
                      </span>
                      {aktiv && (
                        <span
                          className="shrink-0 text-[0.65rem] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider"
                          style={{ background: m.bg, color: m.color }}
                        >
                          Diese Bewertung
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">
                      Score:{" "}
                      {m.minScore === m.maxScore
                        ? m.minScore.toFixed(1).replace(".", ",")
                        : `${m.minScore.toFixed(1).replace(".", ",")} – ${m.maxScore.toFixed(1).replace(".", ",")}`}
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        aktiv ? "text-white/85" : "text-gray-500"
                      }`}
                    >
                      {SCORE_BEDEUTUNG[key]}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Embed code ── */}
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-1">Badge Embed-Code</h2>
            <p className="text-xs text-gray-500 mb-4">
              Diesen Code in die Website einbetten – der Badge wird als Bild geladen und verlinkt
              automatisch auf diese Verifikationsseite. Funktioniert in HTML, WordPress, Baukästen
              und unverändert auch in React/JSX.
            </p>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/badge/${cert.id}`}
                width={200}
                height={256}
                alt={`Badge-Vorschau für ${cert.id}`}
                className="shrink-0 rounded-xl"
              />
              <pre className="flex-1 w-full text-xs text-green-300 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {embedCode}
              </pre>
            </div>
          </div>

          {/* ── Weiterfuehrend ──
              Interne Verlinkung aus dem Testumfang heraus. Wer das Siegel
              prueft, hat gerade eine konkrete Frage - und findet die Antwort
              hier, statt die Seite wieder zu verlassen. */}
          <section className="bg-[#111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-1">Was hier geprüft wurde</h2>
            <p className="text-xs text-gray-500 mb-5">
              Die Module aus dem Testumfang dieses Zertifikats und die Grundlagen dazu
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {weiterLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-[#0a0a0a] p-4 transition-colors hover:border-red-500/40"
                >
                  <ArrowRight
                    size={15}
                    className="mt-0.5 shrink-0 text-red-500 transition-transform group-hover:translate-x-0.5"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white transition-colors group-hover:text-red-400">
                      {l.titel}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-gray-500">{l.text}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Footer ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-gray-600">
            <span>
              Dieses Zertifikat wurde ausgestellt von{" "}
              <Link href="/" className="text-red-500 hover:text-red-400">
                Sodu Secure GmbH
              </Link>
            </span>
            <div className="flex items-center gap-4">
              <Link href="/pentest-konfigurator" className="hover:text-gray-400 transition-colors">
                Eigenen Pentest anfragen
              </Link>
              <Link href="/contact" className="hover:text-gray-400 transition-colors">
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
