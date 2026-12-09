import { alsJsonl } from '@/lib/produktfeed';

/**
 * Unkomprimiertes JSONL - nur zum Nachsehen mit blossem Auge.
 *
 * OpenAI akzeptiert dieses Format NICHT, dort gehoert
 * https://sodusecure.com/produktfeed.jsonl.gz eingetragen. Die Route bleibt,
 * weil sich ein Feed so ohne Entpacken pruefen laesst.
 */

export const dynamic = 'force-dynamic';

export async function GET() {
  return new Response(alsJsonl(), {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
