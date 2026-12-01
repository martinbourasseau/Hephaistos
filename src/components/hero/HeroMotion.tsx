"use client";

import { useEffect, useState } from "react";

/**
 * Caméra de la scène : parallaxe au pointeur (desktop, trois plans),
 * léger mouvement de dérive au repos, et avancée dans la forge au
 * défilement. Rien sur mobile ni en mouvement réduit.
 */
export function HeroMotion({ targetId }: { targetId: string }) {
  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduce.matches) return;

    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      raf = 0,
      visible = true;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      if (!fine.matches) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const t = (now - t0) / 1000;
      // dérive lente : une caméra qui respire
      const dx = fine.matches ? Math.sin(t / 9) * 0.22 : 0;
      const dy = fine.matches ? Math.cos(t / 11) * 0.14 : 0;
      x += (tx + dx - x) * 0.055;
      y += (ty + dy - y) * 0.055;
      const h = root.offsetHeight || 1;
      const p = Math.min(Math.max(window.scrollY / h, 0), 1);
      root.style.setProperty("--px", x.toFixed(3));
      root.style.setProperty("--py", y.toFixed(3));
      root.style.setProperty("--scrollp", p.toFixed(3));
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    start();
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [targetId]);
  return null;
}

/** Heure locale de l'atelier, mise à jour en continu (donnée réelle, pas décorative). */
export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <b suppressHydrationWarning>{time ?? "—:—"}</b>;
}
