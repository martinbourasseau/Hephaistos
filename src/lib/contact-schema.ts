/**
 * Schéma partagé (client + serveur) du formulaire de qualification.
 * La validation serveur fait foi ; la validation client n'est qu'un confort.
 */

export const projectTypes = [
  { value: "automatisation", label: "Automatisation & ingénierie numérique" },
  { value: "video", label: "Production vidéo" },
  { value: "design", label: "Design graphique" },
] as const;

export type ProjectType = (typeof projectTypes)[number]["value"];

export const goals = [
  { value: "gagner-du-temps", label: "Gagner du temps sur des tâches répétitives" },
  { value: "connecter-outils", label: "Connecter mes outils entre eux" },
  { value: "suivi-commercial", label: "Mieux suivre mes demandes et mes clients" },
  { value: "piloter", label: "Mieux piloter mon activité" },
  { value: "communiquer", label: "Communiquer avec des vidéos ou des visuels" },
  { value: "autre", label: "Autre objectif" },
] as const;

export type Goal = (typeof goals)[number]["value"];

export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  type: ProjectType;
  need: string;
  goal: Goal;
  /** champ piège, doit rester vide */
  fax: string;
  /** horodatage d'ouverture du formulaire (ms) */
  startedAt: number;
};

export type Field = "name" | "company" | "email" | "type" | "need" | "goal";
export const fields: Field[] = ["name", "company", "email", "type", "need", "goal"];

export const limits = { name: 120, company: 160, email: 200, need: 4000 };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max * 2) : "");

export function coerce(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  return {
    name: str(b.name, limits.name),
    company: str(b.company, limits.company),
    email: str(b.email, limits.email),
    type: str(b.type, 40) as ProjectType,
    need: str(b.need, limits.need),
    goal: str(b.goal, 40) as Goal,
    fax: str(b.fax, 200),
    startedAt: typeof b.startedAt === "number" ? b.startedAt : 0,
  };
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

export function validate(p: Pick<ContactPayload, Field>): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  const name = p.name.trim();
  if (name.length < 2) e.name = "Indiquez votre nom.";
  else if (name.length > limits.name) e.name = "Ce nom est trop long.";
  const company = p.company.trim();
  if (company.length < 2) e.company = "Indiquez le nom de votre entreprise.";
  else if (company.length > limits.company) e.company = "Ce nom est trop long.";
  const email = p.email.trim();
  if (!EMAIL.test(email) || email.length > limits.email) e.email = "Indiquez une adresse e-mail valide.";
  if (!projectTypes.some((t) => t.value === p.type)) e.type = "Choisissez un type de projet.";
  const need = p.need.trim();
  if (need.length < 20) e.need = "Décrivez votre besoin en quelques phrases (20 caractères minimum).";
  else if (need.length > limits.need) e.need = `Votre description dépasse ${limits.need} caractères.`;
  if (!goals.some((g) => g.value === p.goal)) e.goal = "Choisissez l’objectif recherché.";
  return e;
}

export const typeLabel = (v: string) => projectTypes.find((t) => t.value === v)?.label ?? v;
export const goalLabel = (v: string) => goals.find((g) => g.value === v)?.label ?? v;
