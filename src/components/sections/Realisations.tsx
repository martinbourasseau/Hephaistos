"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/content/site";

/**
 * IV — Nos réalisations. Captures réelles, générées depuis le code
 * actuellement en production de chaque site. Sweetick : visuels à compléter.
 */
export function RealisationsTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const n = projects.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="works">
      <ul className="works-tabs" role="tablist" aria-label="Projets" aria-orientation="vertical" onKeyDown={onKey} style={{ listStyle: "none" }}>
        {projects.map((p, i) => (
          <li key={p.id} role="presentation">
            <button
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-controls={`work-${p.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              className="work-tab"
              onClick={() => setActive(i)}
            >
              <span className="n" aria-hidden="true">
                {["I", "II", "III", "IV", "V"][i]}
              </span>
              <span className="t">{p.title}</span>
              <span className="k">{p.kind}</span>
            </button>
          </li>
        ))}
      </ul>

      <div>
        {projects.map((p, i) => (
          <article
            key={p.id}
            id={`work-${p.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className={`work${i === active ? " is-active" : ""}`}
            hidden={i !== active}
            tabIndex={0}
          >
            {p.pending || !p.shots ? (
              <div className="pending">
                <span className="mono">Visuels à compléter</span>
                <p className="muted" style={{ margin: 0, maxWidth: 420, fontSize: 15 }}>
                  Les vidéos réalisées pour Sweetick seront présentées ici dès que les fichiers seront disponibles.
                </p>
              </div>
            ) : (
              <div className="devices">
                <div className="device device-desk">
                  <div className="chrome" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{p.url?.replace("https://", "")}</span>
                  </div>
                  <div className="screen">
                    <Image src={p.shots.desktop} alt={`Page d’accueil du site ${p.title} sur ordinateur`} width={1600} height={1000} sizes="(max-width: 980px) 92vw, 760px" priority={i === 0} />
                  </div>
                </div>
                <div className="device device-tab">
                  <Image src={p.shots.tablet} alt={`Site ${p.title} sur tablette`} width={720} height={1036} sizes="240px" />
                </div>
                <div className="device device-phone">
                  <Image src={p.shots.mobile} alt={`Site ${p.title} sur mobile`} width={440} height={952} sizes="(max-width: 640px) 30vw, 140px" />
                </div>
              </div>
            )}
            <div className="work-head">
              <h3 className="display work-title">{p.title}</h3>
              {p.url ? (
                <a className="link-edito" href={p.url} target="_blank" rel="noopener">
                  Voir le site <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ) : null}
            </div>
            <dl className="work-meta">
              <div>
                <dt>Contexte</dt>
                <dd>{p.context}</dd>
              </div>
              <div>
                <dt>Besoin</dt>
                <dd>{p.need}</dd>
              </div>
              <div>
                <dt>Intervention</dt>
                <dd>{p.work}</dd>
              </div>
              <div>
                <dt>Livrable</dt>
                <dd>{p.deliverable}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
