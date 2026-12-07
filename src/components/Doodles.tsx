/**
 * White line doodles on black, in the style of their own poster
 * (beans, cups, a moka pot, a coffee branch, a dashed little path).
 */
export default function Doodles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 700" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {/* bean */}
      <g transform="translate(90 80) rotate(-25)">
        <ellipse rx="34" ry="24" />
        <path d="M-28 2 C-12 -10 10 12 28 -2" />
      </g>
      <g transform="translate(470 120) rotate(35)">
        <ellipse rx="26" ry="18" />
        <path d="M-21 2 C-9 -8 8 9 21 -2" />
      </g>
      <g transform="translate(400 600) rotate(10)">
        <ellipse rx="30" ry="21" />
        <path d="M-25 2 C-11 -9 9 10 25 -2" />
      </g>
      {/* cup with steam */}
      <g transform="translate(250 230)">
        <path d="M-60 0 L60 0 C58 58 40 84 0 86 C-40 84 -58 58 -60 0 Z" />
        <path d="M60 18 C96 16 96 60 52 58" />
        <path d="M-82 96 C-40 108 40 108 82 96" />
        <path d="M-20 -22 C-30 -42 -8 -52 -18 -74" />
        <path d="M14 -20 C4 -40 26 -50 16 -72" />
      </g>
      {/* moka pot */}
      <g transform="translate(130 430)">
        <path d="M-40 70 L-30 10 L30 10 L40 70 Z" />
        <path d="M-30 10 L-40 -50 L40 -50 L30 10" />
        <path d="M-44 -50 L44 -50 L36 -62 L-36 -62 Z" />
        <path d="M0 -62 L0 -76 M-8 -76 L8 -76" />
        <path d="M40 -30 C70 -30 72 30 38 40" />
        <path d="M-40 -48 L-62 -60" />
      </g>
      {/* coffee branch with cherries */}
      <g transform="translate(470 360) rotate(-20)">
        <path d="M0 120 C10 60 -6 0 10 -110" />
        <path d="M3 60 C40 46 56 20 60 -6 C30 0 10 24 3 60 Z" />
        <path d="M6 0 C-30 -14 -44 -40 -46 -66 C-18 -58 0 -34 6 0 Z" />
        <circle cx="-12" cy="34" r="9" />
        <circle cx="-26" cy="44" r="9" />
        <circle cx="22" cy="-40" r="8" />
      </g>
      {/* little dashed path, like on their poster */}
      <path d="M300 520 C340 470 300 430 350 400 S420 420 430 380" strokeDasharray="6 10" />
      <path d="M424 372 L432 380 L422 388" />
    </svg>
  );
}
