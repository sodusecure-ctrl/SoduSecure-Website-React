import type { Metadata } from "next";

const baseUrl = "https://sodusecure.com";

/**
 * Die Verifikationsseiten standen bis zum 03.12.2026 auf noindex und fehlten in
 * der Sitemap - Google kannte sie also gar nicht. Das war eine verschenkte
 * Position: Es ist die einzige Seite der Website, auf der ein Dritter die
 * Arbeit nachprüfen kann, und genau solche Nachweisseiten sind das, was
 * Suchmaschinen und KI-Systeme als Vertrauenssignal lesen.
 *
 * Wer ein Siegel auf einer Kundenseite sieht und die Echtheit prüfen will,
 * sucht typischerweise nach "Sodu Secure Zertifikat prüfen" oder gibt die
 * Kennung ein. Beides führte bisher ins Leere.
 */
export const metadata: Metadata = {
  title: { absolute: "Pentest-Zertifikat prüfen: Echtheit in Sekunden verifizieren" },
  description:
    "Siegel von Sodu Secure gesehen? Kennung eingeben und Bewertung, Prüfumfang, Befunde und Gültigkeit direkt beim Prüfer nachsehen. Kostenlos, ohne Anmeldung.",
  keywords: [
    "Pentest-Zertifikat prüfen",
    "Sodu Secure Zertifikat",
    "Pentest-Siegel verifizieren",
    "Penetrationstest Nachweis",
    "Sicherheitszertifikat Echtheit",
  ],
  alternates: { canonical: `${baseUrl}/verify` },
  openGraph: {
    type: "website",
    url: `${baseUrl}/verify`,
    siteName: "Sodu Secure",
    title: "Pentest-Zertifikat prüfen",
    description:
      "Kennung eingeben und Bewertung, Prüfumfang, Befunde und Gültigkeit direkt beim Prüfer nachsehen.",
  },
};

export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
