"use client";

import { useState } from "react";
import { MENU } from "@/lib/data";

const ALL = "Toate";

export default function Menu() {
  const [filter, setFilter] = useState(ALL);
  const groups = filter === ALL ? MENU : MENU.filter((g) => g.title === filter);

  return (
    <section id="meniu" className="cv-auto relative bg-gold px-4 py-24 text-ink sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className="cond text-[clamp(4rem,12vw,11rem)] md:col-span-7">Meniul</h2>
          <div className="md:col-span-5">
            <p className="text-[15px] leading-relaxed text-ink/80">
              Ce găsești la bar. Dacă nu știi ce vrei, întreabă: îți facem ceva pe gustul tău.
            </p>
            <p className="mt-2 text-xs text-ink/70">
              Prețuri: <span className="tag-ph">de primit de la proprietari</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-b-2 border-ink pb-6" role="group" aria-label="Filtrează meniul">
          {[ALL, ...MENU.map((g) => g.title)].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              aria-pressed={filter === t}
              className={`rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold transition-colors ${
                filter === t ? "bg-ink text-gold" : "hover:bg-ink/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="hand text-3xl">{group.title}</h3>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item.name} className="border-b border-ink/20 py-4">
                    <div className="flex items-baseline gap-3">
                      <p className="cond text-[1.9rem] leading-none">
                        {item.placeholder ? (
                          <span className="ph" title="De confirmat cu proprietarii">
                            {item.name}
                          </span>
                        ) : (
                          item.name
                        )}
                      </p>
                      {item.size && <span className="text-xs font-bold text-ink/60">{item.size}</span>}
                      <span aria-hidden className="mb-1 flex-1 border-b-2 border-dotted border-ink/30" />
                      <p className="cond text-[1.6rem] leading-none">
                        {item.price ?? (
                          <span className="ph text-ink/70" title="Preț de primit de la proprietari">
                            — lei
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm text-ink/70">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
