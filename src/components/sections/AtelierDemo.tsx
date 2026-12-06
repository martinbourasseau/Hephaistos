"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * III — L'Atelier : démonstration illustrative d'un workflow commercial.
 * Tout est simulé dans le navigateur : données fictives, aucun envoi,
 * aucune connexion, aucun appel d'API.
 */

type KV = { k: string; v: string };
type Step = { roman: string; title: string; packet: string; action: string; plain: string; input: KV[]; output: KV[] };

const STEPS: Step[] = [
  {
    roman: "I",
    title: "Demande reçue",
    packet: "",
    action: "La demande du formulaire est captée.",
    plain: "Un visiteur remplit le formulaire du site. Rien n’est ressaisi : les informations sont lues telles qu’elles ont été écrites.",
    input: [
      { k: "Nom", v: "Claire Exemple" },
      { k: "Entreprise", v: "Atelier Fictif" },
      { k: "Besoin", v: "Devis ressaisis deux fois" },
    ],
    output: [
      { k: "Demande", v: "complète" },
      { k: "Source", v: "formulaire du site" },
    ],
  },
  {
    roman: "II",
    title: "Qualification automatique",
    packet: "demande",
    action: "La demande est triée selon des règles claires.",
    plain: "Le besoin décrit est rapproché d’un type de projet et d’un niveau de priorité, comme le ferait un commercial attentif.",
    input: [
      { k: "Besoin", v: "Devis ressaisis deux fois" },
      { k: "Taille", v: "12 personnes" },
    ],
    output: [
      { k: "Type", v: "Automatisation" },
      { k: "Priorité", v: "Sous 48 h" },
      { k: "Processus", v: "Devis → facture" },
    ],
  },
  {
    roman: "III",
    title: "Fiche client créée",
    packet: "qualification",
    action: "Une fiche client est créée, déjà remplie.",
    plain: "Plus de copier-coller entre l’e-mail et l’outil de suivi : la fiche réunit l’historique complet de la demande.",
    input: [
      { k: "Type", v: "Automatisation" },
      { k: "Priorité", v: "Sous 48 h" },
    ],
    output: [
      { k: "Fiche", v: "Atelier Fictif" },
      { k: "Étape", v: "Premier échange" },
      { k: "Historique", v: "3 événements" },
    ],
  },
  {
    roman: "IV",
    title: "Notification préparée",
    packet: "fiche",
    action: "Un message interne est rédigé pour l’équipe.",
    plain: "La bonne personne reçoit le résumé utile. Dans cette démonstration, le message est seulement préparé : il n’est jamais envoyé.",
    input: [
      { k: "Fiche", v: "Atelier Fictif" },
      { k: "Priorité", v: "Sous 48 h" },
    ],
    output: [
      { k: "Destinataire", v: "Équipe commerciale" },
      { k: "Objet", v: "Nouvelle demande" },
      { k: "Envoi", v: "simulé" },
    ],
  },
  {
    roman: "V",
    title: "Suivi planifié",
    packet: "notification",
    action: "La relance est planifiée automatiquement.",
    plain: "Sans réponse dans le délai prévu, une relance est proposée. Aucune demande ne tombe dans l’oubli.",
    input: [
      { k: "Fiche", v: "Atelier Fictif" },
      { k: "Délai", v: "48 h" },
    ],
    output: [
      { k: "Relance", v: "J+2 sans réponse" },
      { k: "Responsable", v: "Équipe commerciale" },
      { k: "Statut", v: "Suivi actif" },
    ],
  },
];

const AUTO_MS = 3600;

export function AtelierDemo() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);
  const [travel, setTravel] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const go = useCallback(
    (i: number) => {
      const next = Math.min(Math.max(i, 0), STEPS.length - 1);
      if (next === step + 1) setTravel(next);
      setStep(next);
    },
    [step],
  );

  // lecture automatique une fois la démonstration à l'écran, tant que le visiteur n'a pas pris la main
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!touched.current) setAuto(e.isIntersecting);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => {
      if (step >= STEPS.length - 1) {
        setAuto(false);
        return;
      }
      go(step + 1);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [auto, step, go]);

  useEffect(() => {
    if (travel === null) return;
    const id = window.setTimeout(() => setTravel(null), 950);
    return () => window.clearTimeout(id);
  }, [travel]);

  const manual = (fn: () => void) => () => {
    touched.current = true;
    setAuto(false);
    fn();
  };

  // la lecture automatique s'arrête dès que le visiteur survole ou parcourt la démonstration
  const hold = () => {
    if (auto) {
      touched.current = true;
      setAuto(false);
    }
  };

  const cur = STEPS[step];

  return (
    <div className="demo" ref={rootRef} onPointerEnter={hold} onFocus={hold}>
      <div className="demo-bar">
        <div className="demo-id">
          <i aria-hidden="true" />
          <span>Workflow commercial</span>
        </div>
        <span className="mono" aria-live="off">
          Étape {step + 1} sur {STEPS.length}
        </span>
        <div className="demo-ctrl">
          <button type="button" onClick={manual(() => go(step - 1))} disabled={step === 0}>
            Précédent
          </button>
          <button type="button" className="go" onClick={manual(() => go(step + 1))} disabled={step === STEPS.length - 1}>
            Étape suivante
          </button>
          <button
            type="button"
            className="sq"
            onClick={() => {
              touched.current = true;
              if (step === STEPS.length - 1) {
                setStep(0);
                setAuto(true);
              } else setAuto((a) => !a);
            }}
            aria-label={auto ? "Mettre en pause la lecture automatique" : step === STEPS.length - 1 ? "Rejouer depuis le début" : "Lancer la lecture automatique"}
          >
            {auto ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <rect x="2" y="1" width="3.5" height="12" />
                <rect x="8.5" y="1" width="3.5" height="12" />
              </svg>
            ) : step === STEPS.length - 1 ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M3 8a5 5 0 1 0 1.5-3.6M3 2v3h3" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M3 1.5v11l9-5.5z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <ol className="flow" aria-label="Étapes du workflow">
        {STEPS.map((s, i) => {
          const state = i < step ? "done" : i === step ? "on" : "todo";
          return (
            <li key={s.roman}>
              {i > 0 ? (
                <span className={`link${i <= step ? " is-lit" : ""}${travel === i ? " is-travel" : ""}`} aria-hidden="true">
                  <span className="packet">{s.packet}</span>
                  <span className="spark" />
                </span>
              ) : null}
              <button type="button" className="node" data-state={state} aria-current={i === step ? "step" : undefined} onClick={manual(() => setStep(i))}>
                <span className="node-medal" aria-hidden="true">
                  {s.roman}
                </span>
                <span className="node-txt">
                  <span className="node-title">{s.title}</span>
                  <span className="node-state">{state === "done" ? "Terminé" : state === "on" ? "En cours" : "À venir"}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="panels" aria-live="polite">
        <div className="panel">
          <span className="panel-k">Données reçues</span>
          <div className="panel-swap" key={`in-${step}`}>
            {cur.input.map((d) => (
              <div className="kv" key={d.k}>
                <span className="k">{d.k}</span>
                <span className="v">{d.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel panel-act">
          <span className="panel-k">Action réalisée</span>
          <div className="panel-swap" key={`act-${step}`}>
            <p className="act-title">{cur.action}</p>
            <p className="act-text">{cur.plain}</p>
          </div>
        </div>
        <div className="panel">
          <span className="panel-k">Données transmises</span>
          <div className="panel-swap" key={`out-${step}`}>
            {cur.output.map((d) => (
              <div className="kv" key={d.k}>
                <span className="k">{d.k}</span>
                <span className="v">{d.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
