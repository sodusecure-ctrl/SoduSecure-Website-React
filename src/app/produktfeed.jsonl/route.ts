import { AUDIT_PLAN_INFO, SETUP_FEE_CENTS, type AuditPlan } from '@/lib/stripe';

/**
 * Produktfeed fuer ChatGPT Shopping (OpenAI Merchant Feed).
 *
 * Einbindung im OpenAI-Dialog ueber "Gehostete URL verwenden":
 *   https://sodusecure.com/produktfeed.jsonl
 *
 * Format JSONL, UTF-8, eine Zeile je kaufbarer Variante. JSONL statt CSV,
 * weil target_countries ein Array ist - in CSV muesste man es behelfsmaessig
 * kodieren und darauf hoffen, dass der Importeur dieselbe Konvention annimmt.
 *
 * WARUM NUR /AuditAI IM FEED STEHT
 *
 * Ein Shopping-Feed verlangt je Zeile einen Preis, den der Kaeufer so auch
 * bezahlt. Das trifft bei uns genau auf ein Produkt zu: Sodu /AuditAI hat
 * feste Tarife und eine echte Kasse ueber Stripe.
 *
 * Penetrationstests sind individuell kalkuliert. Die Zahlen auf der Website
 * sind Ab-Preise und streuen je nach Leistung von 800 bis 10.000 Euro. Wer in
 * ChatGPT "1.499 Euro" liest, hier klickt und dann 8.000 Euro angeboten
 * bekommt, erlebt genau die Preisabweichung, wegen der Haendler aus solchen
 * Programmen wieder herausfliegen. Ein Pentest-Eintrag kommt erst in den Feed,
 * wenn es dafuer ein Paket mit einem Festpreis gibt.
 *
 * Der Schwachstellenscan fehlt aus einem zweiten Grund: Auf /schwachstellenscan
 * steht "Einzelscan ab 490 Euro", an 121 anderen Stellen steht "ab 1.499 Euro".
 * Solange dieser Widerspruch nicht aufgeloest ist, waere jede der beiden Zahlen
 * im Feed eine Behauptung.
 *
 * PREISE KOMMEN AUS DER STRIPE-KONFIGURATION, nicht aus einer zweiten Liste.
 * Ein Feed mit einer eigenen Preistabelle laeuft frueher oder spaeter gegen die
 * Kasse auseinander, und das faellt erst auf, wenn ein Kunde sich beschwert.
 *
 * Die Preise sind Nettopreise zuzueglich 19 Prozent Umsatzsteuer, so wie sie
 * auch auf der Produktseite stehen. Das steht in jeder Beschreibung, ebenso die
 * einmalige Einrichtungsgebuehr - ein Abopreis ohne den Hinweis auf eine
 * zusaetzliche Einmalzahlung waere unvollstaendig.
 *
 * Der Feed wird bei jedem Abruf neu erzeugt. Die 14-Tage-Frist aus dem
 * OpenAI-Dialog kann damit nicht ablaufen.
 */

export const dynamic = 'force-dynamic';

const BASIS = 'https://sodusecure.com';
const PRODUKT_URL = `${BASIS}/sodu-audit-ai`;
const BILD_URL = `${BASIS}/images/og-image.jpg`;

/** Cent in das vom Feed geforderte Format "Betrag WAEHRUNG". */
function preis(cents: number): string {
  return `${(cents / 100).toFixed(2)} EUR`;
}

/** Deutsche Schreibweise fuer die Fliesstexte in der Beschreibung. */
function euro(cents: number): string {
  return (cents / 100).toLocaleString('de-DE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

type Zeile = {
  item_id: string;
  title: string;
  description: string;
  url: string;
  brand: string;
  seller_name: string;
  image_url: string;
  availability: 'in_stock';
  price: string;
  target_countries: string[];
  store_country: string;
  condition: 'new';
  product_category: string;
};

function zeilen(): Zeile[] {
  const plaene: AuditPlan[] = ['starter', 'studio', 'pro'];
  const ergebnis: Zeile[] = [];

  for (const plan of plaene) {
    const info = AUDIT_PLAN_INFO[plan];

    for (const takt of ['monatlich', 'jaehrlich'] as const) {
      const preisdaten = takt === 'monatlich' ? info.monthly : info.yearly;
      const zeitraum = takt === 'monatlich' ? 'pro Monat' : 'pro Jahr';

      ergebnis.push({
        // Stabile Kennung aus Plan und Abrechnungstakt. Wird nie neu vergeben:
        // OpenAI verlangt, dass eine item_id dauerhaft dasselbe Produkt meint.
        item_id: `sodu-auditai-${plan}-${takt}`,
        title: `Sodu /AuditAI ${info.label} – KI-gestütztes Code-Audit im Abo, ${zeitraum}`,
        description:
          `Wiederkehrendes Code-Audit für Produktiv-Repositories von Sodu Secure aus Berlin. ` +
          `${info.cadence}. Jeder Lauf prüft den Code auf Sicherheitslücken und liefert einen ` +
          `Bericht auf Deutsch und Englisch mit fertigen Fix-Vorschlägen, die sich direkt ` +
          `übernehmen lassen. Anbindung an GitHub, GitLab und selbst gehostete Instanzen. ` +
          `Jederzeit kündbar. Preis ${euro(preisdaten.amountCents)} € ${zeitraum} zuzüglich ` +
          `19 % Umsatzsteuer. Einmalig kommen ${euro(SETUP_FEE_CENTS)} € für die Einrichtung ` +
          `hinzu: Repository-Anbindung, Baseline-Audit und Integration in Slack oder Teams.`,
        url: PRODUKT_URL,
        brand: 'Sodu Secure',
        seller_name: 'Sodu Secure GmbH',
        image_url: BILD_URL,
        availability: 'in_stock',
        price: preis(preisdaten.amountCents),
        target_countries: ['DE', 'AT', 'CH'],
        store_country: 'DE',
        condition: 'new',
        product_category: 'Software > Security Software',
      });
    }
  }

  return ergebnis;
}

export async function GET() {
  const koerper = zeilen()
    .map((z) => JSON.stringify(z))
    .join('\n');

  return new Response(koerper + '\n', {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      // Eine Stunde Zwischenspeicher reicht: Tarife aendern sich selten, aber
      // eine Preisaenderung soll nicht tagelang im Cache haengen bleiben.
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
