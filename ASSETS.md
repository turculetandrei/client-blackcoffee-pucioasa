# Assets: demo placeholders

All photos on the demo site are **public, user-uploaded photos** of BlackCoffee Pucioasa, taken from its Restaurant Guru listing (https://restaurantguru.com/BlackCoffee-Pucioasa-Pucioasa). They are used **only as placeholders for the pitch**. Before launch the owners must supply originals (or confirm the rights to these).

The source images are collages carrying Restaurant Guru's mascot watermark. `scripts/crop-photos.mjs` cuts clean single frames out of them into `public/photos/*.webp`. Resolution is low (~240–470 px wide), so the originals are needed.

| File in `public/photos/` | Cropped from | Shows | Used in site |
|---|---|---|---|
| `storefront.webp` | https://img02.restaurantguru.com/cf90-Restaurant-BlackCoffee-Pucioasa-view.jpg | Entrance with opening-day balloons | Gallery |
| `caramel-cap.webp` | same as above | Cappuccino with caramel pattern | — (spare) |
| `bar.webp` | https://img02.restaurantguru.com/c12e-Restaurant-BlackCoffee-Pucioasa-interior.jpg | Bar, Edison bulbs, chalkboard menu | Gallery |
| `terrace.webp` | https://img02.restaurantguru.com/c157-Restaurant-BlackCoffee-Pucioasa-photo.jpg | Terrace under the chestnut tree | Gallery |
| `interior-wide.webp` | same as above | Wide interior | Gallery |
| `doors.webp` | https://img02.restaurantguru.com/cd4b-Restaurant-BlackCoffee-Pucioasa-picture.jpg | Open doors, bar behind | — (spare) |
| `espresso.webp` | same as above | Espresso in white "Black Coffee" cup | — (spare) |
| `bc-cup-table.webp` | https://img02.restaurantguru.com/ccf8-Restaurant-BlackCoffee-Pucioasa-coffee.jpg | BC cup on glass table | — (spare) |
| `doodle-logo.webp` | https://img02.restaurantguru.com/c94a-Restaurant-BlackCoffee-Pucioasa-beverage.jpg | Brand doodle poster with logo | — (reference for logo/illustration style) |
| `frappe.webp` | https://img02.restaurantguru.com/ca6b-Restaurant-BlackCoffee-Pucioasa-meals.jpg | Caramel frappé with BC sticker | Gallery |
| `heart-latte.webp` | same as above | Heart latte art | — (spare) |
| `bc-embossed.webp` | same as above | Embossed matte BC cup | Gallery |
| `latte-dark.webp` | https://img02.restaurantguru.com/c6fe-Restaurant-BlackCoffee-Pucioasa-dishes.jpg | Latte, dark table | — (spare) |
| `sunburst-mug.webp` | same as above | BC mug in front of the gold sunburst mirror | Gallery |
| `frappes.webp` | https://img02.restaurantguru.com/c39f-Restaurant-BlackCoffee-Pucioasa-food.jpg | Chocolate frappés | — (spare) |
| `barista.webp` | same as above | Barista pouring, BC apron patch | Gallery |
| `takeaway-sunburst.webp` | https://img02.restaurantguru.com/cbb2-BlackCoffee-Pucioasa-beverage.jpg | Takeaway cup, sunburst mirror | — (spare) |
| `caramel-flower.webp` | same as above | Caramel "flower" latte | Gallery |
| `machine.webp` | https://img02.restaurantguru.com/c028-beverage-BlackCoffee-Pucioasa.jpg | Espresso machine with BC cup | — (spare) |
| `terrace-street.webp` | https://img02.restaurantguru.com/ca4b-Restaurant-BlackCoffee-Pucioasa-beverage-1.jpg | Cups on a street terrace | — (spare; **may be another BlackCoffee location**, the street doesn't match the Pucioasa storefront) |

**Excluded:** a photo of a tiled stove in an empty room (part of `c12e…interior.jpg`), which is clearly not this café. Photos showing people's faces were not cropped or used.

## Not photos

| Asset | Status |
|---|---|
| "BC" monogram in header/footer and on the 3D cup | **Placeholder**, set in Gloock with a drawn stroke. Needs the official vector logo. |
| 3D hero (sunburst mirror + cup) | Built in code (`src/components/three/HeroScene.tsx`) from their real matte-black embossed cup and gold sunburst mirror. No external model or HDR. |
| Line-art doodles | Drawn in code (`src/components/Doodles.tsx`) in the style of their poster; not a copy of it. |
| Fonts | Google Fonts via `next/font`: Gloock, Instrument Serif, Hanken Grotesk (all OFL). |
| Map | Google Maps embed (no API key). |

## Generated

| File | What |
|---|---|
| `public/hero/still-wide.webp`, `still-tall.webp` | Renders of the 3D hero scene (no photo content), captured from `/?still=1`. Shown on phones and with reduced motion. Re-capture if the scene changes. |
| `public/grain.png` | Film-grain tile, `scripts/make-grain.mjs`. |
