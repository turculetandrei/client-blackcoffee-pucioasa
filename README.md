# BlackCoffee Pucioasa: pitch demo

A demo website for **BlackCoffee Pucioasa** (Bulevardul Gării 3, Pucioasa), built to show the owners what their site could be. Content is in Romanian and is about the Pucioasa café only.

**Direction:** the same editorial language as the Ruffino and La Grasu demos (huge squeezed uppercase titles in two colours, handwritten notes, polaroids, bold colour blocks, a giant phone number, a floating "Sună acum" button), dressed in BlackCoffee's own identity: matte black, the charcoal wall, counter white and the gold of their sunburst mirror. The hero is their most repeated photo in 3D: the matte BC cup in front of the gold sunburst. On load the rays fan out and the cup rises; then the mirror tilts with the cursor. See `concept.md` and `research.md`.

Live: https://blackcoffee-pucioasa.vercel.app

## Run it

Requires Node 20+ (tested on Node 22).

```bash
npm install
npm run dev        # http://localhost:3000
# production
npm run build && npm start
```

Optional: regenerate the placeholder photos from the downloaded Restaurant Guru collages, or the grain tile:

```bash
node scripts/crop-photos.mjs <folder-with-the-downloaded-jpgs>
node scripts/make-grain.mjs
```

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber + drei.

Type: Bricolage Grotesque (condensed via the width axis, for titles and text), Caveat Brush (handwritten notes), Gloock (only the BC monogram).

| Section | Where |
|---|---|
| Hero: "In coffee we trust.", giant phone, open-now, Google rating, handwritten note | `src/components/Hero.tsx` |
| 3D: gold sunburst (instanced rays, metal + generated room reflections), matte BC cup with embossed decal, caramel latte art, steam; intro + cursor tilt | `src/components/three/HeroScene.tsx` |
| Capability gate: live 3D on capable desktops; phones / reduced motion get stills of the same scene (`public/hero/`, captured with `?still=1`) | `src/lib/useCapability.ts`, `HeroStage.tsx` |
| "Ce se bea pe aici": signature drinks as big polaroid blocks, with real review quotes where they exist | `src/components/Signature.tsx` |
| "Cum se face o cafea": static steps + polaroids | `src/components/Bar.tsx` |
| Menu on gold, with filter chips | `src/components/Menu.tsx` |
| Polaroid carousel, 17 photos: swipe, drag, arrows or keyboard | `src/components/Gallery.tsx` |
| Real Google reviews, verbatim | `src/components/Reviews.tsx` |
| "Treci pe la noi sau sună.": phone, hours with today, address, directions, map sketch, Google map on click | `src/components/Visit.tsx` |
| Floating "Sună acum" (appears after the hero) | `src/components/CallPill.tsx` |
| All content & facts | `src/lib/data.ts` |

### Performance and accessibility
- three.js is code-split and only loads on capable desktops. Phones, touch-only devices, <4 cores, <4 GB RAM, Save-Data, no WebGL2 or `prefers-reduced-motion` get a 48–72 KB still of the same scene.
- DPR capped at 1.5, rendering stops when the hero is off screen, no model/HDR downloads.
- No scroll-driven animation. Most sections are server components.
- Google Maps (~250 KB of script) loads only when someone clicks "Încarcă harta Google".
- Fonts are self-hosted by `next/font` with `latin-ext` for ș/ț/ă/â/î.
- Tested at 375, 768 and 1440 px: no horizontal scroll and no console errors.

## What is placeholder

On the site, placeholders are shown with a **dashed underline** or a dashed **"de confirmat"** tag, on purpose.

| Item | Status |
|---|---|
| **All prices** | `— lei`. None are published anywhere. |
| Full menu | Built from what's visible in their photos and reviews. **Patiserie** is a conversation starter, not a product. |
| "Cum se face o cafea" | Generic steps; the exact routine at their bar is to confirm. |
| Ethiopian beans | Region and roaster unknown. |
| Logo | A typeset "BC" stand-in. Needs official vector files. |
| Photos | Low-res public photos from Restaurant Guru, cropped. See `ASSETS.md`. |
| Reviews | **Real**, verbatim, attributed (Google Maps, retrieved 2026-10-13). Ask permission or link out before launch. |
| Hours / phone / address | Real (Google Maps). Confirm with the owners. |

## What we need from the owners

1. **Logo files**: BC monogram + wordmark as SVG/AI/PDF.
2. **Brand rights**: the cups and stickers in public photos mention other "BlackCoffee" names (see `research.md` §2). Worth confirming the Pucioasa café can use the name and logo on its own site.
3. **Menu with prices**, including sizes, milk alternatives, syrups and anything seasonal.
4. **The coffee**: which Ethiopian region or blend, and who roasts it.
5. **Photos**: originals of the interior, terrace, bar, cups and latte art (high-res, ideally 2000px+), plus the team if they're happy to appear.
6. **Pastry / food plans**: anything to show, or drinks-only?
7. **Social accounts** and **domain**, if any.
8. **Permission** to quote the Google reviews on the site.
