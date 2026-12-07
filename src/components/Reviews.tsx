import { CAFE, REVIEWS } from "@/lib/data";

/** Real Google reviews, verbatim (spelling included). Sourced in research.md §5. */
export default function Reviews() {
  const [lead, ...rest] = REVIEWS;
  return (
    <section id="pareri" className="cv-auto relative bg-cream px-4 py-24 text-ink sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b-2 border-ink pb-8">
          <h2 className="cond text-[clamp(3.4rem,9vw,8rem)]">
            Ce zic <span className="text-ember">oamenii</span>
          </h2>
          <a href={CAFE.mapsUrl} target="_blank" rel="noopener" className="group text-right">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Google</span>
            <span className="cond block text-6xl">{CAFE.googleRating}</span>
            <span className="block text-xs text-ink/60 group-hover:text-ink">{CAFE.googleCount} de păreri →</span>
          </a>
        </div>

        <figure className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <blockquote className="cond text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.95] lg:col-span-9">„{lead.text}”</blockquote>
          <div className="lg:col-span-3 lg:self-end">
            <figcaption className="text-sm text-ink/65">
              {lead.author} · {lead.meta} · {lead.source}
            </figcaption>
            <p className="hand mt-4 -rotate-3 text-2xl leading-tight text-ember">N-am plătit-o. Promitem.</p>
          </div>
        </figure>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-ink/15 pt-12 md:grid-cols-2 lg:grid-cols-4">
          {rest.map((r) => (
            <figure key={r.author}>
              <blockquote className="text-[17px] font-semibold leading-snug">
                „{r.text}
                {r.truncated ? "…" : ""}”
              </blockquote>
              <figcaption className="mt-3 text-xs text-ink/60">
                {r.author} · {r.meta}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="hand mt-12 text-xl text-ink/60">Citate exact cum au fost scrise pe Google, fără diacritice unde n-au avut.</p>
      </div>
    </section>
  );
}
