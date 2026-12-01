/** En-tête de salle : numéro romain gravé, titre éditorial, introduction. */
export function SalleHead({ num, label, title, intro, id }: { num: string; label: string; title: React.ReactNode; intro?: React.ReactNode; id: string }) {
  return (
    <div className="salle-head">
      <div className="stack">
        <p className="eyebrow salle-num" data-reveal>
          {num} — {label}
        </p>
        <h2 id={id} className="display salle-title" data-reveal style={{ ["--d" as string]: "120ms" }}>
          {title}
        </h2>
      </div>
      {intro ? (
        <div className="lead" data-reveal style={{ ["--d" as string]: "240ms" }}>
          {intro}
        </div>
      ) : null}
    </div>
  );
}

/** Frise en méandre, dessinée au défilement. */
export function Meander() {
  return (
    <svg className="meander" data-draw viewBox="0 0 1200 22" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M0 17h14V5h24v10H24V10h7M38 17h14V5h24v10H62V10h7M76 17h1124" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}