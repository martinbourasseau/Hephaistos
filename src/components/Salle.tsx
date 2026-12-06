/**
 * Ouverture de salle : le numéro romain du sommaire, gravé à hauteur du
 * titre (un identifiant, pas une accroche), puis le titre et l'introduction.
 */
export function SalleHead({ num, title, intro, id }: { num: string; title: React.ReactNode; intro?: React.ReactNode; id: string }) {
  return (
    <div className="salle-head">
      <div className="salle-title-row" data-reveal>
        <span className="salle-numeral" aria-hidden="true">
          {num}
        </span>
        <h2 id={id} className="display salle-title">
          {title}
        </h2>
      </div>
      {intro ? (
        <div className="lead" data-reveal style={{ ["--d" as string]: "160ms" }}>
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
