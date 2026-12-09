/**
 * Bewertungsprofile auf fremden Plattformen.
 *
 * REGELN FUER DIESE DATEI:
 * 1. Nur Profile, die tatsaechlich existieren und tatsaechlich Bewertungen
 *    haben. Keine Plattform "vorbereiten", auf der noch nichts steht.
 * 2. Note und Anzahl werden am Profil selbst nachgesehen, nicht geschaetzt.
 *    Das Datum der Pruefung gehoert als `geprueftAm` dazu.
 * 3. Die Anzahl wird immer mitangezeigt. Eine Note ohne Grundgesamtheit ist
 *    nicht nachpruefbar und wirkt deshalb schwaecher, nicht staerker - und bei
 *    einer einzigen Bewertung waere das Verschweigen schlicht irrefuehrend.
 * 4. Jeder Eintrag verlinkt auf das Profil. Ein Siegel, das man nicht anklicken
 *    kann, ist eine Behauptung und kein Nachweis.
 *
 * Stand der Recherche vom 03.12.2026, direkt an den Profilen geprueft:
 *
 *   OMR Reviews   5,0 von 5 bei 1 Bewertung    -> angezeigt
 *   Sortlist      4,75 von 5 bei 1 Bewertung   -> angezeigt
 *   ProvenExpert  Profil seit 19.10.2026, aber 0 Bewertungen -> nicht angezeigt
 *   Trustpilot    kein Profil vorhanden (404)
 *   Clutch, G2, Capterra, Trusted Shops  kein Profil gefunden
 *
 * Das Google-Unternehmensprofil existiert, seine Zahlen lassen sich aber von
 * aussen nicht zuverlaessig auslesen. Der Eintrag steht deshalb unten
 * auskommentiert: Zahlen aus dem eigenen Dashboard ablesen, eintragen,
 * Kommentarzeichen entfernen.
 */

export interface VertrauensProfil {
  /** Name der Plattform, so wie sie bekannt ist. */
  plattform: string;
  /** Note als Zeichenkette, damit das deutsche Dezimalkomma erhalten bleibt. */
  note: string;
  /** Bestnote der Skala. */
  skala: string;
  /** Anzahl der Bewertungen, auf denen die Note beruht. */
  bewertungen: number;
  /** Direktlink auf das Profil. */
  url: string;
  /** Datum, an dem Note und Anzahl am Profil nachgesehen wurden. */
  geprueftAm: string;
}

const ALLE_PROFILE: VertrauensProfil[] = [
  {
    plattform: 'OMR Reviews',
    note: '5,0',
    skala: '5',
    bewertungen: 1,
    url: 'https://omr.com/de/reviews/product/sodu-secure',
    geprueftAm: '2026-12-03',
  },
  {
    plattform: 'Sortlist',
    note: '4,75',
    skala: '5',
    bewertungen: 1,
    url: 'https://www.sortlist.com/agency/sodu-seucre',
    geprueftAm: '2026-12-03',
  },

  // Google-Unternehmensprofil. Zahlen im eigenen Dashboard ablesen und hier
  // eintragen, dann die Kommentarzeichen entfernen. Die Profil-URL ist die
  // "Rezensionen schreiben"- bzw. Maps-Adresse des eigenen Eintrags.
  // {
  //   plattform: 'Google',
  //   note: '5,0',
  //   skala: '5',
  //   bewertungen: 5,
  //   url: 'https://g.page/r/<KENNUNG>',
  //   geprueftAm: '2026-12-__',
  // },

  // ProvenExpert bleibt bis zur ersten Bewertung draussen. Das Profil ist seit
  // dem 19.10.2026 aktiv, enthaelt aber nichts. Ein Siegel mit null Bewertungen
  // schadet mehr als es nuetzt: Wer darauf klickt, findet eine leere Seite.
  // {
  //   plattform: 'ProvenExpert',
  //   note: '',
  //   skala: '5',
  //   bewertungen: 0,
  //   url: 'https://www.provenexpert.com/sodu-secure/',
  //   geprueftAm: '2026-12-03',
  // },
];

/**
 * Nur Profile mit mindestens einer Bewertung. Die Pruefung steht hier und
 * nicht in der Komponente, damit ein leeres Profil auch dann nicht angezeigt
 * wird, wenn jemand den Eintrag spaeter versehentlich aktiviert.
 */
export const VERTRAUENS_PROFILE: VertrauensProfil[] = ALLE_PROFILE.filter(
  (p) => p.bewertungen >= 1 && p.note !== ''
);
