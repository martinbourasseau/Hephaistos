import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { indexable } from "@/lib/env";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Données collectées par le formulaire de contact d’Héphaïstos, finalités, destinataires, durée de conservation et droits.",
  alternates: { canonical: "/confidentialite" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

/** Décrit uniquement les traitements réels du site (formulaire de contact). */
export default function Confidentialite() {
  return (
    <div className="page">
      <article className="legal wrap">
        <p className="eyebrow">Informations légales</p>
        <h1 className="display">Politique de confidentialité</h1>
        <p className="lead">
          Ce site ne collecte des données personnelles que lorsque vous remplissez le formulaire de présentation de projet. Cette page explique
          lesquelles, pourquoi, qui les reçoit et combien de temps elles sont conservées.
        </p>

        <h2>Responsable du traitement</h2>
        <p>{site.legal.publisher} (voir les mentions légales).</p>

        <h2>Données collectées</h2>
        <p>Uniquement celles que vous saisissez dans le formulaire : nom, entreprise, adresse e-mail, type de projet, description du besoin et objectif recherché.</p>
        <p>
          Pour limiter les abus, le serveur calcule une empreinte chiffrée (non réversible) de votre adresse IP et de votre adresse e-mail. Ces empreintes
          servent uniquement à compter les envois et sont effacées automatiquement après 24 heures au plus. L&apos;adresse IP elle-même n&apos;est pas
          enregistrée par le formulaire.
        </p>

        <h2>Finalités et base légale</h2>
        <p>
          Vos données servent exclusivement à étudier votre demande et à vous répondre. Le traitement repose sur les mesures précontractuelles prises à
          votre demande. Elles ne sont ni revendues, ni utilisées pour de la prospection sans votre accord, ni pour du profilage. Aucun e-mail automatique
          ne vous est envoyé.
        </p>

        <h2>Destinataires et sous-traitants</h2>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> — hébergement du site et exécution du serveur qui reçoit le formulaire.
          </li>
          <li>
            <strong>Resend</strong> — service d&apos;envoi qui achemine votre demande par e-mail jusqu&apos;à la boîte de réception du groupe.
          </li>
          <li>
            <strong>Google (Gmail)</strong> — messagerie sur laquelle la demande est reçue et conservée.
          </li>
          <li>
            <strong>Upstash</strong> — le cas échéant, stockage temporaire des empreintes anti-abus décrites ci-dessus.
          </li>
        </ul>
        <p>
          Certains de ces prestataires sont établis aux États-Unis. Les transferts s&apos;appuient sur les garanties prévues par le RGPD (clauses
          contractuelles types de la Commission européenne ou cadre de protection des données UE–États-Unis).
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Les échanges liés à une demande sont conservés au plus trois ans après le dernier contact, puis supprimés, sauf si une relation contractuelle
          s&apos;établit (les documents sont alors conservés pendant les durées légales applicables).
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité de vos données.
          Pour les exercer, répondez à l&apos;e-mail que vous avez reçu de notre part ou adressez votre demande via le <Link href="/#contact">formulaire de
          contact</Link>. Une réponse vous est apportée dans un délai d&apos;un mois. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
        </p>

        <h2>Cookies et traceurs</h2>
        <p>Ce site ne dépose aucun cookie publicitaire ni de mesure d&apos;audience et n&apos;intègre aucun service tiers de suivi.</p>
      </article>
    </div>
  );
}
