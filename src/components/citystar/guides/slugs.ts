/**
 * Adresses des guides pour acheteurs étrangers (18/11/2026), en français et en anglais seulement.
 * Sans import : `vite.config.ts` lit ce fichier pour construire chaque page à l'avance.
 */
export const GUIDES = [
  {
    cle: "acheter",
    fr: "acheter-un-bien-au-maroc-etranger",
    en: "buying-property-in-morocco-as-a-foreigner",
  },
  { cle: "surPlan", fr: "achat-sur-plan-maroc", en: "buying-off-plan-in-morocco" },
  {
    cle: "frais",
    fr: "frais-de-notaire-et-taxes-maroc",
    en: "property-purchase-costs-and-taxes-morocco",
  },
  { cle: "titre", fr: "titre-foncier-maroc", en: "title-deed-morocco" },
  {
    cle: "fonds",
    fr: "payer-depuis-l-etranger-et-rapatrier-ses-fonds",
    en: "paying-from-abroad-and-repatriating-funds",
  },
  {
    cle: "financement",
    fr: "credit-et-fiscalite-des-loyers-maroc",
    en: "mortgage-and-rental-income-tax-morocco",
  },
] as const;

export type CleGuide = (typeof GUIDES)[number]["cle"];

/** Les deux langues des guides. Les autres langues du site renvoient vers l'anglais. */
export const LANGUES_GUIDES = ["fr", "en"] as const;
export type LangueGuide = (typeof LANGUES_GUIDES)[number];

/** Toutes les adresses des guides, index compris, pour la construction des pages. */
export const cheminsGuides = () => [
  "/guides",
  "/en/guides",
  ...GUIDES.flatMap((g) => [`/guides/${g.fr}`, `/en/guides/${g.en}`]),
];
