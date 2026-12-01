"use client";

import { useCallback } from "react";

/** Conteneur qui transmet la position du pointeur aux cartes (reflet sur le métal). */
export function CardLight({ className, children }: { className?: string; children: React.ReactNode }) {
  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);
  return (
    <div className={className} onPointerMove={onMove}>
      {children}
    </div>
  );
}
