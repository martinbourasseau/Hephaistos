import { automation, complementary } from "@/content/site";
import { SalleHead } from "../Salle";
import { CardLight } from "../CardLight";

export function Expertises() {
  return (
    <section id="expertises" className="salle" aria-labelledby="expertises-t">
      <div className="wrap">
        <SalleHead
          id="expertises-t"
          num="II"
          label="Nos expertises"
          title={<>L&apos;automatisation au cœur de la forge.</>}
          intro={<p style={{ margin: 0 }}>Notre activité principale : concevoir les systèmes qui allègent votre quotidien. La vidéo et le design graphique viennent compléter cette offre.</p>}
        />
        <CardLight className="exp-grid">
          <article className="card card-main" data-reveal aria-labelledby="exp-auto">
            <svg className="card-schema" viewBox="0 0 260 200" fill="none" aria-hidden="true" data-draw>
              <path d="M10 40h70l20 20h60l20-20h70M100 60v60l20 20h80M60 40v100h40M200 140v50" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="card-tag">
              <span className="k">01 · Activité principale</span>
              <span>Automatisation</span>
            </div>
            <h3 id="exp-auto" className="card-title">
              {automation.title}
            </h3>
            <p className="lead" style={{ maxWidth: 620 }}>
              {automation.lead}
            </p>
            <ul className="auto-list">
              {automation.items.map((it, i) => (
                <li key={it.t}>
                  <span className="n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="t">{it.t}</span>
                  <span className="d">{it.d}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
              <a className="link-edito" href="#atelier">
                Voir une démonstration dans l&apos;Atelier <span aria-hidden="true">→</span>
              </a>
              <a className="link-edito" href="#contact">
                Présenter mon projet <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
          {complementary.map((c, i) => (
            <article key={c.title} className="card" data-reveal style={{ ["--d" as string]: `${120 + i * 120}ms` }} aria-labelledby={`exp-${c.num}`}>
              <div className="card-tag">
                <span>{c.num} · Complémentaire</span>
              </div>
              <h3 id={`exp-${c.num}`} className="card-title">
                {c.title}
              </h3>
              <p style={{ margin: 0, color: "var(--texte-3)", fontSize: 15, lineHeight: 1.6 }}>{c.lead}</p>
              <ul className="plain-list">
                {c.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </CardLight>
      </div>
    </section>
  );
}
