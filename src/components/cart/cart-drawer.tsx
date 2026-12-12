"use client";

import { useEffect, useRef, useState } from "react";
import { useCart, type CartLine } from "./cart-context";

type Props = { whatsapp: string; currency: string; tables: number; cafeName: string };
type Step = "cart" | "checkout" | "sent";

function buildMessage(opts: {
  cafeName: string; orderNo: string; table: number; name: string; note: string;
  lines: CartLine[]; total: number; currency: string;
}) {
  const { cafeName, orderNo, table, name, note, lines, total, currency } = opts;
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const out = [
    `🧾 *طلب جديد - ${cafeName}*`,
    `رقم الطلب: #${orderNo}`,
    "",
    `🪑 *ترابيزة رقم: ${table}*`,
    name ? `👤 الاسم: ${name}` : "",
    "",
    "*الطلب:*",
    ...lines.map((l) => `• ${l.qty} × ${l.name} — ${l.qty * l.price} ${currency}`),
    "",
    `💰 *الإجمالي: ${total} ${currency}*`,
    note ? `📝 ملاحظات: ${note}` : "",
    "",
    `🕒 ${time}`,
  ];
  return out.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}

const Close = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);

export default function CartDrawer({ whatsapp, currency, tables, cafeName }: Props) {
  const { lines, count, total, isOpen, close, add, setQty, clear, table, setTable } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [tableError, setTableError] = useState(false);
  const [sentUrl, setSentUrl] = useState("");
  const [sentSummary, setSentSummary] = useState({ table: 0, count: 0, total: 0, orderNo: "" });
  const panelRef = useRef<HTMLDivElement>(null);
  const tablesRef = useRef<HTMLDivElement>(null);

  const finish = () => {
    clear();
    setNote("");
    setStep("cart");
  };

  const handleClose = () => {
    close();
    if (step === "sent") finish();
  };

  // lock page scroll, Escape to close, focus the panel
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, step]);

  // an emptied cart always goes back to the first step
  useEffect(() => {
    if (count === 0 && step === "checkout") setStep("cart");
  }, [count, step]);

  const send = () => {
    if (!table) {
      setTableError(true);
      tablesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const now = new Date();
    const orderNo = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${Math.floor(Math.random() * 90 + 10)}`;
    const text = buildMessage({ cafeName, orderNo, table, name: name.trim(), note: note.trim(), lines, total, currency });
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    setSentUrl(url);
    setSentSummary({ table, count, total, orderNo });
    setStep("sent");
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // pop-up blocked: open WhatsApp in this tab
  };

  const title = step === "cart" ? "Your order" : step === "checkout" ? "Checkout" : "Order ready";

  return (
    <div className={`drawer-root${isOpen ? " is-open" : ""}`} inert={!isOpen}>
      <div className="drawer-backdrop" onClick={handleClose} />
      <div
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        ref={panelRef}
      >
        <header className="drawer-head">
          {step === "checkout" ? (
            <button type="button" className="icon-btn" onClick={() => setStep("cart")} aria-label="Back to order">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
          ) : (
            <span className="drawer-steps" aria-hidden="true">
              {step === "cart" ? "1 / 2" : "✓"}
            </span>
          )}
          <h2 id="drawer-title">{title}</h2>
          <button type="button" className="icon-btn" onClick={handleClose} aria-label="Close">
            <Close />
          </button>
        </header>

        {/* ---------------- step 1: cart ---------------- */}
        {step === "cart" && (
          <>
            <div className="drawer-body">
              {lines.length === 0 ? (
                <div className="empty">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M10 16h28l-3 20a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z" />
                    <path d="M18 16v-3a6 6 0 0 1 12 0v3" />
                  </svg>
                  <p>Your order is empty.</p>
                  <span>Tap + on any item in the menu to add it.</span>
                  <button type="button" className="btn btn-solid" onClick={close}>Browse the menu</button>
                </div>
              ) : (
                <ul className="cart-lines">
                  {lines.map((l) => (
                    <li key={l.id} className="cart-line">
                      <div className="cart-line-info">
                        <span className="cart-line-name">{l.name}</span>
                        <span className="cart-line-unit">{l.price} {currency} each</span>
                      </div>
                      <div className="stepper">
                        <button type="button" onClick={() => setQty(l.id, l.qty - 1)} aria-label={`Remove one ${l.name}`}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
                        </button>
                        <span>{l.qty}</span>
                        <button type="button" onClick={() => add(l)} aria-label={`Add one more ${l.name}`}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                        </button>
                      </div>
                      <span className="cart-line-total">{l.qty * l.price}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {lines.length > 0 && (
              <footer className="drawer-foot">
                <div className="drawer-total">
                  <span>{count} {count === 1 ? "item" : "items"}</span>
                  <strong>{total} <small>{currency}</small></strong>
                </div>
                <button type="button" className="btn btn-solid btn-wide" onClick={() => setStep("checkout")}>
                  Checkout
                </button>
                <button type="button" className="link-btn" onClick={clear}>Clear order</button>
              </footer>
            )}
          </>
        )}

        {/* ---------------- step 2: checkout ---------------- */}
        {step === "checkout" && (
          <>
            <div className="drawer-body">
              <section className={`field${tableError && !table ? " has-error" : ""}`} ref={tablesRef}>
                <h3 className="field-title">
                  Choose your table <span lang="ar" dir="rtl" className="ar">اختار رقم الترابيزة</span>
                </h3>
                <div className="tables" role="radiogroup" aria-label="Table number">
                  {Array.from({ length: tables }, (_, k) => k + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={table === n}
                      className={`table-btn${table === n ? " is-selected" : ""}`}
                      onClick={() => { setTable(n); setTableError(false); }}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                {tableError && !table && <p className="field-error">Please pick your table number to send the order.</p>}
              </section>

              <label className="field">
                <span className="field-title">Name <em>(optional)</em></span>
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="So we know who ordered"
                  autoComplete="name"
                  maxLength={40}
                />
              </label>

              <label className="field">
                <span className="field-title">Notes <em>(optional)</em></span>
                <textarea
                  className="input"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Less sugar, oat milk, extra shot…"
                  maxLength={300}
                />
              </label>

              <section className="field">
                <h3 className="field-title">Summary</h3>
                <ul className="summary">
                  {lines.map((l) => (
                    <li key={l.id}>
                      <span><b>{l.qty}×</b> {l.name}</span>
                      <span>{l.qty * l.price} {currency}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <footer className="drawer-foot">
              <div className="drawer-total">
                <span>Total{table ? ` · Table ${table}` : ""}</span>
                <strong>{total} <small>{currency}</small></strong>
              </div>
              <button type="button" className="btn btn-whatsapp btn-wide" onClick={send}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="wa-icon">
                  <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" />
                </svg>
                Send order on WhatsApp
              </button>
            </footer>
          </>
        )}

        {/* ---------------- step 3: sent ---------------- */}
        {step === "sent" && (
          <div className="drawer-body sent">
            <div className="sent-check" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </div>
            <h3>Your order is ready in WhatsApp</h3>
            <p>
              Press <b>send</b> in WhatsApp so we receive it. We&apos;ll bring it to <b>table {sentSummary.table}</b>.
            </p>
            <p lang="ar" dir="rtl" className="ar sent-ar">
              دوس إرسال في واتساب عشان الطلب يوصلنا، وهنجهزه لترابيزة رقم {sentSummary.table}.
            </p>
            <div className="sent-card">
              <span>Order #{sentSummary.orderNo}</span>
              <span>{sentSummary.count} items · {sentSummary.total} {currency}</span>
            </div>
            <a className="btn btn-whatsapp btn-wide" href={sentUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp again
            </a>
            <button type="button" className="btn btn-wide" onClick={() => { finish(); close(); }}>
              Start a new order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
