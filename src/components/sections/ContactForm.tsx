"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { goals, limits, projectTypes, validate, type Field } from "@/lib/contact-schema";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok"; ref: string } | { kind: "error"; message: string };

const errorMessages: Record<string, string> = {
  rate_limited: "Trop de demandes ont été envoyées récemment. Merci de réessayer un peu plus tard.",
  duplicate: "Cette demande vient déjà d’être transmise. Inutile de la renvoyer.",
  not_configured: "L’envoi n’est pas encore activé sur cette version du site. Votre demande n’a pas été transmise.",
  send_failed: "L’envoi a échoué. Votre demande n’a pas été transmise : merci de réessayer dans un instant.",
  rejected: "La demande n’a pas pu être validée. Merci de réessayer dans quelques secondes.",
};

const typeTags: Record<string, string> = {
  automatisation: "Activité principale",
  video: "Complémentaire",
  design: "Complémentaire",
};

export function ContactForm() {
  const [values, setValues] = useState({ name: "", company: "", email: "", type: "automatisation", need: "", goal: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef(0);
  const doneRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.kind === "ok") doneRef.current?.focus();
  }, [status]);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k as Field]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    const fax = (new FormData(e.currentTarget).get("fax") as string) ?? "";
    const errs = validate(values as never);
    setErrors(errs);
    const first = (Object.keys(errs) as Field[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, fax, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; fields?: Partial<Record<Field, string>> };
      if (res.ok && data.ok) {
        setStatus({ kind: "ok", ref: data.reference ?? "" });
        return;
      }
      if (data.error === "validation" && data.fields) {
        setErrors(data.fields);
        setStatus({ kind: "idle" });
        return;
      }
      setStatus({ kind: "error", message: errorMessages[data.error ?? ""] ?? "Une erreur est survenue. Votre demande n’a pas été transmise." });
    } catch {
      setStatus({ kind: "error", message: "Connexion impossible. Votre demande n’a pas été transmise : vérifiez votre connexion et réessayez." });
    }
  };

  if (status.kind === "ok") {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <span className="mono" style={{ color: "var(--bronze-clair)" }}>
          Demande transmise
        </span>
        <p className="display" style={{ fontSize: 32 }}>
          Merci, votre projet est entre de bonnes mains.
        </p>
        <p className="lead">Nous lisons votre demande et revenons vers vous à l’adresse indiquée pour un premier échange.</p>
        {status.ref ? <p className="mono muted">Référence · {status.ref}</p> : null}
      </div>
    );
  }

  const err = (k: Field) =>
    errors[k] ? (
      <p className="err" id={`${k}-err`}>
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: Field) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form ref={formRef} className="form" onSubmit={submit} noValidate aria-label="Formulaire de qualification de projet">
      <fieldset className="field">
        <legend>
          Type de projet <span className="req">*</span>
        </legend>
        <div className="types" style={{ marginTop: 8 }}>
          {projectTypes.map((t) => (
            <label key={t.value} className="type">
              <input type="radio" name="type" value={t.value} checked={values.type === t.value} onChange={set("type")} />
              <span className="check" aria-hidden="true" />
              <span className="tk">{typeTags[t.value]}</span>
              <span className="tt">{t.label}</span>
            </label>
          ))}
        </div>
        {err("type")}
      </fieldset>

      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">
            Nom <span className="req">*</span>
          </label>
          <input id="f-name" name="name" className="input" autoComplete="name" maxLength={limits.name} value={values.name} onChange={set("name")} {...aria("name")} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="f-company">
            Entreprise <span className="req">*</span>
          </label>
          <input id="f-company" name="company" className="input" autoComplete="organization" maxLength={limits.company} value={values.company} onChange={set("company")} {...aria("company")} />
          {err("company")}
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-email">
          Adresse e-mail <span className="req">*</span>
        </label>
        <input id="f-email" name="email" type="email" inputMode="email" className="input" autoComplete="email" maxLength={limits.email} value={values.email} onChange={set("email")} {...aria("email")} />
        {err("email")}
      </div>

      <div className="field">
        <label htmlFor="f-need">
          Description du besoin <span className="req">*</span>
        </label>
        <textarea
          id="f-need"
          name="need"
          className="input"
          maxLength={limits.need}
          placeholder="Par exemple : nous ressaisissons chaque devis accepté dans deux outils différents."
          value={values.need}
          onChange={set("need")}
          {...aria("need")}
        />
        <p className="hint">
          <span>Quelques phrases suffisent.</span>
          <span aria-hidden="true">
            {values.need.length} / {limits.need}
          </span>
        </p>
        {err("need")}
      </div>

      <div className="field">
        <label htmlFor="f-goal">
          Objectif recherché <span className="req">*</span>
        </label>
        <select id="f-goal" name="goal" className="input" value={values.goal} onChange={set("goal")} {...aria("goal")}>
          <option value="" disabled>
            Choisissez un objectif
          </option>
          {goals.map((g) => (
            <option key={g.value} value={g.value}>
              {g.label}
            </option>
          ))}
        </select>
        {err("goal")}
      </div>

      <div className="trap" aria-hidden="true">
        <label htmlFor="f-fax">Ne pas remplir</label>
        <input id="f-fax" name="fax" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "error" ? (
        <p className="status status-err" role="alert">
          {status.message}
        </p>
      ) : null}

      <div className="form-foot">
        <p className="privacy" style={{ margin: 0 }}>
          Vos informations servent uniquement à répondre à votre demande. <Link href="/confidentialite">Politique de confidentialité</Link>.
        </p>
        <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"} aria-busy={status.kind === "sending"}>
          {status.kind === "sending" ? "Envoi en cours…" : "Envoyer ma demande"} <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
