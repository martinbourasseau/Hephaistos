/**
 * Contenu éditorial d'Héphaïstos — source unique.
 * Règle : aucune référence, aucun chiffre, aucun témoignage inventé.
 */

export const site = {
  name: "Héphaïstos",
  group: "Groupe BOURASSEAU",
  groupUrl: "https://www.groupebourasseau.com",
  promise: ["Les idées prennent forme.", "Les systèmes prennent vie."] as const,
  subtitle:
    "Nous concevons des automatisations et des outils numériques sur mesure pour simplifier votre quotidien et transformer votre manière de travailler.",
  description:
    "Héphaïstos, pôle du Groupe BOURASSEAU, conçoit des automatisations, des workflows et des outils numériques sur mesure pour les entreprises, avec la production vidéo et le design graphique en complément.",
  contact: {
    /** Boîte de réception par défaut (la variable CONTACT_TO_EMAIL prime côté serveur). */
    inbox: "martin.bourasseau4@gmail.com",
  },
  legal: {
    publisher: "Martin Bourasseau — Groupe BOURASSEAU",
    status: null as string | null,
    siret: null as string | null,
    address: null as string | null,
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
};

export type SectionId = "forge" | "expertises" | "atelier" | "realisations" | "methode" | "ecosysteme" | "contact";

export const sections: { id: SectionId; num: string; title: string; hint: string }[] = [
  { id: "forge", num: "I", title: "La Forge", hint: "Promesse" },
  { id: "expertises", num: "II", title: "Expertises", hint: "Services" },
  { id: "atelier", num: "III", title: "L’Atelier", hint: "Démonstration" },
  { id: "realisations", num: "IV", title: "Réalisations", hint: "Projets" },
  { id: "methode", num: "V", title: "Méthode", hint: "4 étapes" },
  { id: "ecosysteme", num: "VI", title: "Écosystème", hint: "Groupe" },
  { id: "contact", num: "VII", title: "Contact", hint: "Votre projet" },
];

export const automation = {
  title: "Automatisation & ingénierie numérique",
  lead: "Nous identifions les tâches qui vous coûtent du temps, puis nous construisons les systèmes qui les prennent en charge — de façon fiable, lisible et adaptée à vos outils.",
  items: [
    { t: "Automatisation des tâches répétitives", d: "Saisies, copier-coller, relances, exports : ce qui se répète s’automatise." },
    { t: "Création de workflows", d: "Des enchaînements d’étapes clairs, déclenchés au bon moment." },
    { t: "Connexion entre logiciels", d: "Vos outils métiers échangent leurs données sans ressaisie." },
    { t: "Automatisation commerciale", d: "Demandes entrantes qualifiées, fiches créées, suivis planifiés." },
    { t: "Traitement des données", d: "Collecte, nettoyage, classement et circulation des informations." },
    { t: "Intégration de solutions IA", d: "Lecture de documents, tri, rédaction assistée, au cœur de vos processus." },
    { t: "Outils internes", d: "Des interfaces sur mesure pour vos équipes, simples à utiliser." },
    { t: "Tableaux de bord et pilotage", d: "Les bons indicateurs, réunis et à jour, pour décider." },
  ],
};

export const complementary = [
  {
    num: "02",
    title: "Production vidéo",
    lead: "Des vidéos qui expliquent, donnent envie et s’adaptent à chaque canal.",
    items: ["Montage vidéo", "Vidéos publicitaires", "Formats courts", "Contenus pour les réseaux sociaux", "Motion design et habillage"],
  },
  {
    num: "03",
    title: "Design graphique",
    lead: "Une identité cohérente, du logo jusqu’aux supports du quotidien.",
    items: ["Identité visuelle", "Direction artistique", "Supports de communication", "Créations graphiques", "Univers de marque"],
  },
];

export const method = [
  { num: "01", title: "Comprendre", text: "Nous analysons vos besoins, vos outils et vos processus actuels pour repérer ce qui mérite d’être simplifié." },
  { num: "02", title: "Concevoir", text: "Nous définissons une solution adaptée : étapes, outils connectés, règles, et ce que chacun verra au quotidien." },
  { num: "03", title: "Développer", text: "Nous construisons et intégrons les outils, puis nous les testons sur des cas réels avant la mise en service." },
  { num: "04", title: "Optimiser", text: "Nous accompagnons la prise en main, ajustons selon l’usage et faisons évoluer le système avec vous." },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  context: string;
  need: string;
  work: string;
  deliverable: string;
  url?: string;
  /** Captures réelles, générées depuis le code en production. */
  shots?: { desktop: string; tablet: string; mobile: string };
  pending?: boolean;
};

export const projects: Project[] = [
  {
    id: "groupe",
    title: "Groupe BOURASSEAU",
    kind: "Écosystème digital",
    context: "Le groupe réunit plusieurs activités numériques, chacune portée par une figure mythologique.",
    need: "Un portail central capable de présenter l’ensemble et de renvoyer vers chaque pôle sans brouiller les spécialités.",
    work: "Conception et développement du portail, de sa direction artistique, des parcours vers les sites spécialisés et du formulaire de qualification.",
    deliverable: "Site de production — groupebourasseau.com",
    url: "https://www.groupebourasseau.com",
    shots: { desktop: "/realisations/groupe-desktop.webp", tablet: "/realisations/groupe-tablet.webp", mobile: "/realisations/groupe-mobile.webp" },
  },
  {
    id: "athena",
    title: "Athéna",
    kind: "Site — agents IA",
    context: "Le pôle du groupe consacré à la conception d’agents IA sur mesure.",
    need: "Expliquer clairement ce qu’est un agent IA et donner envie de décrire un projet.",
    work: "Direction artistique propre, scénarios illustratifs étiquetés comme tels, parcours de contact qualifié.",
    deliverable: "Site indépendant",
    url: "https://athena-agents-ia.vercel.app",
    shots: { desktop: "/realisations/athena-desktop.webp", tablet: "/realisations/athena-tablet.webp", mobile: "/realisations/athena-mobile.webp" },
  },
  {
    id: "apollon",
    title: "Apollon",
    kind: "Site — création web",
    context: "Le pôle du groupe dédié aux sites web et aux expériences numériques.",
    need: "Une vitrine immersive qui démontre par l’exemple le savoir-faire en création web.",
    work: "Expérience scénarisée en scènes successives, sommaire encadré, animations au défilement, maquettes sur trois écrans.",
    deliverable: "Site indépendant",
    url: "https://apollon-chi.vercel.app",
    shots: { desktop: "/realisations/apollon-desktop.webp", tablet: "/realisations/apollon-tablet.webp", mobile: "/realisations/apollon-mobile.webp" },
  },
  {
    id: "hermes",
    title: "Hermès",
    kind: "Site — SEO & GEO",
    context: "Le pôle du groupe consacré au référencement naturel et à la visibilité dans les réponses des IA.",
    need: "Présenter le SEO et le GEO de façon accessible, avec une identité distincte des autres pôles.",
    work: "Direction artistique crème et bleu nuit, mise en scène au défilement, structure pensée pour le référencement.",
    deliverable: "Site indépendant",
    url: "https://hermes-omega-eight.vercel.app",
    shots: { desktop: "/realisations/hermes-desktop.webp", tablet: "/realisations/hermes-tablet.webp", mobile: "/realisations/hermes-mobile.webp" },
  },
  {
    id: "sweetick",
    title: "Sweetick",
    kind: "Vidéos marketing & TikTok Ads",
    context: "Production de contenus vidéo pour la marque Sweetick.",
    need: "Des vidéos marketing et publicitaires adaptées aux formats courts.",
    work: "Montage et déclinaison de vidéos pour les réseaux sociaux et la publicité TikTok.",
    deliverable: "Vidéos marketing",
    pending: true,
  },
];

export const ecosystem = [
  { name: "Atlas", role: "Groupe et portail central", text: "La maison mère qui réunit et relie toutes les activités.", url: "https://www.groupebourasseau.com", label: "groupebourasseau.com" },
  { name: "Athéna", role: "Intelligence artificielle et agents IA", text: "Des agents IA conçus sur mesure pour vos usages.", url: "https://athena-agents-ia.vercel.app", label: "Site Athéna" },
  { name: "Apollon", role: "Sites web et expériences numériques", text: "Des sites et des expériences qui marquent.", url: "https://apollon-chi.vercel.app", label: "Site Apollon" },
  { name: "Hermès", role: "SEO et GEO", text: "Être trouvé sur les moteurs et dans les réponses des IA.", url: "https://hermes-omega-eight.vercel.app", label: "Site Hermès" },
  { name: "Héphaïstos", role: "Automatisation, ingénierie et production créative", text: "La forge : systèmes, outils, vidéo et design.", current: true },
] as { name: string; role: string; text: string; url?: string; label?: string; current?: boolean }[];
