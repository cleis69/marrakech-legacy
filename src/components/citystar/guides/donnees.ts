import { absolue, entete } from "../seo";
import { contenuGuides } from "./contenu";
import { GUIDES, type LangueGuide } from "./slugs";
import { textesGuides } from "./textes";

const prefixe = (langue: LangueGuide) => (langue === "fr" ? "" : "/en");
export const cheminIndex = (langue: LangueGuide) => `${prefixe(langue)}/guides`;
export const cheminGuide = (langue: LangueGuide, slug: string) =>
  `${prefixe(langue)}/guides/${slug}`;

/** Le guide dont l'adresse est `slug` dans cette langue, ou rien. */
export const trouverGuide = (langue: LangueGuide, slug: string) =>
  GUIDES.find((g) => g[langue] === slug);

/** Balises de la page qui liste les guides. */
export function teteIndex(langue: LangueGuide) {
  const t = textesGuides[langue].index;
  const liste = contenuGuides[langue];
  return entete(langue, "guides", {
    titre: t.titre,
    description: t.description,
    traductions: { fr: cheminIndex("fr"), en: cheminIndex("en") },
    donnees: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: t.titre,
      description: t.description,
      url: absolue(cheminIndex(langue)),
      inLanguage: langue,
      hasPart: GUIDES.map((g) => ({
        "@type": "Article",
        headline: liste[g.cle].titre,
        url: absolue(cheminGuide(langue, g[langue])),
      })),
    },
  });
}

/** Balises d'un guide : titre, traductions, article et fil d'Ariane. */
export function teteGuide(langue: LangueGuide, slug: string) {
  const entree = trouverGuide(langue, slug) ?? GUIDES[0];
  const guide = contenuGuides[langue][entree.cle];
  const t = textesGuides[langue].article;
  const ici = absolue(cheminGuide(langue, entree[langue]));
  return entete(langue, `guides/${entree[langue]}`, {
    titre: guide.titre,
    description: guide.description,
    type: "article",
    traductions: {
      fr: cheminGuide("fr", entree.fr),
      en: cheminGuide("en", entree.en),
    },
    donnees: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          headline: guide.titre,
          description: guide.description,
          inLanguage: langue,
          url: ici,
          mainEntityOfPage: ici,
          image: absolue("/partage-citystar.jpg"),
          /* La suite du guide s'ouvre contre les coordonnées : balisage demandé par Google
             pour un contenu réservé, afin qu'il ne soit pas pris pour du texte caché. */
          isAccessibleForFree: false,
          hasPart: {
            "@type": "WebPageElement",
            isAccessibleForFree: false,
            cssSelector: ".gd-reserve",
          },
          dateModified: "2026-11-18",
          datePublished: "2026-11-18",
          author: { "@id": absolue("/#organisation") },
          publisher: { "@id": absolue("/#organisation") },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: t.accueil, item: absolue(langue === "fr" ? "/" : "/en") },
            { name: t.guides, item: absolue(cheminIndex(langue)) },
            { name: guide.court, item: ici },
          ].map((e, i) => ({ "@type": "ListItem", position: i + 1, ...e })),
        },
      ],
    },
  });
}
