import Link from 'next/link';
import { Star, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { VERTRAUENS_PROFILE } from '@/data/vertrauensProfile';

/**
 * Siegelzeile mit nachpruefbaren Nachweisen.
 *
 * BEWUSST KEIN AggregateRating-Markup. Googles Richtlinien fuer
 * Review-Snippets schliessen "self-serving reviews" aus - Bewertungen ueber
 * die Entitaet, die die Seite selbst betreibt, sind nicht fuer Rich Results
 * zugelassen. Das gilt auch dann, wenn die Bewertungen von fremden
 * Plattformen stammen: Entscheidend ist, wer die Seite betreibt, auf der das
 * Markup steht. Ein AggregateRating waere hier also nicht nur wirkungslos,
 * sondern ein Verstoss - mit dem Risiko einer Manual Action fuer Spam-Markup,
 * die die gesamte Domain trifft. Dieselbe Begruendung steht in
 * src/app/referenzen/page.tsx.
 *
 * Jede Karte verlinkt auf die Quelle. Ein Siegel, das man nicht anklicken
 * kann, ist eine Behauptung und kein Nachweis - und genau daran erkennt ein
 * aufmerksamer Einkaeufer den Unterschied.
 *
 * Die Zertifikatskarte ist absichtlich anders gestaltet und anders
 * beschriftet: Sie ist unser eigener Nachweis, keine Fremdbewertung. Die
 * beiden Arten von Vertrauen duerfen optisch nicht verschwimmen.
 */
export default function VertrauensSiegel({
  className = '',
  isDe = true,
}: {
  className?: string;
  isDe?: boolean;
}) {
  return (
    <div className={`mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
        {isDe ? 'Unabhängig nachprüfbar' : 'Independently verifiable'}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VERTRAUENS_PROFILE.map((p) => (
          <Link
            key={p.plattform}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <Star size={18} className="text-amber-400" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold text-white">{p.note}</span>
                <span className="text-xs text-white/40">
                  {isDe ? 'von' : 'out of'} {p.skala}
                </span>
              </div>
              <div className="mt-0.5 truncate text-xs text-white/60">
                {p.plattform} ·{' '}
                {p.bewertungen === 1
                  ? isDe
                    ? '1 Bewertung'
                    : '1 review'
                  : `${p.bewertungen} ${isDe ? 'Bewertungen' : 'reviews'}`}
              </div>
            </div>
            <ArrowUpRight
              size={15}
              className="shrink-0 text-white/25 transition-colors group-hover:text-white/60"
            />
          </Link>
        ))}

        {/* Eigener Nachweis, keine Fremdbewertung - deshalb rot abgesetzt. */}
        <Link
          href="/verify"
          className="group flex items-center gap-4 rounded-2xl border border-red-500/25 bg-red-500/[0.06] p-4 transition-colors hover:border-red-500/50"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10">
            <ShieldCheck size={18} className="text-red-400" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-white">
              {isDe ? 'Zertifikate prüfen' : 'Verify certificates'}
            </div>
            <div className="mt-0.5 truncate text-xs text-white/60">
              {isDe ? 'Jeden Prüfbericht einzeln nachsehen' : 'Check every report individually'}
            </div>
          </div>
          <ArrowUpRight
            size={15}
            className="shrink-0 text-red-500/40 transition-colors group-hover:text-red-400"
          />
        </Link>
      </div>

      <p className="mt-4 text-center text-xs leading-relaxed text-white/35">
        {isDe
          ? 'Noten und Anzahl stammen direkt von den verlinkten Plattformen. Wir zeigen die Anzahl immer mit an – eine Note ohne Grundgesamtheit kann niemand nachprüfen.'
          : 'Scores and counts come straight from the linked platforms. We always show the count – a score without a sample size cannot be verified by anyone.'}
      </p>
    </div>
  );
}
