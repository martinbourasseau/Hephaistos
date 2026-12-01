import { SalleHead } from "../Salle";
import { AtelierDemo } from "./AtelierDemo";

export function Atelier() {
  return (
    <section id="atelier" className="salle atelier" aria-labelledby="atelier-t">
      <div className="wrap">
        <SalleHead
          id="atelier-t"
          num="III"
          label="L’Atelier"
          title={<>Une demande entrante, suivie de bout en bout — sans ressaisie.</>}
          intro={
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <p style={{ margin: 0 }}>
                Suivez le parcours d&apos;une demande commerciale : à chaque étape, voyez ce qui arrive, ce que le système fait et ce qu&apos;il transmet à
                l&apos;étape suivante.
              </p>
              <p className="illustrative">
                <strong>DÉMONSTRATION ILLUSTRATIVE</strong>
                <span>Données fictives · aucun e-mail envoyé · aucun compte connecté · aucune API appelée.</span>
              </p>
            </div>
          }
        />
        <div data-reveal style={{ ["--d" as string]: "200ms" }}>
          <AtelierDemo />
        </div>
        <div className="demo-foot" data-reveal>
          <p style={{ margin: 0, maxWidth: 720 }}>
            Dans un projet réel, chaque étape se branche sur les outils que votre entreprise utilise déjà : messagerie, CRM, tableur, logiciel de
            facturation.
          </p>
          <a className="link-edito" href="#contact">
            Présenter mon projet <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
