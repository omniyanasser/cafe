"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-context";

type Cat = { id: string; title: string; image: string; count: number };
type Props = { categories: Cat[]; phone: string; whatsapp: string; city: string; cityAr: string; mapsUrl: string };

export const OPEN_MENU_EVENT = "nova:open-menu";

/* Slide-in menu behind the ☰ button: jump to a category, open the order,
   or get in touch. */
export default function SideMenu({ categories, phone, whatsapp, city, cityAr, mapsUrl }: Props) {
  const [open, setOpen] = useState(false);
  const { count, total, open: openCart } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_MENU_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MENU_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // wait for the scroll lock to lift before scrolling
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <div className={`drawer-root${open ? " is-open" : ""}`} inert={!open}>
      <div className="drawer-backdrop" onClick={() => setOpen(false)} />
      <div className="drawer drawer-left" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} ref={panelRef}>
        <header className="drawer-head side-head">
          <span className="logo-crop side-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="Nova" />
          </span>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        <div className="drawer-body">
          <p className="side-label">Menu</p>
          <ul className="side-cats">
            {categories.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => go(c.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/menu/${c.image}.jpg`} alt="" loading="lazy" />
                  <span className="side-cat-title">{c.title}</span>
                  <span className="side-cat-count">{c.count}</span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="side-order"
            onClick={() => { setOpen(false); openCart(); }}
          >
            <span>Your order</span>
            <span>{count > 0 ? `${count} items · ${total} EGP` : "Empty"}</span>
          </button>

          <p className="side-label">Visit us</p>
          <p className="side-place">
            {city} · <span lang="ar" dir="rtl" className="ar">{cityAr}</span>
          </p>
          <div className="side-actions">
            <a className="btn btn-solid" href={`tel:${phone}`}>Call {phone}</a>
            <a className="btn" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="btn" href={mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
          </div>
        </div>
      </div>
    </div>
  );
}
