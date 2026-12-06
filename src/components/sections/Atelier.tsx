import { SalleHead } from "../Salle";
import { AtelierDemo } from "./AtelierDemo";

export function Atelier() {
  return (
    <section id="atelier" className="salle atelier" aria-labelledby="atelier-t">
      <div className="wrap">
        <SalleHead
          id="atelier-t"
          num="III"
          title={<>Une demande entrante, suivie de bout en bout, sans ressaisie.</>}
          intro={
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <p style={{ margin: 0 }}>
                À chaque étape, voyez ce que le système reçoit, ce qu&apos;il fait et ce qu&apos;il transmet.
              </p>
              <p className="illustrative">
                <strong>Démonstration illustrative</strong>
                <span>Les données sont fictives : aucun e-mail n&apos;est envoyé, aucun compte n&apos;est connecté, aucune API n&apos;est appelée.</span>
              </p>
            </div>
          }
        />
        <div data-reveal style={{ ["--d" as string]: "200ms" }}>
          <AtelierDemo />
        </div>
        <div className="demo-foot" data-reveal>
          <p style={{ margin: 0, maxWidth: 720 }}>
            Dans un projet réel, chaque étape se branche sur vos outils.
          </p>
          <a className="link-edito" href="#contact">
            Présenter mon projet
          </a>
        </div>
      </div>
    </section>
  );
}
