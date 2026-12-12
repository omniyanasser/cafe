"use client";

import { useEffect, useState } from "react";
import { useCart } from "./cart-context";

/* Bottom bar with the running total. Shows as soon as the cart has
   something in it; while the cart is empty a call button takes its place
   (once the hero has scrolled away). */
export default function CartBar({ phone, currency }: { phone: string; currency: string }) {
  const { count, total, open, isOpen } = useCart();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.15 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const showCart = count > 0 && !isOpen;
  const showCall = count === 0 && pastHero && !isOpen;

  return (
    <>
      <button
        type="button"
        className={`cart-bar${showCart ? " is-shown" : ""}`}
        onClick={open}
        tabIndex={showCart ? 0 : -1}
        aria-hidden={!showCart}
      >
        <span className="cart-bar-count">{count}</span>
        <span className="cart-bar-label">View order</span>
        <span className="cart-bar-total">
          {total} <small>{currency}</small>
        </span>
      </button>

      <a
        className={`call-fab${showCall ? " is-shown" : ""}`}
        href={`tel:${phone}`}
        aria-label={`Call ${phone}`}
        tabIndex={showCall ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.2 3.5h3l1.6 4.2-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4.2 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.2 5.7a2 2 0 0 1 2-2.2z" />
        </svg>
        <span>{phone}</span>
      </a>
    </>
  );
}
