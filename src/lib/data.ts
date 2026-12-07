// Every fact here is sourced in research.md. Anything marked `placeholder: true`
// still has to be confirmed or supplied by the owners.

export const CAFE = {
  name: "BlackCoffee Pucioasa",
  street: "Bulevardul Gării 3",
  city: "135400 Pucioasa, Dâmbovița",
  phone: "+40 721 341 840",
  phoneLocal: "0721 341 840",
  phoneHref: "tel:+40721341840",
  whatsappHref: "https://wa.me/40721341840",
  facebook: "https://www.facebook.com/BlackCoffeePucioasa/",
  lat: 45.0757725,
  lng: 25.4338836,
  googleRating: "4,7",
  googleCount: 103,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=BlackCoffee+Pucioasa+Bulevardul+G%C4%83rii+3",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=45.0757725,25.4338836",
  mapEmbed:
    "https://www.google.com/maps?q=BlackCoffee+Pucioasa,+Bulevardul+G%C4%83rii+3,+Pucioasa&z=17&output=embed",
} as const;

/** Opening hours, by JS day index (0 = Sunday). [open, close] in minutes after midnight. */
export const HOURS: Record<number, [number, number]> = {
  0: [9 * 60, 23 * 60],
  1: [8 * 60, 22 * 60],
  2: [8 * 60, 22 * 60],
  3: [8 * 60, 22 * 60],
  4: [8 * 60, 22 * 60],
  5: [8 * 60, 22 * 60],
  6: [9 * 60, 23 * 60],
};

export const DAY_NAMES = ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"];

export type MenuItem = {
  name: string;
  note: string;
  size?: string;
  price?: string; // undefined → shown as placeholder
  placeholder?: boolean; // item itself still needs confirmation
};

export type MenuGroup = { title: string; items: MenuItem[] };

export const MENU: MenuGroup[] = [
  {
    title: "Espresso și ai lui",
    items: [
      { name: "Espresso", note: "Scurt, dens, din boabe etiopiene.", size: "30 ml" },
      { name: "Americano", note: "Espresso lungit cu apă fierbinte." },
      { name: "Espresso macchiato", note: "Espresso cu o pată de spumă de lapte." },
    ],
  },
  {
    title: "Cu lapte",
    items: [
      { name: "Cappuccino", note: "Espresso, lapte cald și spumă fină." },
      { name: "Latte", note: "Cu latte art făcut pe loc." },
      { name: "Latte cu caramel", note: "Cu o floare de caramel desenată deasupra." },
    ],
  },
  {
    title: "Reci",
    items: [
      { name: "Frappé cu caramel", note: "Recomandat de clienți, nu de noi." },
      { name: "Frappé cu ciocolată", note: "Cu frișcă și sos de ciocolată." },
    ],
  },
  {
    title: "Altceva",
    items: [
      { name: "Ciocolată caldă", note: "Pentru cei care nu beau cafea. Îi iubim și pe ei." },
      { name: "Patiserie", note: "De discutat cu proprietarii: ce ar merge lângă cafea?", placeholder: true },
    ],
  },
];

export type Review = {
  author: string;
  meta: string;
  text: string;
  truncated?: boolean;
  source: string;
};

// Verbatim from Google Maps (retrieved 2026-10-13). Do not edit the text.
export const REVIEWS: Review[] = [
  {
    author: "Yuri Chiva",
    meta: "Local Guide · acum 3 luni",
    text: "Cea mai buna cafenea din Pucioasa! Cafea excelenta la pret mic. Iar servirea e de nota 10. Atmosfera e f relaxanta!",
    source: "Google Maps",
  },
  {
    author: "Vaduva Ioan Pavel",
    meta: "acum 8 luni",
    text: "O descoperire absolut senzațională în Pucioasa! BlackCoffee oferă o experiență pe care rar o mai întâlnești în orașele mari, unde totul pare tras la indigo. Aici am găsit o cafea cu adevărat deosebită",
    truncated: true,
    source: "Google Maps",
  },
  {
    author: "Diaconescu Nicolae",
    meta: "Local Guide · acum un an",
    text: "Cea mai frumoasă cafenea, stil, eleganță, ambient, servire de nota 20. Cafeaua bună se bea aici. Recomand cu încredere tuturor.",
    source: "Google Maps",
  },
  {
    author: "Catalina I.",
    meta: "Local Guide · acum 2 ani",
    text: "Un coffee shop foarte drăguț, cu un ambient drăguț și personal amabil, în care sa petreci puțin timp, sa te relaxezi alături de o băutură bună.",
    source: "Google Maps",
  },
  {
    author: "Nitu Ioana",
    meta: "acum 2 ani",
    text: "Cafea foarte buna si personalul extrem de amabil. Recomand!",
    source: "Google Maps",
  },
];

/** The one review that names a drink. Shown on Restaurant Guru, sourced from Google, in English. */
export const FRAPPE_REVIEW = {
  author: "T G",
  text: "Very good coffee, friendly service, you should try the excellent Frapé with caramel taste.",
  source: "Google, via Restaurant Guru",
};

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

export const GALLERY: Photo[] = [
  { src: "/photos/storefront.webp", alt: "Intrarea cafenelei, cu baloane negre, albe și aurii", caption: "Ziua deschiderii. Negru, alb, auriu.", w: 430, h: 440 },
  { src: "/photos/bar.webp", alt: "Barul cu becuri Edison și meniul pe tablă neagră", caption: "Becurile de deasupra barului.", w: 430, h: 390 },
  { src: "/photos/bc-embossed.webp", alt: "Ceașcă neagră mată cu BC în relief, pe masă de sticlă", caption: "Ceașca neagră. BC în relief.", w: 241, h: 322 },
  { src: "/photos/terrace.webp", alt: "Terasa cu mese rotunde de sticlă, sub un castan", caption: "Terasa, sub castan.", w: 285, h: 325 },
  { src: "/photos/caramel-flower.webp", alt: "Latte cu desen de caramel în formă de floare", caption: "Floarea de caramel.", w: 309, h: 645 },
  { src: "/photos/interior-wide.webp", alt: "Interiorul cafenelei, cu barul și mesele", caption: "Înăuntru, cu tot cu frigiderul.", w: 470, h: 315 },
  { src: "/photos/sunburst-mug.webp", alt: "Mână ținând o cană neagră BC în fața unei oglinzi aurii în formă de soare", caption: "Soarele auriu de pe perete.", w: 356, h: 645 },
  { src: "/photos/barista.webp", alt: "Barista turnând lapte, cu șorț negru BlackCoffee", caption: "Mâinile care fac treaba.", w: 424, h: 645 },
  { src: "/photos/frappe.webp", alt: "Frappé cu caramel într-un pahar cu sticker BlackCoffee", caption: "Frappé-ul cu caramel.", w: 241, h: 318 },
  { src: "/photos/caramel-cap.webp", alt: "Cappuccino cu model de caramel, în ceașcă neagră", caption: "Cappuccino cu caramel.", w: 358, h: 645 },
  { src: "/photos/doors.webp", alt: "Ușile duble de lemn deschise spre bar", caption: "Ușile, larg deschise.", w: 430, h: 445 },
  { src: "/photos/heart-latte.webp", alt: "Latte cu inimă desenată în spumă", caption: "Latte art, făcut pe loc.", w: 237, h: 318 },
  { src: "/photos/takeaway-sunburst.webp", alt: "Pahar de cafea la pachet BC în fața oglinzii aurii", caption: "La pachet, tot cu BC.", w: 330, h: 645 },
  { src: "/photos/espresso.webp", alt: "Espresso într-o ceașcă albă cu Black Coffee pe margine", caption: "Espresso scurt.", w: 357, h: 645 },
  { src: "/photos/frappes.webp", alt: "Frappé-uri cu frișcă și sos de ciocolată", caption: "Frappé-uri pentru toată masa.", w: 275, h: 600 },
  { src: "/photos/machine.webp", alt: "Espressorul cu un pahar BC sub grup", caption: "Espressorul, la treabă.", w: 435, h: 445 },
  { src: "/photos/latte-dark.webp", alt: "Latte cu inimă, în ceașcă neagră, pe masă închisă", caption: "Seara, tot la noi.", w: 360, h: 645 },
];
