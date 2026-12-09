import { alsCsv } from '@/lib/produktfeed';

/**
 * Derselbe Produktfeed als unkomprimiertes CSV mit Kopfzeile.
 *
 * Reserve fuer den Fall, dass die Gzip-Variante im Review Aerger macht:
 * OpenAI akzeptiert unkomprimierte .csv-, .tsv- und .txt-Dateien ausdruecklich.
 * Inhaltlich identisch zu /produktfeed.jsonl.gz, weil beide aus derselben
 * Funktion stammen.
 */

export const dynamic = 'force-dynamic';

export async function GET() {
  return new Response(alsCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
