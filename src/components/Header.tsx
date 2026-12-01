"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { sections } from "@/content/site";
import { Plate } from "./Plate";
import { useActiveSection } from "./useActiveSection";
import { Mark } from "./Mark";

const navIds = ["expertises", "atelier", "realisations", "methode", "ecosysteme"] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cur = sections.find((s) => s.id === active);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap header-in">
          <Link className="brand" href="/#forge" aria-label="Héphaïstos — retour à la forge">
            <Mark />
            <span className="brand-name">HÉPHAÏSTOS</span>
          </Link>
          <nav className="nav" aria-label="Navigation principale">
            <ul className="nav-links">
              {navIds.map((id) => {
                const s = sections.find((x) => x.id === id)!;
                return (
                  <li key={id}>
                    <a href={`/#${id}`} aria-current={active === id ? "true" : undefined}>
                      {s.title}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              ref={btnRef}
              type="button"
              className="toc-btn"
              aria-expanded={open}
              aria-controls="sommaire-plein-ecran"
              onClick={() => setOpen(true)}
            >
              <span className="cur">{cur ? cur.num : "I"}</span>
              <span aria-hidden="true">/ VII</span>
              <span className="sr-only">Ouvrir le sommaire</span>
            </button>
          </nav>
        </div>
      </header>

      <div
        id="sommaire-plein-ecran"
        className={`toc-overlay${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Sommaire"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap toc-overlay-head">
          <span className="plate-title">SOMMAIRE</span>
          <button ref={closeRef} type="button" className="icon-btn" onClick={close} aria-label="Fermer le sommaire">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
        <div className="wrap toc-overlay-body">
          <Plate id="toc-menu" onNavigate={() => setOpen(false)} />
          <Link className="btn btn-primary" href="/#contact" onClick={() => setOpen(false)} style={{ alignSelf: "center" }}>
            Présenter mon projet <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
