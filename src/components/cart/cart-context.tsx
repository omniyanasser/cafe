"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { id: string; name: string; price: number; qty: number };
export type NewItem = Omit<CartLine, "qty">;

type CartState = {
  lines: CartLine[];
  count: number;
  total: number;
  qtyOf: (id: string) => number;
  add: (item: NewItem) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  /** Table chosen at checkout (null until picked). */
  table: number | null;
  setTable: (n: number | null) => void;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "nova-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [table, setTable] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // restore the cart (and a table from a QR link like ?table=7)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved && Array.isArray(saved.lines)) setLines(saved.lines);
      if (saved && typeof saved.table === "number") setTable(saved.table);
    } catch {}
    const fromUrl = Number(new URLSearchParams(location.search).get("table"));
    if (Number.isInteger(fromUrl) && fromUrl > 0) setTable(fromUrl);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines, table }));
    } catch {}
  }, [lines, table, hydrated]);

  const add = useCallback((item: NewItem) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.id === item.id);
      if (hit) return prev.map((l) => (l.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo<CartState>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
    return {
      lines,
      count,
      total,
      qtyOf: (id) => lines.find((l) => l.id === id)?.qty ?? 0,
      add,
      setQty,
      clear,
      isOpen,
      open,
      close,
      table,
      setTable,
    };
  }, [lines, isOpen, table, add, setQty, clear, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
