/**
 * Réception des demandes de projet (section VII — Contact).
 *
 * Reprend l'infrastructure et les protections du site du Groupe BOURASSEAU
 * (dépôt groupe-bourrasso, src/app/api/contact/route.ts) : envoi par l'API
 * Resend depuis le serveur uniquement, jamais depuis le navigateur.
 *
 * Variables d'environnement Vercel (jamais dans le dépôt) :
 *   EMAIL_API_KEY     clé API Resend (secrète)
 *   EMAIL_FROM        expéditeur vérifié chez Resend, ex. « Héphaïstos <contact@groupebourasseau.com> »
 *   CONTACT_TO_EMAIL  adresse qui reçoit les demandes (repli : site.contact.inbox)
 *   EMAIL_PROVIDER    optionnel ; seule la valeur « resend » est prise en charge
 *   KV_REST_API_URL / KV_REST_API_TOKEN (ou UPSTASH_REDIS_REST_*) : limitation partagée, facultative
 *
 * Sans configuration, la route répond 503 : le formulaire affiche une erreur
 * explicite, jamais une fausse confirmation. Aucun accusé de réception
 * automatique n'est envoyé au visiteur.
 *
 * Protections : origine, type de contenu, taille maximale, champ piège,
 * délai minimal de saisie, validation serveur complète, limites par IP et
 * par e-mail (empreintes hachées), blocage des doubles envois, clé
 * d'idempotence Resend, Reply-To réglé sur l'adresse du visiteur.
 */
import { NextResponse, type NextRequest } from "next/server";
import { coerce, goalLabel, typeLabel, validate, type ContactPayload } from "@/lib/contact-schema";
import { claimOnce, fingerprint, overLimit, release } from "@/lib/rate-limit";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 16_000;
const MIN_FILL_MS = 4_000;
const MAX_FILL_MS = 1000 * 60 * 60 * 6;
const IP_WINDOW = 10 * 60;
const IP_MAX = 5;
const IP_DAY_MAX = 20;
const EMAIL_WINDOW = 60 * 60;
const EMAIL_MAX = 3;
const DUP_WINDOW = 15 * 60;

const json = (body: Record<string, unknown>, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function render(p: ContactPayload, ref: string) {
  const rows: [string, string][] = [
    ["Type de projet", typeLabel(p.type)],
    ["Objectif recherché", goalLabel(p.goal)],
    ["Description du besoin", p.need.trim()],
    ["Nom", p.name.trim()],
    ["Entreprise", p.company.trim()],
    ["E-mail", p.email.trim()],
  ];
  const text = `Nouvelle demande Héphaïstos — ${ref}\n\n` + rows.map(([k, v]) => `${k} :\n${v}\n`).join("\n");
  const html =
    `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#1a1918">` +
    `<p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#8a6a43">Héphaïstos · nouvelle demande · ${esc(ref)}</p>` +
    `<table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:720px">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="vertical-align:top;width:180px;color:#6b665e;border-top:1px solid #e8e2d6">${esc(k)}</td>` +
          `<td style="border-top:1px solid #e8e2d6;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("") +
    `</table></div>`;
  return { text, html };
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  try {
    if (!origin || new URL(origin).host !== req.headers.get("host")) return json({ error: "forbidden" }, 403);
  } catch {
    return json({ error: "forbidden" }, 403);
  }
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "invalid" }, 415);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return json({ error: "too_large" }, 413);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "inconnu";
  const ipKey = fingerprint(ip);
  if (
    await overLimit([
      { key: `ip:${ipKey}`, max: IP_MAX, windowSec: IP_WINDOW },
      { key: `ipd:${ipKey}`, max: IP_DAY_MAX, windowSec: 24 * 60 * 60 },
    ])
  ) {
    return json({ error: "rate_limited" }, 429, { "Retry-After": String(IP_WINDOW) });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ error: "too_large" }, 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid" }, 400);
  }
  const p = coerce(body);
  if (!p) return json({ error: "invalid" }, 400);

  const elapsed = Date.now() - p.startedAt;
  if (p.fax || !p.startedAt || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) return json({ error: "rejected" }, 400);

  const errors = validate(p);
  if (Object.keys(errors).length) return json({ error: "validation", fields: errors }, 422);

  const emailKey = fingerprint(p.email);
  if (await overLimit([{ key: `email:${emailKey}`, max: EMAIL_MAX, windowSec: EMAIL_WINDOW }])) {
    return json({ error: "rate_limited" }, 429, { "Retry-After": String(EMAIL_WINDOW) });
  }

  const key = process.env.EMAIL_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.CONTACT_TO_EMAIL || site.contact.inbox;
  const provider = (process.env.EMAIL_PROVIDER ?? "resend").toLowerCase();
  if (!key || !from || !to || provider !== "resend") {
    console.error("[contact] envoi non configuré : EMAIL_API_KEY ou EMAIL_FROM manquant");
    return json({ error: "not_configured" }, 503);
  }

  const dupKey = fingerprint(`${p.email}|${p.company}|${p.need}`);
  if (!(await claimOnce(dupKey, DUP_WINDOW))) return json({ error: "duplicate" }, 409);

  const ref = `HE-${Date.now().toString(36).toUpperCase()}`;
  const { text, html } = render(p, ref);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `hephaistos-${dupKey}` },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: p.email.trim(),
        subject: `Héphaïstos — ${p.company.trim()} · ${typeLabel(p.type)}`.slice(0, 180),
        text,
        html,
        tags: [{ name: "source", value: "hephaistos" }],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] refus du service d'envoi", res.status);
      await release(dupKey);
      return json({ error: "send_failed" }, 502);
    }
  } catch (err) {
    console.error("[contact] échec de l'envoi", err instanceof Error ? err.name : "inconnu");
    await release(dupKey);
    return json({ error: "send_failed" }, 502);
  }

  return json({ ok: true, reference: ref });
}

export function GET() {
  return json({ error: "method_not_allowed" }, 405, { Allow: "POST" });
}
