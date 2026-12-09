import { gzipSync } from 'node:zlib';
import { alsJsonl } from '@/lib/produktfeed';

/**
 * Produktfeed fuer ChatGPT Shopping, gzip-komprimiert.
 *
 * Das ist die URL, die im OpenAI-Dialog unter "Gehostete URL verwenden"
 * eingetragen gehoert:
 *   https://sodusecure.com/produktfeed.jsonl.gz
 *
 * OpenAI lehnt unkomprimiertes JSONL ab und verlangt .parquet, .jsonl.gz,
 * .csv.gz oder .tsv.gz. Parquet waere eine zusaetzliche Abhaengigkeit fuer
 * sechs Zeilen Daten - .jsonl.gz leistet dasselbe und behaelt das Format, in
 * dem target_countries ein echtes Array bleibt.
 *
 * WICHTIG: Die Gzip-Bytes sind hier der Inhalt der Datei, nicht eine
 * Transportkodierung. Deshalb Content-Type application/gzip und bewusst KEIN
 * Content-Encoding: gzip - sonst packt der Abrufer die Datei beim Empfang
 * automatisch aus und bekommt unter dem Namen .gz etwas Unkomprimiertes.
 *
 * Der Feed wird bei jedem Abruf neu erzeugt, die 14-Tage-Frist aus dem
 * OpenAI-Dialog kann also nicht ablaufen.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const gepackt = gzipSync(Buffer.from(alsJsonl(), 'utf-8'), { level: 9 });

  return new Response(new Uint8Array(gepackt), {
    headers: {
      'Content-Type': 'application/gzip',
      'Content-Disposition': 'attachment; filename="produktfeed.jsonl.gz"',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
