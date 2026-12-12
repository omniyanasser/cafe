"use client";

import { useEffect, useRef, useState } from "react";

type Props = { items: { id: string; title: string }[] };

/* Sticky row of category chips. Highlights the section in view and keeps the
   active chip scrolled into sight on small screens. */
export default function CategoryNav({ items }: Props) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // the top-most section that is on screen wins
        const first = sections.find((s) => (visible.get(s.id) ?? 0) > 0);
        if (first) setActive(first.id);
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: [0, 0.01, 0.2] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !chip) return;
    const left = chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="cat-nav" aria-label="Menu categories">
      <div className="cat-nav-inner" ref={listRef}>
        {items.map((it) => (
          <a
            key={it.id}
            data-id={it.id}
            href={`#${it.id}`}
            className={`chip${active === it.id ? " is-active" : ""}`}
            aria-current={active === it.id ? "true" : undefined}
          >
            {it.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
