"use client";

import { useCart, type NewItem } from "./cart-context";

/* "+" on each menu item; turns into a − qty + stepper once it is in the cart. */
export default function AddButton({ item }: { item: NewItem }) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(item.id);

  if (qty === 0) {
    return (
      <button type="button" className="add-btn" onClick={() => add(item)} aria-label={`Add ${item.name} to cart`}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    );
  }

  return (
    <div className="stepper" role="group" aria-label={`${item.name} quantity`}>
      <button type="button" onClick={() => setQty(item.id, qty - 1)} aria-label={`Remove one ${item.name}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" onClick={() => add(item)} aria-label={`Add one more ${item.name}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      </button>
    </div>
  );
}
