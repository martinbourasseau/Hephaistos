/**
 * Limitation de débit partagée entre instances serverless.
 *
 * Stockage : Upstash Redis via son API REST (aucune dépendance npm).
 * Variables reconnues — celles qu'ajoute l'intégration Vercel « Upstash
 * Redis » (Storage) ou leurs équivalents Upstash :
 *   KV_REST_API_URL / KV_REST_API_TOKEN
 *   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
 *   RATE_LIMIT_SALT (facultatif) : sel du hachage des identifiants
 *
 * Sans ces variables, ou si Redis ne répond pas, repli sur une limite en
 * mémoire par instance (un frein, pas une garantie) : le formulaire reste
 * utilisable.
 *
 * Les identifiants (adresse IP, e-mail) ne sont jamais stockés en clair :
 * seule une empreinte SHA-256 salée sert de clé, avec expiration.
 */
import { createHash } from "node:crypto";

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const salt = process.env.RATE_LIMIT_SALT ?? "hephaistos/contact";

export const sharedStoreConfigured = Boolean(url && token);

export function fingerprint(value: string) {
  return createHash("sha256").update(`${salt}:${value.trim().toLowerCase()}`).digest("hex").slice(0, 40);
}

type Cmd = (string | number)[];

async function redis(commands: Cmd[]): Promise<unknown[] | null> {
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(2_500),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const out = (await res.json()) as { result?: unknown; error?: string }[];
    if (out.some((r) => r.error)) throw new Error("commande refusée");
    return out.map((r) => r.result);
  } catch (err) {
    console.error("[rate-limit] stockage partagé indisponible, repli mémoire :", err instanceof Error ? err.message : "inconnu");
    return null;
  }
}

/* ── repli mémoire ─────────────────────────────────────────────── */
const mem = new Map<string, { n: number; until: number }>();

function memIncr(key: string, windowSec: number) {
  const now = Date.now();
  const cur = mem.get(key);
  const next = !cur || cur.until < now ? { n: 1, until: now + windowSec * 1000 } : { n: cur.n + 1, until: cur.until };
  mem.set(key, next);
  if (mem.size > 5_000) for (const [k, v] of mem) if (v.until < now) mem.delete(k);
  return next.n;
}

function memSetNx(key: string, windowSec: number) {
  const now = Date.now();
  const cur = mem.get(key);
  if (cur && cur.until > now) return false;
  mem.set(key, { n: 1, until: now + windowSec * 1000 });
  return true;
}

/* ── API ───────────────────────────────────────────────────────── */

export type Limit = { key: string; max: number; windowSec: number };

/**
 * Incrémente chaque compteur (fenêtre fixe) et indique si l'un d'eux
 * dépasse son plafond.
 */
export async function overLimit(limits: Limit[]): Promise<boolean> {
  const cmds: Cmd[] = limits.flatMap((l) => [
    ["INCR", `rl:${l.key}`],
    ["EXPIRE", `rl:${l.key}`, l.windowSec, "NX"],
  ]);
  const out = await redis(cmds);
  const counts = out ? limits.map((_, i) => Number(out[i * 2])) : limits.map((l) => memIncr(`rl:${l.key}`, l.windowSec));
  return limits.some((l, i) => counts[i] > l.max);
}

/**
 * Réserve une empreinte de soumission pour `windowSec` secondes.
 * Renvoie false si la même demande a déjà été reçue (double envoi).
 */
export async function claimOnce(key: string, windowSec: number): Promise<boolean> {
  const out = await redis([["SET", `dup:${key}`, "1", "NX", "EX", windowSec]]);
  if (out) return out[0] === "OK";
  return memSetNx(`dup:${key}`, windowSec);
}

/** Libère une empreinte (envoi échoué : l'utilisateur doit pouvoir réessayer). */
export async function release(key: string) {
  const out = await redis([["DEL", `dup:${key}`]]);
  if (!out) mem.delete(`dup:${key}`);
}
