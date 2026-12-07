import Image from "next/image";
import Doodles from "./Doodles";

const STEPS = [
  { n: "01", t: "Boabele", d: "Din Etiopia. De acolo pornește tot gustul." },
  { n: "02", t: "Râșnița", d: "Măcinăm pentru ce comanzi tu, nu pentru toată ziua." },
  { n: "03", t: "Espressorul", d: "Un shot scurt și dens. Baza pentru aproape tot din meniu." },
  { n: "04", t: "Laptele", d: "Spumat fin, ca să se poată desena floarea sau inima deasupra." },
  { n: "05", t: "Ceașca neagră", d: "Mată, cu BC în relief. O recunoști din orice poză." },
];

/** "Cum se face o cafea": static, read at your own pace. */
export default function Bar() {
  return (
    <section id="la-bar" className="cv-auto relative overflow-hidden bg-night px-4 py-24 sm:px-8 lg:px-14 lg:py-32">
      <Doodles className="pointer-events-none absolute -left-[8%] bottom-0 hidden w-[38%] max-w-[520px] text-cream/[0.06] lg:block" />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="hand text-2xl text-gold-soft">de la boabe la ceașcă</p>
          <h2 className="cond mt-2 text-[clamp(3.4rem,8vw,7.4rem)]">
            Cum se face
            <br />
            <span className="text-gold-soft">o cafea</span>
          </h2>
          <ol className="mt-12">
            {STEPS.map((s) => (
              <li key={s.n} className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-t border-cream/12 py-4">
                <span className="text-sm font-bold tabular-nums text-cream/50">{s.n}</span>
                <div>
                  <h3 className="text-xl font-extrabold">{s.t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-cream/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-cream/55">
            <span className="tag-ph">de confirmat</span> pașii exacți la bar, cu proprietarii.
          </p>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[520px] lg:col-span-5 lg:col-start-8">
          <figure className="polaroid absolute left-0 top-0 w-[68%] -rotate-[5deg]">
            <div className="relative aspect-[4/5] overflow-hidden bg-coal">
              <Image src="/photos/barista.webp" alt="Barista turnând lapte, cu șorțul negru BlackCoffee" fill sizes="340px" className="object-cover" />
            </div>
            <figcaption className="hand mt-3 text-center text-xl text-ink/80">la treabă, cu șorțul BC</figcaption>
          </figure>
          <figure className="polaroid absolute bottom-0 right-0 w-[56%] rotate-[4deg]">
            <div className="relative aspect-square overflow-hidden bg-coal">
              <Image src="/photos/machine.webp" alt="Espressorul cu un pahar BC sub grup" fill sizes="280px" className="object-cover" />
            </div>
            <figcaption className="hand mt-3 text-center text-xl text-ink/80">espressorul</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
