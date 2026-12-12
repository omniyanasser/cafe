"use client";

import { Fragment, useEffect, useRef } from "react";
import { useCart } from "@/components/cart/cart-context";
import { OPEN_MENU_EVENT } from "@/components/side-menu";
import { GarnishDefs, GarnishLayer, type Placement } from "@/components/garnish";
import type { Garnish } from "@/data/menu";

/* Marble lazy-susan carousel: every 1.9 s the ring turns one step and the next
   menu category swings into the centre. Ported from the Gelato Lab spec
   (geometry, timing and easing are unchanged). */

export type HeroCategory = {
  id: string;
  heroLines: [string, string];
  image: string;
  garnish: Garnish;
  bg: string;
  ink: string;
};

type Props = { categories: HeroCategory[] };

const COUPE_FILL = 0.985;
const RING_CX = 507.5, RING_CY = 502.5, RING_RO = 462.5, RING_RI = 354;
const BAND = (RING_RO + RING_RI) / 2 / RING_RO; // 0.8827
const STEP = 72; // five visible slots on the ring, as in the original

const SHEET_W = 1024, SHEET_H = 688;
const SHEET_BOX: Record<string, [number, number, number, number]> = {
  spoonL: [127, 381, 234, 211],
  spoonR: [658, 380, 233, 218],
};
const PROP_KEYS = ["beansA", "beansB", "beansC", "spoonL", "spoonR"] as const;

/* The three little garnish clusters around the copy. Each holds one layer per
   category; during a turn the old garnish shrinks away and the new one pops
   in, slot after slot. */
const GARNISH_SLOTS: { key: "beansA" | "beansB" | "beansC"; places: Placement[] }[] = [
  { key: "beansA", places: [[29, 31, -28, 1], [66, 42, 35, 1], [38, 72, 70, 1]] },
  { key: "beansB", places: [[35, 44, 20, 1.15], [68, 60, -50, 1]] },
  { key: "beansC", places: [[56, 27, 15, 1], [27, 56, -40, 1], [66, 70, 80, 1]] },
];
const SLOT_DELAY = [0, 0.12, 0.24];
type PropKey = (typeof PROP_KEYS)[number];

const hexToRgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: number[], b: number[], t: number) =>
  `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;

/* cubic-bezier(0.42, 0, 0.58, 1): Newton on x, then y */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const A = (a1: number, a2: number) => 1 - 3 * a2 + 3 * a1;
  const B = (a1: number, a2: number) => 3 * a2 - 6 * a1;
  const C = (a1: number) => 3 * a1;
  const calc = (t: number, a1: number, a2: number) => ((A(a1, a2) * t + B(a1, a2)) * t + C(a1)) * t;
  const slope = (t: number, a1: number, a2: number) => 3 * A(a1, a2) * t * t + 2 * B(a1, a2) * t + C(a1);
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let k = 0; k < 8; k++) {
      const s = slope(t, x1, x2);
      if (Math.abs(s) < 1e-6) break;
      t -= (calc(t, x1, x2) - x) / s;
    }
    return calc(t, y1, y2);
  };
}
const ease = cubicBezier(0.42, 0, 0.58, 1);

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve();
    im.onerror = () => resolve();
    im.src = src;
  });

const imgSrc = (image: string) => `/menu/${image}.jpg`;

export default function Hero({ categories }: Props) {
  const { count, open: openCart } = useCart();
  const heroRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringShadowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const flavourRef = useRef<HTMLParagraphElement>(null);
  const coupeRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const propRefs = useRef<Partial<Record<PropKey, HTMLDivElement | null>>>({});
  const currentRef = useRef(0);
  const garnishRefs = useRef<(HTMLDivElement | null)[][]>([]);

  useEffect(() => {
    const hero = heroRef.current!;
    const ring = ringRef.current!;
    const ringShadow = ringShadowRef.current!;
    const title = titleRef.current!;
    const flavourEl = flavourRef.current!;
    const N = categories.length;
    const RGB = categories.map((c) => ({ bg: hexToRgb(c.bg), ink: hexToRgb(c.ink) }));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const HOLD = reduced ? 3000 : 1400;
    const TURN = reduced ? 1 : 500;

    type Geo = {
      sw: number; sh: number; R: number; big: number; small: number; bowlY: number;
      cx: number; cy: number; D: number; size: number; shadowW: number; titleW: number;
      props: Record<PropKey, [number, number, number, number]>;
    };
    let G: Geo;
    let u = 1;
    let disposed = false;

    function layout() {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const portrait = W / H < 0.9;
      hero.classList.toggle("portrait", portrait);

      let g: Omit<Geo, "cx" | "cy" | "D" | "size" | "shadowW">;
      if (portrait) {
        u = Math.min(W / 390, H / 760);
        const sh = H / u;
        const R = 222, big = 262, small = 158;
        const stackH = big + 22 + 138 + 20 + 50;
        const top = 82;
        const avail = sh - 70 - top;
        const bowlY = top + Math.max(0, (avail - stackH) * 0.45) + big / 2;
        const copyTop = bowlY + big / 2 + 22;
        const titleTop = copyTop + 158;
        const c = bowlY;
        const t = Math.max(titleTop, sh - 170);
        g = {
          sw: 390, sh, R, big, small, bowlY, titleW: 350,
          props: {
            beansA: [-40, c + 150, 96, 0],
            beansB: [-18, c + 252, 62, 0],
            beansC: [318, c + 172, 84, 0],
            spoonL: [-44, t + 62, 150, 0],
            spoonR: [284, t + 62, 150, 0],
          },
        };
        hero.style.setProperty("--hs", sh.toFixed(3));
        hero.style.setProperty("--copyTop", copyTop.toFixed(3));
        hero.style.setProperty("--titleTop", titleTop.toFixed(3));
      } else {
        // The 1440-wide frame may lose up to 120 units on each side (only the
        // edge props live there), so tablets / near-square screens fill the
        // height instead of showing empty bands.
        u = H < 560 ? Math.min(W / 1200, H / 770) : Math.min(W / 1200, H / 900);
        // Taller than the frame: grow the stage and spread the composition
        // down; the spoons stay pinned to the bottom edge.
        const sh = Math.max(900, H / u);
        const extra = sh - 900;
        const dy = Math.min(extra * 0.5, 180);
        g = {
          sw: 1440, sh, R: 430, big: 470, small: 292, bowlY: 418 + dy, titleW: 1062,
          props: {
            beansA: [-8, 172 + dy, 150, 0],
            beansB: [46, 352 + dy, 92, 0],
            beansC: [1252, 364 + dy, 140, 0],
            spoonL: [86, 760 + extra, 210, 0],
            spoonR: [1146, 760 + extra, 210, 0],
          },
        };
        hero.style.setProperty("--hs", sh.toFixed(3));
        hero.style.setProperty("--dy", dy.toFixed(3));
      }
      G = {
        ...g,
        cx: g.sw / 2,
        cy: g.bowlY - g.R,
        D: (2 * g.R) / BAND,
        size: g.big / COUPE_FILL,
        shadowW: 1.12 * g.big,
      };
      hero.style.setProperty("--u", u + "px");
      // top-bar chrome (menu, logo, cart) stops growing on big screens
      hero.style.setProperty("--uc", Math.min(u, 1.15) + "px");

      // ring
      const D = G.D;
      const k = D / (2 * RING_RO);
      const ri = (D / 2) * (RING_RI / RING_RO) * u;
      const ro = (D / 2) * u;
      ring.style.width = ring.style.height = D * u + "px";
      ring.style.backgroundSize = `${1024 * k * u}px ${1024 * k * u}px`;
      ring.style.backgroundPosition = `${(D / 2 - RING_CX * k) * u}px ${(D / 2 - RING_CY * k) * u}px`;
      const mask = `radial-gradient(circle closest-side, transparent ${ri - 1}px, #000 ${ri + 0.5}px, #000 ${ro - 1.5}px, transparent ${ro}px)`;
      ring.style.setProperty("-webkit-mask-image", mask);
      ring.style.setProperty("mask-image", mask);

      ringShadow.style.width = ringShadow.style.height = D * u + "px";
      ringShadow.style.background = `radial-gradient(circle closest-side, transparent ${ri - 10 * u}px, rgba(60,30,20,.13) ${ri + 6 * u}px, rgba(60,30,20,.13) ${ro - 4 * u}px, transparent ${ro + 14 * u}px)`;
      ringShadow.style.transform = `translate(${(G.cx - D / 2) * u}px,${(G.cy - D / 2 + 10) * u}px)`;

      // plates
      coupeRefs.current.forEach((el) => {
        if (el) el.style.width = el.style.height = G.size * u + "px";
      });
      shadowRefs.current.forEach((el) => {
        if (el) el.style.width = el.style.height = G.shadowW * u + "px";
      });

      // props
      for (const key of PROP_KEYS) {
        const el = propRefs.current[key];
        if (!el) continue;
        const [x, y, w, rot] = G.props[key];
        const box = SHEET_BOX[key];
        el.style.width = w * u + "px";
        if (box) {
          const [bx, by, bw, bh] = box;
          const s = w / bw;
          el.style.height = bh * s * u + "px";
          el.style.backgroundSize = `${SHEET_W * s * u}px ${SHEET_H * s * u}px`;
          el.style.backgroundPosition = `${-bx * s * u}px ${-by * s * u}px`;
        } else {
          el.style.height = w * u + "px";
        }
        el.style.transform = `translate(${x * u}px,${y * u}px) rotate(${rot}deg)`;
        el.style.filter = `drop-shadow(0 ${6 * u}px ${8 * u}px rgba(60,30,20,.22))`;
      }

      // title fit
      title.style.fontSize = "100px";
      const measured = title.getBoundingClientRect().width || 1;
      title.style.fontSize = (100 * (G.titleW * u)) / measured + "px";
    }

    let shownName = -1;
    function render(p: number) {
      const base = Math.floor(p);
      const t = p - base;
      const cur = ((base % N) + N) % N;
      const nxt = (cur + 1) % N;

      const bg = mix(RGB[cur].bg, RGB[nxt].bg, t);
      const ink = mix(RGB[cur].ink, RGB[nxt].ink, t);
      hero.style.background = bg;
      hero.style.setProperty("--bg", bg);
      hero.style.setProperty("--ink", ink);

      let idx: number, op: number, dy: number;
      if (t < 0.5) {
        idx = cur; op = 1 - 2 * t; dy = -2 * t * 8;
      } else {
        idx = nxt; op = 1 - 2 * (1 - t); dy = 2 * (1 - t) * 8;
      }
      if (idx !== shownName) {
        const [a, b] = categories[idx].heroLines;
        flavourEl.replaceChildren(a, document.createElement("br"), b);
        shownName = idx;
      }
      flavourEl.style.opacity = op.toFixed(4);
      flavourEl.style.transform = `translateY(${dy * u}px)`;
      currentRef.current = Math.round(p) % N;

      // garnish: outgoing layer shrinks + turns away, incoming one pops in
      garnishRefs.current.forEach((layers, si) => {
        const d = SLOT_DELAY[si] ?? 0;
        const ts = Math.min(1, Math.max(0, (t - d) / (1 - 0.24)));
        layers.forEach((el, k) => {
          if (!el) return;
          let o = 0, sc = 1, rot = 0;
          if (k === cur) { o = 1 - ts; sc = 1 - 0.4 * ts; rot = -30 * ts; }
          else if (k === nxt) { o = ts; sc = 0.6 + 0.4 * ts; rot = 30 * (1 - ts); }
          el.style.opacity = o.toFixed(3);
          el.style.visibility = o > 0.001 ? "visible" : "hidden";
          el.style.transform = o > 0.001 ? `scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)` : "";
        });
      });

      ring.style.transform = `translate(${(G.cx - G.D / 2) * u}px,${(G.cy - G.D / 2) * u}px) rotate(${p * STEP}deg)`;

      const ratio = G.small / G.big;
      const half = G.size / 2;
      const sHalf = G.shadowW / 2;
      for (let i = 0; i < N; i++) {
        const el = coupeRefs.current[i];
        const sh = shadowRefs.current[i];
        if (!el || !sh) continue;
        let diff = (((i - p) % N) + N) % N;
        if (diff >= N / 2) diff -= N;
        const ad = Math.abs(diff);
        // With more categories than ring slots, plates beyond the hidden top
        // slots wait off-stage until their turn comes.
        const hidden = ad > 2.5;
        el.style.visibility = sh.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) continue;
        const ang = ((90 - diff * STEP) * Math.PI) / 180;
        const x = G.cx + G.R * Math.cos(ang);
        const y = G.cy + G.R * Math.sin(ang);
        const scale = ad <= 1 ? 1 + (ratio - 1) * ad : ratio - (ad - 1) * 0.08;
        const z = 4 + Math.round(100 - ad * 20);
        el.style.transform = `translate(${(x - half) * u}px,${(y - half) * u}px) scale(${scale})`;
        el.style.zIndex = String(z);
        el.tabIndex = ad < 0.5 ? 0 : -1;
        sh.style.transform = `translate(${(x - sHalf) * u}px,${(y - sHalf + 0.05 * G.big * scale) * u}px) scale(${scale})`;
        sh.style.zIndex = String(z - 1);
      }
    }

    // ---- loop ----
    let step = 0, p = 0, phaseStart = 0, last = 0, raf = 0;
    let onScreen = true;

    function frame(now: number) {
      const dt = now - last;
      last = now;
      // Freeze the timeline while the hero is scrolled away or the tab was
      // in the background, so it always resumes from a hold.
      if (!onScreen || dt > 1000) phaseStart += dt;

      const e = now - phaseStart;
      if (e < HOLD) p = step;
      else if (e < HOLD + TURN) p = step + ease((e - HOLD) / TURN);
      else {
        step = (step + 1) % N;
        phaseStart += HOLD + TURN;
        p = step;
      }
      if (onScreen) render(p);
      raf = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(hero);

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        layout();
        render(p);
      });
    };

    const fonts = document.fonts
      ? document.fonts
          .load(`400 100px ${getComputedStyle(title).fontFamily}`, "NOVA CAFE")
          .catch(() => undefined)
          .then(() => document.fonts.ready)
      : Promise.resolve();

    Promise.all([
      ...categories.map((c) => loadImage(imgSrc(c.image))),
      loadImage("/hero/ring.webp"),
      loadImage("/hero/props.webp"),
      fonts,
    ]).then(() => {
      if (disposed) return;
      layout();
      render(0);
      hero.classList.add("ready");
      window.addEventListener("resize", onResize);
      raf = requestAnimationFrame((now) => {
        phaseStart = now;
        last = now;
        raf = requestAnimationFrame(frame);
      });
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [categories]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <section className="hero" id="top" ref={heroRef} aria-label="Nova Café">
      <GarnishDefs />

      <div className="waves" />
      <div className="stage">
        <div className="ring-shadow" ref={ringShadowRef} />
        <div className="ring" ref={ringRef} />
        <h1 className="title" ref={titleRef}>NOVA CAFE</h1>

        {categories.map((c, i) => (
          <Fragment key={c.id}>
            <div className="coupe-shadow" ref={(el) => { shadowRefs.current[i] = el; }} />
            <a
              className="coupe"
              href={`#${c.id}`}
              onClick={goTo(c.id)}
              aria-label={`${c.heroLines.join(" ")} menu`}
              ref={(el) => { coupeRefs.current[i] = el; }}
            >
              <span className="plate">
                <span className="photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgSrc(c.image)} alt="" draggable={false} />
                </span>
              </span>
            </a>
          </Fragment>
        ))}

        {GARNISH_SLOTS.map((slot, si) => (
          <div
            key={slot.key}
            className="prop prop-garnish"
            ref={(el) => { propRefs.current[slot.key] = el; }}
          >
            {categories.map((c, ci) => (
              <div
                key={c.id}
                className="garnish"
                style={ci === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
                ref={(el) => {
                  (garnishRefs.current[si] ??= [])[ci] = el;
                }}
              >
                <GarnishLayer kind={c.garnish} places={slot.places} />
              </div>
            ))}
          </div>
        ))}
        <div className="prop prop-sheet" ref={(el) => { propRefs.current.spoonL = el; }} />
        <div className="prop prop-sheet" ref={(el) => { propRefs.current.spoonR = el; }} />

        <div className="eyebrow">OUR MENU</div>
        {/* children are swapped imperatively by the animation loop, so React
            must not own them (the hero re-renders when the cart changes) */}
        <p
          className="flavour"
          ref={flavourRef}
          dangerouslySetInnerHTML={{ __html: categories[0].heroLines.join("<br>") }}
        />
        <a
          className="buy"
          href="#menu"
          onClick={(e) => goTo(categories[currentRef.current]?.id ?? "menu")(e)}
        >
          VIEW MENU
        </a>
      </div>
      <div className="vignette" />

      <button
        type="button"
        className="nav-btn nav-menu"
        onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}
        aria-label="Open menu"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h11M4 17h16" />
        </svg>
      </button>
      <a className="hero-logo" href="#top" aria-label="Nova Café">
        <span className="logo-crop">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="Nova" />
        </span>
      </a>
      <button
        type="button"
        className="nav-btn nav-cart"
        onClick={openCart}
        aria-label={count ? `Cart, ${count} items` : "Cart"}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20 8H6.2" />
          <circle cx="9.5" cy="19.5" r="1.3" />
          <circle cx="17" cy="19.5" r="1.3" />
        </svg>
        {count > 0 && <span className="nav-badge">{count}</span>}
      </button>
    </section>
  );
}
