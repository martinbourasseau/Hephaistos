"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Un seul observateur pour toutes les apparitions ([data-reveal]) et les
 * tracés gravés ([data-draw]). Les éléments déjà visibles au chargement
 * apparaissent immédiatement, avec leur délai propre (--d).
 */
export function RevealRoot() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-draw]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    // longueur réelle des tracés pour un dessin régulier
    document.querySelectorAll<SVGGeometryElement>("[data-draw] path, [data-draw] line, [data-draw] polyline").forEach((p) => {
      try {
        p.style.setProperty("--len", String(Math.ceil(p.getTotalLength()) + 2));
      } catch {
        /* élément non mesurable : valeur par défaut */
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const vh = window.innerHeight;
    els.forEach((el) => {
      // déjà à l'écran au chargement : apparition immédiate (avec son délai propre)
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
