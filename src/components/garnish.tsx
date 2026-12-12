import type { Garnish } from "@/data/menu";

/* Top-down flat-lay props drawn in SVG, one per menu category. Every symbol
   lives in a 40 × 40 box centred on 0,0 so they can share placements. */

/** Relative size of each prop so they read naturally next to each other. */
export const GARNISH_SCALE: Record<Garnish, number> = {
  bean: 1,
  ice: 1.05,
  strawberry: 1.12,
  lemon: 1.2,
  anise: 1.15,
  blueberry: 0.85,
  sugar: 0.92,
  leaf: 1.15,
  chocolate: 1,
  tomato: 0.95,
};

export function GarnishDefs() {
  const petals = Array.from({ length: 8 }, (_, k) => k * 45);
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="g-bean" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#9a6040" />
          <stop offset=".55" stopColor="#5e3421" />
          <stop offset="1" stopColor="#371c11" />
        </radialGradient>
        <linearGradient id="g-ice" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4fbfe" stopOpacity=".95" />
          <stop offset="1" stopColor="#a9d0e2" stopOpacity=".85" />
        </linearGradient>
        <radialGradient id="g-straw" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ff7a74" />
          <stop offset=".6" stopColor="#e0303a" />
          <stop offset="1" stopColor="#a8141f" />
        </radialGradient>
        <radialGradient id="g-lemon" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#fff1a6" />
          <stop offset="1" stopColor="#f6c51c" />
        </radialGradient>
        <linearGradient id="g-anise" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a35a2e" />
          <stop offset="1" stopColor="#5a2913" />
        </linearGradient>
        <radialGradient id="g-blue" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#8592cf" />
          <stop offset=".55" stopColor="#3e4583" />
          <stop offset="1" stopColor="#22264f" />
        </radialGradient>
        <linearGradient id="g-sugar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ece6dc" />
        </linearGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9bc873" />
          <stop offset="1" stopColor="#4c8635" />
        </linearGradient>
        <linearGradient id="g-choc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#80462a" />
          <stop offset="1" stopColor="#4b2515" />
        </linearGradient>
        <radialGradient id="g-tom" cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor="#ff8a6a" />
          <stop offset=".55" stopColor="#df3a22" />
          <stop offset="1" stopColor="#a51f10" />
        </radialGradient>

        {/* coffee bean */}
        <symbol id="gx-bean" viewBox="-20 -20 40 40" overflow="visible">
          <ellipse rx="12" ry="16" fill="url(#g-bean)" />
          <path d="M1 -14 C -6 -5, 6 5, -1 14" stroke="#24110a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="-4.5" cy="-7" rx="2.8" ry="4.6" fill="#fff" opacity=".12" />
        </symbol>

        {/* ice cube */}
        <symbol id="gx-ice" viewBox="-20 -20 40 40" overflow="visible">
          <rect x="-14" y="-14" width="28" height="28" rx="7" fill="url(#g-ice)" stroke="#ffffff" strokeOpacity=".9" strokeWidth="1.2" />
          <rect x="-8.5" y="-8.5" width="17" height="17" rx="4" fill="#ffffff" opacity=".35" />
          <path d="M-10 -5 Q -9.5 -9.5 -5 -10" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="6" cy="6" r="1.4" fill="#fff" opacity=".8" />
        </symbol>

        {/* strawberry */}
        <symbol id="gx-strawberry" viewBox="-20 -20 40 40" overflow="visible">
          <path d="M0 16 C -10 10 -14 1 -12 -5 C -10 -11 -4 -11.5 0 -9.5 C 4 -11.5 10 -11 12 -5 C 14 1 10 10 0 16 Z" fill="url(#g-straw)" />
          {[[-6, -3], [0, -4], [6, -3], [-7, 3], [-1, 2], [5, 3], [-3, 8], [3, 8.5]].map(([x, y], k) => (
            <ellipse key={k} cx={x} cy={y} rx=".9" ry="1.4" fill="#ffd96b" />
          ))}
          <path d="M0 -9 L -7.5 -14 L -2.5 -10.5 L -4.5 -17.5 L 0 -11.5 L 4.5 -17.5 L 2.5 -10.5 L 7.5 -14 Z" fill="#3f8a3a" stroke="#2e6b2a" strokeWidth=".6" strokeLinejoin="round" />
        </symbol>

        {/* lemon slice */}
        <symbol id="gx-lemon" viewBox="-20 -20 40 40" overflow="visible">
          <circle r="16" fill="#f2cf2c" />
          <circle r="14.2" fill="#fff6c8" />
          <circle r="12.6" fill="url(#g-lemon)" />
          {petals.map((a) => (
            <line key={a} x1="0" y1="0" x2="0" y2="-12.6" stroke="#fff6c8" strokeWidth="1.5" transform={`rotate(${a + 22.5})`} />
          ))}
          <circle r="1.8" fill="#fff6c8" />
        </symbol>

        {/* star anise */}
        <symbol id="gx-anise" viewBox="-20 -20 40 40" overflow="visible">
          {petals.map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 -2 C 4 -6 4 -14 0 -17 C -4 -14 -4 -6 0 -2 Z" fill="url(#g-anise)" stroke="#4a210d" strokeWidth=".6" />
              <ellipse cx="0" cy="-10" rx="1.6" ry="2.6" fill="#d9a35a" />
            </g>
          ))}
          <circle r="2.8" fill="#4a210d" />
        </symbol>

        {/* blueberry */}
        <symbol id="gx-blueberry" viewBox="-20 -20 40 40" overflow="visible">
          <circle r="13" fill="url(#g-blue)" />
          <circle r="13" fill="#c9d0f0" opacity=".12" />
          <path d="M0 -4.2 L 1.3 -1.6 L 4 -1.3 L 2 .6 L 2.5 3.3 L 0 2 L -2.5 3.3 L -2 .6 L -4 -1.3 L -1.3 -1.6 Z" fill="#1d2044" />
          <ellipse cx="-5" cy="-6" rx="3" ry="2" fill="#fff" opacity=".22" transform="rotate(-30 -5 -6)" />
        </symbol>

        {/* sugar cube */}
        <symbol id="gx-sugar" viewBox="-20 -20 40 40" overflow="visible">
          <rect x="-12" y="-12" width="24" height="24" rx="3" fill="url(#g-sugar)" stroke="#ddd5c8" strokeWidth=".8" />
          <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#f6f2ec" />
          {[[-5, -4], [3, -6], [5, 4], [-3, 5], [0, 0], [-7, 7], [7, -1]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r=".7" fill="#ffffff" />
          ))}
        </symbol>

        {/* tea / matcha leaf */}
        <symbol id="gx-leaf" viewBox="-20 -20 40 40" overflow="visible">
          <path d="M0 -17 C 11 -9 11 9 0 17 C -11 9 -11 -9 0 -17 Z" fill="url(#g-leaf)" />
          <path d="M0 -15 L0 15" stroke="#2f5a26" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M0 -7 L6 -11 M0 -1 L7 -5 M0 5 L6 1 M0 -7 L-6 -11 M0 -1 L-7 -5 M0 5 L-6 1" stroke="#2f5a26" strokeWidth=".9" opacity=".65" strokeLinecap="round" />
        </symbol>

        {/* chocolate piece */}
        <symbol id="gx-chocolate" viewBox="-20 -20 40 40" overflow="visible">
          <rect x="-14" y="-14" width="28" height="28" rx="3" fill="#3f1f11" />
          {[[-12, -12], [1, -12], [-12, 1], [1, 1]].map(([x, y], k) => (
            <g key={k}>
              <rect x={x} y={y} width="11" height="11" rx="1.8" fill="url(#g-choc)" />
              <path d={`M${x + 2} ${y + 9} L${x + 2} ${y + 2} L${x + 9} ${y + 2}`} stroke="#a2633f" strokeWidth=".9" fill="none" opacity=".7" />
            </g>
          ))}
        </symbol>

        {/* cherry tomato */}
        <symbol id="gx-tomato" viewBox="-20 -20 40 40" overflow="visible">
          <circle r="14" fill="url(#g-tom)" />
          <path d="M0 -1 L -6 -6 L -1.5 -4 L -2 -10 L 0.5 -4.5 L 5 -8.5 L 2 -3 L 7 -1.5 L 1.5 -1 L 2 4 Z" fill="#3e7d2f" stroke="#2c5c21" strokeWidth=".5" strokeLinejoin="round" />
          <ellipse cx="-6" cy="-7" rx="3.2" ry="2" fill="#fff" opacity=".28" transform="rotate(-35 -6 -7)" />
        </symbol>
      </defs>
    </svg>
  );
}

/** Placement of each prop inside a 100 × 100 slot: [cx, cy, rotation, scale]. */
export type Placement = [number, number, number, number];

export function GarnishLayer({ kind, places }: { kind: Garnish; places: Placement[] }) {
  const k = GARNISH_SCALE[kind];
  return (
    <svg viewBox="0 0 100 100" className="garnish-layer" aria-hidden="true">
      {places.map(([cx, cy, rot, s], i) => {
        const size = 34 * s * k;
        return (
          <use
            key={i}
            href={`#gx-${kind}`}
            x={cx - size / 2}
            y={cy - size / 2}
            width={size}
            height={size}
            transform={`rotate(${rot} ${cx} ${cy})`}
          />
        );
      })}
    </svg>
  );
}
