import { site } from "@/content/site";
import { ForgeFire } from "./ForgeFire";
import { HeroMotion } from "./HeroMotion";

/**
 * I — LA FORGE
 * Une forge grecque monumentale : archivoltes en retrait, arche de
 * fourneau à l'arête de bronze, foyer incandescent, enclume au premier
 * plan. Trois plans de profondeur pour la parallaxe.
 */
export function Hero() {
  return (
    <section id="forge" className="forge" aria-labelledby="forge-title">
      <div className="stage" aria-hidden="true">
        {/* plan 1 — le mur et la nef */}
        <div className="layer" style={{ ["--depth" as string]: 4 }}>
          <div className="wall" />
          <div className="vault v3" />
          <div className="vault v2" />
          <div className="vault v1" />
          <div className="frieze" />
        </div>

        {/* plan 2 — l'arche du fourneau */}
        <div className="layer" style={{ ["--depth" as string]: 9 }}>
          <div className="glow-wall" />
          <div className="pilaster pl">
            <Traces />
          </div>
          <div className="pilaster pr">
            <Traces flip />
          </div>
          <div className="arch-ring">
            <span className="keystone" />
            <span className="impost il" />
            <span className="impost ir" />
          </div>
          <div className="hearth">
            <ForgeFire />
          </div>
          <div className="floor" />
        </div>

        {/* plan 3 — l'enclume, au premier plan */}
        <div className="layer" style={{ ["--depth" as string]: 16 }}>
          <div className="glow-floor" />
          <Anvil />
        </div>
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="forge-content wrap">
        <div className="forge-head">
          <h1 id="forge-title" className="display forge-title">
            <span className="l1" data-reveal style={{ ["--d" as string]: "700ms" }}>
              {site.promise[0]}
            </span>
            <span className="l2" data-reveal style={{ ["--d" as string]: "860ms" }}>
              {site.promise[1]}
            </span>
          </h1>
        </div>

        <div />

        <div className="forge-bottom">
          <p className="forge-sub" data-reveal style={{ ["--d" as string]: "1020ms" }}>
            {site.subtitle}
          </p>
          <div className="forge-ctas" data-reveal style={{ ["--d" as string]: "1180ms" }}>
            <a className="btn btn-primary" href="#expertises">
              Découvrir nos expertises
            </a>
            <a className="btn btn-ghost" href="#contact">
              Présenter mon projet
            </a>
          </div>
        </div>
      </div>
      <HeroMotion targetId="forge" />
    </section>
  );
}

function Traces({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 80 400" fill="none" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g style={{ stroke: "var(--cuivre)" }} strokeOpacity="0.5" strokeWidth="1">
        <path d="M20 40v80l20 20v60M20 120h-8M40 200l18 18v90M58 240h10M30 330v50" />
      </g>
      <g style={{ fill: "var(--charbon-2)", stroke: "var(--bronze-clair)" }} strokeOpacity="0.55">
        <circle cx="20" cy="40" r="3" />
        <circle cx="58" cy="308" r="3" />
        <circle cx="30" cy="330" r="3" />
      </g>
    </svg>
  );
}

function Anvil() {
  return (
    <svg className="anvil" viewBox="0 0 400 190" fill="none">
      <defs>
        <linearGradient id="anv-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--tone-c9783a)" }} stopOpacity="0.95" />
          <stop offset="0.08" style={{ stopColor: "var(--tone-5a3a22)" }} />
          <stop offset="0.3" style={{ stopColor: "var(--tone-201a16)" }} />
          <stop offset="1" style={{ stopColor: "var(--tone-0d0b0a)" }} />
        </linearGradient>
        <linearGradient id="anv-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--tone-2a211b)" }} />
          <stop offset="1" style={{ stopColor: "var(--tone-0a0908)" }} />
        </linearGradient>
        <radialGradient id="anv-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity="0.75" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="178" rx="190" ry="14" fill="url(#anv-shadow)" />
      {/* corne et table */}
      <path d="M18 40c40-6 70-10 110-10h196c22 0 36 6 46 14v18H122C80 62 46 54 18 40z" fill="url(#anv-top)" />
      <path d="M18 40c40-6 70-10 110-10h196c22 0 36 6 46 14" style={{ stroke: "var(--bronze-pale)" }} strokeOpacity="0.55" strokeWidth="1.2" />
      {/* taille et pied */}
      <path d="M140 62h170l-26 44H166z" fill="url(#anv-body)" />
      <path d="M166 106h118l30 54H136z" fill="url(#anv-body)" />
      <path d="M126 160h198v14H126z" style={{ fill: "var(--charbon-2)" }} />
      <path d="M166 106h118" style={{ stroke: "var(--pierre)" }} />
      {/* marteau posé */}
      <g transform="rotate(-14 300 26)">
        <rect x="246" y="-6" width="118" height="7" rx="2" style={{ fill: "var(--graphite-2)", stroke: "var(--bronze)" }} strokeWidth="0.8" />
        <rect x="340" y="-18" width="22" height="32" rx="2" style={{ fill: "var(--graphite)", stroke: "var(--cuivre)" }} strokeOpacity="0.6" />
      </g>
    </svg>
  );
}
