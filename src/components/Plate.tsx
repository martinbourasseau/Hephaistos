"use client";

import { sections, type SectionId } from "@/content/site";
import { useActiveSection } from "./useActiveSection";

const Corner = ({ className }: { className: string }) => (
  <svg className={`corner-mark ${className}`} viewBox="0 0 22 22" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M0.5 21.5V0.5h21M5.5 21.5V5.5h16" />
  </svg>
);

/**
 * Le sommaire : une plaque de bronze gravée, numérotée de I à VII.
 * `onNavigate` sert au menu plein écran (fermeture après un choix).
 */
export function Plate({ id, onNavigate, fallback = "forge" }: { id?: string; onNavigate?: () => void; fallback?: SectionId }) {
  const active = useActiveSection() ?? fallback;
  return (
    <nav className="plate" aria-labelledby={id ? `${id}-t` : undefined} aria-label={id ? undefined : "Sommaire"}>
      <Corner className="tl" />
      <Corner className="tr" />
      <Corner className="bl" />
      <Corner className="br" />
      <div className="plate-head">
        <p className="plate-title" id={id ? `${id}-t` : undefined}>
          SOMMAIRE DE L&apos;ATELIER
        </p>
        <p className="mono muted" style={{ margin: 0, fontSize: 11 }}>
          Sept salles · une seule forge
        </p>
      </div>
      <ol className="plate-list">
        {sections.map((s) => (
          <li key={s.id}>
            <a className="plate-item" href={`/#${s.id}`} aria-current={active === s.id ? "true" : undefined} onClick={onNavigate}>
              <span className="plate-num" aria-hidden="true">
                {s.num}
              </span>
              <span className="plate-name">
                <span className="sr-only">{s.num}. </span>
                {s.title}
              </span>
              <span className="plate-hint">{s.hint}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
