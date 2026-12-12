"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Shot = { src: string; name: string; price: string; key: number };

const DURATION = 3000;
const EDGES = 9; // stacked discs that give the plate its thickness

/* Tap any menu item (photo or name) and its picture pops out as a 3D plate
   for 3 seconds. Uses event delegation on [data-preview] so the menu itself
   can stay a server component. */
export default function Photo3D() {
  const [shot, setShot] = useState<Shot | null>(null);
  const timer = useRef<number>(0);

  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    setShot(null);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // the add / quantity buttons keep their own job
      if (target.closest(".item-end")) return;
      const item = target.closest<HTMLElement>("[data-preview]");
      if (!item) return;
      const { preview, name = "", price = "" } = item.dataset;
      if (!preview) return;
      window.clearTimeout(timer.current);
      setShot({ src: preview, name, price, key: Date.now() });
      timer.current = window.setTimeout(() => setShot(null), DURATION);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer.current);
    };
  }, [hide]);

  if (!shot) return null;

  return (
    <div className="p3d" key={shot.key} onClick={hide} role="dialog" aria-label={`${shot.name} photo`}>
      <div className="p3d-stage">
        <div className="p3d-shadow" />
        <div className="p3d-object">
          {Array.from({ length: EDGES }, (_, i) => (
            <div key={i} className="p3d-edge" style={{ transform: `translateZ(${-(i + 1) * 2.2}px)` }} />
          ))}
          <div className="p3d-plate" />
          <div className="p3d-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={shot.name} />
          </div>
          <div className="p3d-gloss" />
          <div className="p3d-tag">
            <span>{shot.name}</span>
            <b>{shot.price}</b>
          </div>
        </div>
      </div>
      <div className="p3d-progress" aria-hidden="true"><span /></div>
    </div>
  );
}
