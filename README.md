# Héphaïstos

Site indépendant d'Héphaïstos, pôle du Groupe BOURASSEAU : automatisation et ingénierie numérique, avec la production vidéo et le design graphique en complément.

Promesse : « Les idées prennent forme. Les systèmes prennent vie. »

## Stack

Next.js 16 (App Router), React 19, TypeScript. Aucune bibliothèque d'animation : CSS, IntersectionObserver et un shader WebGL de quelques lignes pour le foyer du hero. Polices auto-hébergées (Marcellus, Manrope, IBM Plex Mono).

```bash
npm install
npm run dev        # http://localhost:3004
npm run build && npm start
npm run typecheck && npm run lint
```

## Structure

- `src/content/site.ts` : tout le contenu éditorial (sections, expertises, réalisations, écosystème). Aucune donnée inventée.
- `src/components/hero/` : la scène de la forge (calques de parallaxe, foyer WebGL, caméra).
- `src/components/sections/` : sections II à VII, dont la démonstration interactive (`AtelierDemo.tsx`) et le formulaire (`ContactForm.tsx`).
- `src/app/api/contact/route.ts` : envoi des demandes via Resend, reprise de l'infrastructure du site du groupe.
- `public/realisations/` : captures réelles des sites du groupe, générées depuis le code en production.

## Formulaire

Variables Vercel : voir `.env.example`. Sans `EMAIL_API_KEY` et `EMAIL_FROM`, la route répond 503 et le formulaire affiche une erreur explicite (jamais de fausse confirmation). Aucun accusé de réception automatique.

## Indexation

Seul l'environnement de production Vercel est indexable ; les previews et le local sont en `noindex`.

## À compléter

- Mentions légales : statut, SIRET, adresse (`site.legal` dans `src/content/site.ts`).
- Réalisation Sweetick : visuels à fournir.
