import { ecosystem, method } from "@/content/site";
import { Meander, SalleHead } from "../Salle";
import { Plate } from "../Plate";
import { RealisationsTabs } from "./Realisations";
import { ContactForm } from "./ContactForm";

export function Sommaire() {
  return (
    <section id="sommaire" className="sommaire" aria-label="Sommaire">
      <div className="wrap" data-reveal>
        <Plate id="sommaire-plaque" />
      </div>
    </section>
  );
}

export function Realisations() {
  return (
    <section id="realisations" className="salle" aria-labelledby="realisations-t">
      <div className="wrap">
        <SalleHead
          id="realisations-t"
          num="IV"
          label="Nos réalisations"
          title={<>Des projets réellement menés.</>}
          intro={<p style={{ margin: 0 }}>Les captures proviennent des sites en ligne. Aucun témoignage ni résultat n&apos;est inventé : seulement le besoin, l&apos;intervention et le livrable.</p>}
        />
        <div data-reveal style={{ ["--d" as string]: "160ms" }}>
          <RealisationsTabs />
        </div>
      </div>
    </section>
  );
}

export function Methode() {
  return (
    <section id="methode" className="salle" aria-labelledby="methode-t" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div style={{ marginBottom: "clamp(72px, 10vw, 136px)" }}>
          <Meander />
        </div>
        <SalleHead
          id="methode-t"
          num="V"
          label="Notre méthode"
          title={<>Une démarche structurée, de l&apos;analyse à l&apos;amélioration continue.</>}
          intro={<p style={{ margin: 0 }}>Chaque projet suit les mêmes quatre étapes. Vous savez toujours où nous en sommes et ce qui vient ensuite.</p>}
        />
        <ol className="method">
          <svg className="method-line" data-draw viewBox="0 0 1000 2" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" y1="1" x2="1000" y2="1" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          {method.map((m, i) => (
            <li key={m.num} data-reveal style={{ ["--d" as string]: `${i * 140}ms` }}>
              <span className="medal" aria-hidden="true">
                <span>{["I", "II", "III", "IV"][i]}</span>
              </span>
              <h3>
                <span className="sr-only">Étape {i + 1} : </span>
                {m.title}
              </h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Ecosysteme() {
  return (
    <section id="ecosysteme" className="salle atelier" aria-labelledby="ecosysteme-t">
      <div className="wrap">
        <SalleHead
          id="ecosysteme-t"
          num="VI"
          label="L’écosystème"
          title={<>Un pôle du Groupe BOURASSEAU.</>}
          intro={<p style={{ margin: 0 }}>Chaque activité du groupe porte le nom d&apos;une figure grecque et garde sa spécialité. Ensemble, elles couvrent tout le parcours numérique d&apos;une entreprise.</p>}
        />
        <ul className="eco" style={{ listStyle: "none", margin: 0, padding: 0 }} data-reveal>
          {ecosystem.map((e) =>
            e.current ? (
              <li key={e.name} className="eco-item eco-current" aria-current="page">
                <span className="role">{e.role}</span>
                <h3 className="eco-name">{e.name}</h3>
                <p>{e.text}</p>
                <span className="go">● Vous êtes ici</span>
              </li>
            ) : (
              <li key={e.name} style={{ display: "contents" }}>
                <a className="eco-item" href={e.url} target="_blank" rel="noopener">
                  <span className="role">{e.role}</span>
                  <h3 className="eco-name">{e.name}</h3>
                  <p>{e.text}</p>
                  <span className="go">
                    {e.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (nouvel onglet)</span>
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="salle" aria-labelledby="contact-t">
      <div className="wrap contact-grid">
        <div className="contact-aside">
          <p className="eyebrow salle-num" data-reveal>
            VII — Contact
          </p>
          <h2 id="contact-t" className="display salle-title" data-reveal style={{ ["--d" as string]: "120ms" }}>
            Présentez-nous votre projet.
          </h2>
          <p className="lead" data-reveal style={{ ["--d" as string]: "240ms" }}>
            Décrivez ce qui vous prend du temps ou ce que vous aimeriez construire. Quelques lignes suffisent pour commencer.
          </p>
          <ol className="next-steps" data-reveal style={{ ["--d" as string]: "320ms" }}>
            <li>Nous lisons votre demande avec attention.</li>
            <li>Nous revenons vers vous pour un premier échange sur vos besoins et vos outils.</li>
            <li>Si le projet nous correspond, nous vous proposons une approche adaptée.</li>
          </ol>
        </div>
        <div data-reveal style={{ ["--d" as string]: "200ms" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
