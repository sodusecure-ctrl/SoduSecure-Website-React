import { sql } from '@vercel/postgres';
import type { NextRequest } from 'next/server';
import { isDbConfigured } from '@/lib/leads-db';

/**
 * Schutz fuer die oeffentlichen Formular-Endpunkte.
 *
 * ANLASS: Am 11.12.2026 kamen ueber /api/get-started im Stundentakt Eintraege
 * mit Zufallsnamen wie "oHyUjXKzJoYUUJPiI" herein, dazu abgegriffene
 * Firmenadressen echter Leute und Gmail-Adressen mit verstreuten Punkten
 * ("p.hi.ll.i.p.sf.x...@gmail.com" - Gmail ignoriert Punkte, damit erzeugt man
 * beliebig viele scheinbar verschiedene Adressen fuer dasselbe Postfach).
 * Keiner dieser Eintraege hatte einen Referrer. Der Endpunkt hatte weder
 * Rate-Limit noch Honigtopf noch Herkunftspruefung.
 *
 * Der eigentliche Schaden war nicht die Datenbank, sondern die automatische
 * Bestaetigungsmail: Sie ging an jede eingetragene Adresse, also an Menschen
 * bei Rodenstock, Vincotech und Kleusberg, die nie etwas angefragt hatten. Das
 * ist unverlangte Werbung aus unserer Domain - mit Beschwerden, einer
 * ruinierten Absenderreputation und am Ende nicht mehr zugestellten
 * Angebotsmails als Folge.
 *
 * ZWEI STUFEN, BEWUSST GETRENNT:
 *
 * Harte Abweisung nur bei Dingen, die ein Mensch im Browser nicht ausloesen
 * kann: fehlende oder fremde Herkunft, gefuellter Honigtopf, zu viele
 * Anfragen von derselben Adresse. Dabei wird nichts gespeichert und keine Mail
 * verschickt.
 *
 * Weiche Markierung bei blossem Verdacht. Der Eintrag wird gespeichert und die
 * interne Benachrichtigung geht raus, nur die automatische Antwort an die
 * eingetragene Adresse unterbleibt. Grund: Eine harte Sperre auf Verdacht hat
 * uns schon einmal einen echten Auftrag ueber 4.000 Euro fast gekostet, damals
 * ueber den Freemail-Filter. Im Zweifel annehmen und markieren, nicht
 * abweisen.
 */

/** Hosts, von denen Formularanfragen kommen duerfen. */
const ERLAUBTE_HOSTS = [
  'sodusecure.com',
  'www.sodusecure.com',
  'localhost:3000',
  '127.0.0.1:3000',
];

/** Obergrenze je IP und Stunde ueber alle Formulare zusammen. */
const MAX_PRO_STUNDE = 5;

export type SchutzErgebnis =
  | { erlaubt: true; verdacht: false }
  | { erlaubt: true; verdacht: true; verdachtsgrund: string }
  | { erlaubt: false; grund: string };

/** Name des Honigtopf-Feldes. Muss im Formular genauso heissen. */
export const HONIGTOPF_FELD = 'website';

/**
 * Herkunft pruefen.
 *
 * Browser senden bei POST immer einen Origin-Header. Ein Skript, das direkt
 * auf den Endpunkt schiesst, in aller Regel nicht - genau das war hier der
 * Fall. Fehlt der Header, wird ersatzweise der Referer geprueft, damit
 * aeltere Browser und Datenschutz-Erweiterungen nicht aussperren.
 */
function herkunftOk(request: NextRequest): boolean {
  const pruefe = (wert: string | null): boolean | null => {
    if (!wert) return null;
    try {
      return ERLAUBTE_HOSTS.includes(new URL(wert).host);
    } catch {
      return false;
    }
  };

  const ausOrigin = pruefe(request.headers.get('origin'));
  if (ausOrigin !== null) return ausOrigin;

  const ausReferer = pruefe(request.headers.get('referer'));
  if (ausReferer !== null) return ausReferer;

  return false;
}

/** Absenderadresse fuer das Rate-Limit. */
function ipVon(request: NextRequest): string {
  const weiter = request.headers.get('x-forwarded-for');
  if (weiter) return weiter.split(',')[0].trim().slice(0, 64);
  return request.headers.get('x-real-ip')?.slice(0, 64) || 'unbekannt';
}

let tabelleBereit = false;

/**
 * Rate-Limit ueber die vorhandene Postgres-Instanz.
 *
 * Faellt bewusst offen aus: Ist keine Datenbank erreichbar, wird durchgelassen
 * statt blockiert. Ein Formular, das wegen eines Datenbankproblems keine
 * echten Anfragen mehr annimmt, kostet mehr als ein durchgerutschter Bot.
 */
async function rateLimitUeberschritten(ip: string): Promise<boolean> {
  if (!isDbConfigured() || ip === 'unbekannt') return false;

  try {
    if (!tabelleBereit) {
      await sql`
        CREATE TABLE IF NOT EXISTS form_abwehr (
          id         BIGSERIAL PRIMARY KEY,
          ip         TEXT NOT NULL,
          pfad       TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS form_abwehr_ip_zeit ON form_abwehr (ip, created_at DESC);`;
      tabelleBereit = true;
    }

    const { rows } = await sql`
      SELECT count(*)::int AS anzahl
      FROM form_abwehr
      WHERE ip = ${ip} AND created_at > now() - interval '1 hour';
    `;
    return (rows[0]?.anzahl ?? 0) >= MAX_PRO_STUNDE;
  } catch {
    return false;
  }
}

/** Anfrage fuer das Rate-Limit vermerken. Wirft nie. */
async function vermerke(ip: string, pfad: string): Promise<void> {
  if (!isDbConfigured() || ip === 'unbekannt' || !tabelleBereit) return;
  try {
    await sql`INSERT INTO form_abwehr (ip, pfad) VALUES (${ip}, ${pfad.slice(0, 120)});`;
    // Alte Zeilen wegraeumen, damit die Tabelle nicht unbegrenzt waechst.
    await sql`DELETE FROM form_abwehr WHERE created_at < now() - interval '2 days';`;
  } catch {
    /* Abwehr darf den Formularbetrieb nie stoeren. */
  }
}

/**
 * Anhaltspunkte fuer eine automatisierte Eingabe. Nur fuer die weiche
 * Markierung - diese Regeln duerfen niemanden aussperren.
 */
export function automatisierungsVerdacht(felder: {
  name?: string | null;
  company?: string | null;
  email?: string | null;
}): string | null {
  const name = (felder.name || '').trim();
  const email = (felder.email || '').trim().toLowerCase();

  // Zufallszeichenfolge im Namensfeld. Kennzeichen ist nicht der Zeichenvorrat,
  // sondern der staendige Wechsel zwischen Gross- und Kleinschreibung:
  // "oHyUjXKzJoYUUJPiI" wechselt fast bei jedem Zeichen, ein echter Name hoechstens
  // zweimal. Zusaetzlich mindestens zwoelf Zeichen und kein Leerzeichen, damit
  // kurze Namen und Vor-/Nachname-Kombinationen gar nicht erst geprueft werden.
  if (name.length >= 12 && !/\s/.test(name)) {
    let wechsel = 0;
    for (let i = 1; i < name.length; i++) {
      const a = name[i - 1];
      const b = name[i];
      if (/[a-zA-Z]/.test(a) && /[a-zA-Z]/.test(b)) {
        if ((a === a.toUpperCase()) !== (b === b.toUpperCase())) wechsel++;
      }
    }
    if (wechsel / name.length > 0.35) {
      return 'Namensfeld sieht nach Zufallszeichen aus';
    }
  }

  // Gmail-Punkttrick: Gmail ignoriert Punkte im lokalen Teil, drei oder mehr
  // davon dienen praktisch immer dazu, aus einem Postfach viele Adressen zu
  // machen.
  const [lokal, domain] = email.split('@');
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    if ((lokal.match(/\./g) || []).length >= 3) {
      return 'Gmail-Adresse mit auffaellig vielen Punkten';
    }
  }

  return null;
}

/**
 * Vollstaendige Pruefung. Vor jeder Speicherung und jedem Mailversand
 * aufrufen.
 */
export async function pruefeFormular(
  request: NextRequest,
  body: Record<string, unknown>,
): Promise<SchutzErgebnis> {
  if (!herkunftOk(request)) {
    return { erlaubt: false, grund: 'Herkunft' };
  }

  const honig = body[HONIGTOPF_FELD];
  if (typeof honig === 'string' && honig.trim() !== '') {
    return { erlaubt: false, grund: 'Honigtopf' };
  }

  const ip = ipVon(request);
  const pfad = new URL(request.url).pathname;

  if (await rateLimitUeberschritten(ip)) {
    return { erlaubt: false, grund: 'Rate-Limit' };
  }
  await vermerke(ip, pfad);

  const verdacht = automatisierungsVerdacht({
    name: typeof body.name === 'string' ? body.name : null,
    company: typeof body.company === 'string' ? body.company : null,
    email: typeof body.email === 'string' ? body.email : null,
  });

  if (verdacht) return { erlaubt: true, verdacht: true, verdachtsgrund: verdacht };
  return { erlaubt: true, verdacht: false };
}
