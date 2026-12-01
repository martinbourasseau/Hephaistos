import { automation, complementary, site } from "@/content/site";
import { siteUrl } from "@/lib/env";

/** Données structurées : service professionnel rattaché au Groupe BOURASSEAU. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#hephaistos`,
        name: "Héphaïstos",
        url: siteUrl,
        description: site.description,
        slogan: site.promise.join(" "),
        areaServed: { "@type": "Country", name: "France" },
        parentOrganization: { "@type": "Organization", name: site.group, url: site.groupUrl },
        knowsAbout: ["Automatisation d’entreprise", "Automatisation des processus", "Intégration d’outils", "Workflows personnalisés", "Ingénierie numérique", "Production vidéo", "Design graphique"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Expertises",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: automation.title, description: automation.lead } },
            ...complementary.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.title, description: c.lead } })),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#site`,
        url: siteUrl,
        name: "Héphaïstos",
        inLanguage: "fr-FR",
        publisher: { "@id": `${siteUrl}/#hephaistos` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
