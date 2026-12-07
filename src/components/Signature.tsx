import Image from "next/image";
import { FRAPPE_REVIEW } from "@/lib/data";

type Drink = {
  kicker: string;
  name: [string, string];
  text: string;
  photo: { src: string; alt: string; caption: string };
  tilt: string;
};

const DRINKS: Drink[] = [
  {
    kicker: `„${FRAPPE_REVIEW.text.split(", ").pop()}”, zice ${FRAPPE_REVIEW.author} pe Google`,
    name: ["Frappé", "cu caramel"],
    text: "Rece, cu caramel prelins pe pahar și stickerul BC pe el. Băutura pe care clienții o pomenesc pe nume.",
    photo: { src: "/photos/frappe.webp", alt: "Frappé cu caramel într-un pahar cu sticker BlackCoffee", caption: "frappé-ul, cu sticker" },
    tilt: "-rotate-3",
  },
  {
    kicker: "„Cafea excelenta la pret mic.”, zice Yuri pe Google",
    name: ["Espresso", "scurt"],
    text: "Dens, din boabe etiopiene, în ceașca albă cu Black Coffee scris pe margine. Baza pentru tot ce urmează.",
    photo: { src: "/photos/espresso.webp", alt: "Espresso în ceașcă albă cu Black Coffee pe margine", caption: "scurt și dens" },
    tilt: "rotate-2",
  },
  {
    kicker: "floarea se desenează pe loc",
    name: ["Cappuccino", "cu caramel"],
    text: "Lapte spumat, caramel trasat în petale, ceașca neagră mată. Arată prea bine ca să-l amesteci repede.",
    photo: { src: "/photos/caramel-flower.webp", alt: "Cappuccino cu desen de caramel în formă de floare", caption: "floarea de caramel" },
    tilt: "-rotate-2",
  },
];

export default function Signature() {
  return (
    <section id="se-bea" className="relative bg-cream px-4 py-24 text-ink sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className="cond text-[clamp(3.4rem,9vw,8rem)] md:col-span-8">
            Ce se bea
            <br />
            <span className="text-[#b07a1a]">pe aici</span>
          </h2>
          <p className="max-w-[24rem] text-[15px] leading-relaxed text-ink/75 md:col-span-4">
            Nu le-am ales din catalog. Unele le-au lăudat clienții în recenzii, celelalte apar în aproape fiecare poză
            făcută la noi.
          </p>
        </div>

        <div className="mt-20 space-y-24 lg:space-y-32">
          {DRINKS.map((d, i) => (
            <article key={d.name[0]} className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
              <figure className={`polaroid mx-auto w-full max-w-[420px] md:col-span-5 ${d.tilt} ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  <Image src={d.photo.src} alt={d.photo.alt} fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover" />
                </div>
                <figcaption className="hand mt-3 text-center text-xl text-ink/80">{d.photo.caption}</figcaption>
              </figure>
              <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                <p className="hand text-2xl leading-snug text-ember">{d.kicker}</p>
                <h3 className="cond mt-3 text-[clamp(3rem,7.4vw,6.6rem)]">
                  {d.name[0]}
                  <br />
                  <span className="text-[#b07a1a]">{d.name[1]}</span>
                </h3>
                <p className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-ink/75">{d.text}</p>
              </div>
            </article>
          ))}

          {/* the gold card, like a chalk special on the board */}
          <article className="relative overflow-hidden rounded-[6px] bg-ink px-6 py-10 text-cream sm:px-12 sm:py-14 md:mx-[6%]">
            <p className="hand text-2xl text-gold-soft">pentru cei care nu beau cafea, scris și pe tejgheaua noastră</p>
            <h3 className="cond mt-3 text-[clamp(3rem,7vw,6rem)]">
              #chocolate <span className="text-gold-soft">caldă</span>
            </h3>
            <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-cream/75">
              Ciocolată caldă, în aceeași ceașcă neagră. Îi iubim și pe cei care vin doar pentru ea.
            </p>
            <span aria-hidden className="cond pointer-events-none absolute -bottom-6 right-4 text-[9rem] leading-none text-cream/[0.05] sm:text-[14rem]">
              BC
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
