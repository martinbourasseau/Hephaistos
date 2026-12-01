import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { indexable } from "@/lib/env";

const fields: { label: string; value: string | null }[] = [
  { label: "Éditeur du site", value: site.legal.publisher },
  { label: "Statut", value: site.legal.status },
  { label: "SIRET", value: site.legal.siret },
  { label: "Adresse", value: site.legal.address },
  { label: "Hébergement", value: site.legal.host },
];

const complete = fields.every((f) => f.value);

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Héphaïstos, pôle du Groupe BOURASSEAU.",
  alternates: { canonical: "/mentions-legales" },
  // Tant que les informations ne sont pas complètes, la page n'est pas indexée.
  robots: complete && indexable ? { index: true, follow: true } : { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <div className="page">
      <article className="legal wrap">
        <p className="eyebrow">Informations légales</p>
        <h1 className="display">Mentions légales</h1>
        <dl style={{ margin: 0 }}>
          {fields.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd className={f.value ? undefined : "missing"}>{f.value ?? "Information en cours de publication."}</dd>
            </div>
          ))}
        </dl>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes, la direction artistique, les illustrations et le code de ce site sont la propriété de leur auteur. Les sites et marques des projets
          présentés restent la propriété de leurs titulaires.
        </p>
        <h2>Données personnelles et cookies</h2>
        <p>
          Le site ne dépose pas de cookie de mesure d&apos;audience ni de cookie publicitaire. Le traitement des données transmises par le formulaire est
          décrit dans la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
      </article>
    </div>
  );
}
