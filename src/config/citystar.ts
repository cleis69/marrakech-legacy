/**
 * CITYSTAR — données chiffrées du projet.
 *
 * Toutes les valeurs numériques utilisées par le site vivent ici : aucun
 * composant ne doit contenir de chiffre en dur.
 *
 * Convention : une valeur non confirmée vaut `null` ou porte `confirme: false`,
 * avec le commentaire « ESPACE RÉSERVÉ ». Les outils affichent alors un état
 * neutre au lieu d'un chiffre inventé.
 */

export type Devise = "EUR" | "GBP" | "MAD" | "NOK";
/** Langues du site : le français à la racine, les autres sous /en, /es, /it, /nl, /no, /ar. */
export const LANGUES = ["fr", "en", "es", "it", "nl", "no", "ar"] as const;
export type Langue = (typeof LANGUES)[number];
export type TypeVilla = "A" | "B" | "C";

/** Valeur éventuellement en attente de confirmation. */
export type Hypothese<T> = { valeur: T | null; confirme: boolean };

/* ------------------------------------------------------------------ */
/* Programme                                                           */
/* ------------------------------------------------------------------ */

export const programme = {
  nombreVillas: 14,
  nombreTypes: 3,
  // Terrain de chaque villa, en m² : 2 000 m² pour les 14 villas (précisé par le client le 03/11/2026).
  terrainMaxM2: 2000,
  // Temps de trajet vers la place Jemaa el-Fna et l'aéroport de Marrakech (donné par le client le 12/10/2026 ; 35 auparavant).
  trajetMaxMinutes: 19,
  // Coordonnées du domaine reprises de la page REV du programme (09/10/2026), validées par le client.
  coordonnees: { latitude: 31.6436578, longitude: -7.8716987, confirme: true },
} as const;

// Surfaces plancher de la plaquette du promoteur, retenues par le client le 02/11/2026 (avant : A 585, B 536).
// Salles de bains comptées sur les plans des villas le 16/11/2026 : une par suite (A et B 5, C 4),
// sans le WC des invités ni celui de la chambre de service de la villa A.
export const villasChiffres: Record<
  TypeVilla,
  {
    surfaceConstruiteM2: number;
    terrainM2: number;
    suites: number;
    sallesDeBains: number;
    accessiblePmr: boolean;
  }
> = {
  A: {
    surfaceConstruiteM2: 546,
    terrainM2: 2000,
    suites: 5,
    sallesDeBains: 5,
    accessiblePmr: true,
  },
  B: {
    surfaceConstruiteM2: 565,
    terrainM2: 2000,
    suites: 5,
    sallesDeBains: 5,
    accessiblePmr: false,
  },
  C: {
    surfaceConstruiteM2: 525,
    terrainM2: 2000,
    suites: 4,
    sallesDeBains: 4,
    accessiblePmr: false,
  },
};

/** Plus petite et plus grande valeur d'une caractéristique sur les trois villas (fiche de la page d'atterrissage). */
export function fourchetteVillas(
  cle: "surfaceConstruiteM2" | "suites" | "sallesDeBains",
): [number, number] {
  const valeurs = Object.values(villasChiffres).map((v) => v[cle]);
  return [Math.min(...valeurs), Math.max(...valeurs)];
}

/* ------------------------------------------------------------------ */
/* Prix                                                                */
/* ------------------------------------------------------------------ */

/**
 * Prix des villas en euros, donnés par le client le 03/11/2026 (avant : 1,48 M,
 * 1,18 M et 980 000 €, avec des prix en livres fixés à la main). Seul l'euro fait
 * foi : les autres devises sont des contre-valeurs au taux du jour, signalées « ≈ ».
 */
/**
 * Affichage des prix : coupé à la demande du client le 09/10/2026, rétabli le
 * 03/11/2026. Tant qu'il vaut false, aucun montant de villa n'apparaît ; les outils
 * affichent « Prix sur demande » et le sélecteur comme le comparateur n'ont plus de
 * curseur de budget.
 */
export const prixPublics = true;

export const prixVillas: Record<TypeVilla, { EUR: number; confirme: boolean }> = {
  A: { EUR: 1_500_000, confirme: true },
  B: { EUR: 1_200_000, confirme: true },
  C: { EUR: 950_000, confirme: true },
};

/** La villa d'entrée du domaine, la moins chère : son prix est le « à partir de ». */
export const typeDepart = (Object.keys(prixVillas) as TypeVilla[]).reduce((moins, type) =>
  prixVillas[type].EUR < prixVillas[moins].EUR ? type : moins,
);

export const devises = {
  principaleParLangue: {
    fr: "EUR",
    en: "GBP",
    es: "EUR",
    it: "EUR",
    nl: "EUR",
    no: "NOK",
    // Arabe : le prix fait foi en euros, comme en français.
    ar: "EUR",
  } as Record<Langue, Devise>,
  affichees: ["EUR", "GBP", "MAD", "NOK"] as Devise[],
  // Contre-valeurs calculées : arrondi à la dizaine de milliers inférieure.
  arrondiContreValeur: 10_000,
  /**
   * Taux indicatifs pour 1 €, utilisés si la mise à jour quotidienne échoue.
   * GBP et NOK : Banque centrale européenne, 16/09/2026. MAD : marché, 17/09/2026.
   * La mise à jour du jour est faite côté navigateur (voir components/citystar/taux.ts) :
   * BCE pour la livre et la couronne, marché pour le dirham, avec cache journalier.
   */
  tauxDeSecours: { GBP: 0.8574, NOK: 10.7885, MAD: 10.9111, date: "2026-09-16" },
} as const;

/* ------------------------------------------------------------------ */
/* Engagements et marché                                               */
/* ------------------------------------------------------------------ */

/** Confirmés par le client le 09/10/2026. */
export const engagements = {
  // Le domaine est financé intégralement sur fonds propres.
  fondsPropres: 1,
  // L'acheteur peut financer sa villa par un crédit immobilier bancaire.
  creditImmobilierAccepte: true,
};

/**
 * Bank Al-Maghrib et ANCFCC, indice des prix des actifs immobiliers (IPAI) de
 * l'année 2025, publié le 04/03/2026. Chiffres vérifiés le 09/10/2026 sur le
 * compte rendu de Boursenews (le PDF de l'ANCFCC cité au départ renvoie une 404).
 */
export const marche = {
  annee: 2025,
  prixMarrakech: 0.01,
  transactions: [
    { ville: "Marrakech", evolution: 0.241 },
    { ville: "Rabat", evolution: 0.15 },
    { ville: "Casablanca", evolution: 0.078 },
    { ville: "Tanger", evolution: 0.033 },
  ],
  sourceUrl: "https://boursenews.ma/article/actualite/Immobilier-IPAI-2025",
};

/* ------------------------------------------------------------------ */
/* Calendrier du chantier                                              */
/* ------------------------------------------------------------------ */

/** Étapes du chantier, dans l'ordre : chacune déclenche un appel de fonds (voir reservation.paliers). */
export type EtapeChantier = "reservation" | "fondations" | "grosOeuvre" | "finitions" | "livraison";

/** Mois d'une étape : mois de 1 à 12. */
export type Mois = { annee: number; mois: number };

/**
 * Villas encore disponibles, affichées dans le bandeau de la page d'atterrissage. Donné par
 * l'utilisateur le 16/11/2026 (« plus que 9 villas ») : à tenir à jour à chaque vente, le chiffre
 * doit être vrai.
 */
export const villasRestantes = 9;

/**
 * Personnes qui ont déjà contacté CITYSTAR, par WhatsApp ou par téléphone : 197, chiffre donné par
 * l'utilisateur le 16/11/2026 (source : ses conversations WhatsApp et ses appels, hors HubSpot).
 * Affiché dans le bandeau ; à mettre à jour avec un chiffre vrai, jamais estimé.
 */
export const contactsRecus = 197;

export const calendrier = {
  // Livraison du domaine annoncée par le client le 04/10/2026.
  livraison: { annee: 2027, mois: 8, confirme: true },
  /**
   * Les étapes suivent le déroulé habituel d'une vente sur plan. La livraison
   * prend la date ci-dessus ; les autres attendent le planning du promoteur.
   */
  // ESPACE RÉSERVÉ — dates à remplacer par le planning du promoteur
  etapes: [
    { id: "reservation", date: null },
    { id: "fondations", date: null },
    { id: "grosOeuvre", date: null },
    { id: "finitions", date: null },
    { id: "livraison", date: null },
  ] as { id: EtapeChantier; date: Mois | null }[],
  etapesConfirmees: false,
};

/* ------------------------------------------------------------------ */
/* Espace propriétaire                                                 */
/* ------------------------------------------------------------------ */

/**
 * Projet Supabase du compte contact@citystarproperties.com (offre gratuite), base créée le
 * 02/11/2026 à partir de supabase/migrations. La clé publique est faite pour le navigateur :
 * ce sont les règles RLS qui décident de ce que chacun peut lire ou modifier.
 */
export const espaceClient = {
  url: "https://nuloqeqdjummxcxevnth.supabase.co",
  clePublique: "sb_publishable_zOj-ZZNEx4j-VuJYgP1Sdg_91pF0Azo",
  // Durée de validité des liens vers les photos et les documents, en secondes.
  dureeLiens: 3600,
  // Les photos sont réduites avant l'envoi : 1 Go de stockage dans l'offre gratuite.
  photoLargeurMax: 2000,
};

/* ------------------------------------------------------------------ */
/* Réservation et échéancier                                           */
/* ------------------------------------------------------------------ */

export const reservation = {
  // ESPACE RÉSERVÉ — à remplacer par la donnée contractuelle du promoteur
  acompte: {
    montantEUR: null as number | null,
    pourcentage: null as number | null,
    confirme: false,
  },
  /**
   * Part du prix appelée à chaque étape du chantier, en fraction (0,1 = 10 %).
   * Ne pas reprendre les paliers 35/70/95/5 : c'est du droit français, pas
   * marocain. Les parts non confirmées sont réunies en un solde « étalé jusqu'à la remise des clés ».
   */
  // ESPACE RÉSERVÉ — à remplacer par la donnée contractuelle du promoteur
  paliers: [
    // Donné par le client le 04/10/2026 : 30 % à la réservation, signée directement chez le notaire.
    { etape: "reservation", part: 0.3, confirme: true },
    // ESPACE RÉSERVÉ — répartition du solde à fournir par le promoteur
    { etape: "fondations", part: null, confirme: false },
    { etape: "grosOeuvre", part: null, confirme: false },
    { etape: "finitions", part: null, confirme: false },
    { etape: "livraison", part: null, confirme: false },
  ] as { etape: EtapeChantier; part: number | null; confirme: boolean }[],
};

/* ------------------------------------------------------------------ */
/* Frais d'acquisition                                                 */
/* ------------------------------------------------------------------ */

/** Bornes des curseurs : repères d'interface, pas des données du promoteur. */
/* Fourchette des curseurs de budget (simulateur, sélecteur, comparateur) : les trois villas y tiennent. */
export const bornesPrixEUR = { min: 800_000, max: 2_000_000, pas: 10_000 };

export const bornesSimulateur = {
  prixMoyenNuitEUR: { min: 200, max: 2_000, pas: 50 },
  tauxOccupation: { min: 0.1, max: 0.9, pas: 0.01 },
  semainesUsagePersonnel: { min: 0, max: 26, pas: 1 },
  loyerMensuelEUR: { min: 500, max: 15_000, pas: 100 },
  horizonAnnees: { min: 1, max: 25, pas: 1 },
  appreciationAnnuelle: { min: 0, max: 0.08, pas: 0.005 },
  charges: { min: 0, max: 0.4, pas: 0.01 },
  coutsAnnuelsEUR: { min: 0, max: 20_000, pas: 500 },
  imposition: { min: 0, max: 0.45, pas: 0.01 },
};

/**
 * Frais d'acquisition : données conservées pour le promoteur, plus affichées sur le site
 * depuis le retrait du calculateur de frais (23/09/2026).
 */
export const fraisAcquisition = {
  // Taux appliqués au prix du bien, en fraction (0,04 = 4 %).
  // ESPACE RÉSERVÉ — à remplacer par la donnée contractuelle du promoteur
  droitsEnregistrement: { valeur: null, confirme: false } as Hypothese<number>,
  // ESPACE RÉSERVÉ — à remplacer par la donnée contractuelle du promoteur
  conservationFonciere: { valeur: null, confirme: false } as Hypothese<number>,
  // ESPACE RÉSERVÉ — à remplacer par la donnée contractuelle du promoteur
  fraisNotaire: { valeur: null, confirme: false } as Hypothese<number>,
};

/* ------------------------------------------------------------------ */
/* Rendement et détention                                              */
/* ------------------------------------------------------------------ */

/**
 * Points de départ des curseurs du simulateur. Ce sont des valeurs
 * d'illustration, choisies pour que l'outil produise un ordre de grandeur :
 * aucune n'est confirmée (confirme: false), et le site le dit au visiteur.
 */
export const hypothesesRendement = {
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  prixMoyenNuitEUR: { valeur: 600, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  tauxOccupation: { valeur: 0.35, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  semainesUsagePersonnel: { valeur: 6, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  loyerMensuelEUR: { valeur: 4_000, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  horizonAnnees: { valeur: 10, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  appreciationAnnuelle: { valeur: 0.03, confirme: false } as Hypothese<number>,
};

export const coutsDetention = {
  // Part des revenus locatifs, en fraction.
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  charges: { valeur: 0.25, confirme: false } as Hypothese<number>,
  // Montant annuel en euros (taxes locales, entretien, gardiennage…).
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  coutsAnnuelsEUR: { valeur: 12_000, confirme: false } as Hypothese<number>,
  // Taux d'imposition des revenus, en fraction.
  // VALEUR D'ILLUSTRATION — à remplacer par la donnée contractuelle du promoteur
  imposition: { valeur: 0.2, confirme: false } as Hypothese<number>,
};

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */

/**
 * Brochure du domaine (version légère, plans des trois villas compris), servie depuis public/ : en français
 * pour le site FR, en anglais pour les autres langues. Le poids (en Mo) prévient avant un téléchargement lourd.
 * Depuis le 02/11/2026, elle remplace l'ancienne plaquette (citystar.pdf) et les fiches villa-a/b/c.pdf,
 * dont les adresses redirigent vers elle (public/_redirects).
 */
export const brochures = {
  fr: { fichier: "brochures/citystar-brochure-fr.pdf", mo: 13.9 },
  en: { fichier: "brochures/citystar-brochure-en.pdf", mo: 13.8 },
} as const;

/** Page des plans (rez-de-chaussée et étage) de chaque villa dans la brochure. */
export const pagePlansBrochure: Record<TypeVilla, number> = { A: 12, B: 15, C: 18 };

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

/** Adresse publique du site (Cloudflare Pages depuis le 02/11/2026) : adresses canoniques, sitemap, partage. */
export const SITE = "https://citystarproperties.com";

export const contact = {
  telephone: "+212630373961",
  telephoneAffiche: "+212 6 30 37 39 61",
  whatsapp: "212630373961",
  email: "contact@citystarproperties.com",
  /**
   * Page de prise de rendez-vous Google Agenda (appel vidéo de 30 min), proposée à côté de la
   * brochure (18/11/2026). Vide : l’option « Réserver un appel vidéo » ne s’affiche nulle part.
   */
  // Planning « Appel vidéo avec un consultant CITYSTAR » (contact@citystarproperties.com), créé le 18/11/2026 :
  // 30 min, Google Meet, tous les jours de 8 h à 22 h (heure de Casablanca), téléphone obligatoire.
  rendezVous:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3lV9DpwNOYd0HC6yN6_mCHX7ydsmBc7a5uiSbkIVFEQPxPIqdePlXGGk_m5tMgdP-qkOx6NKLt" as string,
  // Adresse du domaine, telle qu'elle figure sur la fiche Google et les réseaux.
  adresse: { rue: "Route de Fès km 11", ville: "Marrakech", codePostal: "40000", pays: "MA" },
  reseaux: {
    instagram: "https://www.instagram.com/citystarmarrakech",
    youtube: "https://www.youtube.com/@citystarmarrakech",
    facebook: "https://www.facebook.com/profile.php?id=61571256561826",
  },
} as const;

/**
 * Formulaire HubSpot « Site citystar – Être rappelé » (portail CITYSTAR, région eu1), créé le 02/11/2026.
 * Chaque demande y crée le contact. `relais` : le Worker du site (workers/relais), qui transmet la
 * demande à ce formulaire et inscrit aussitôt le contact dans la séquence e-mail Brevo de sa langue.
 * `envoi` : l'adresse directe du formulaire, utilisée si le relais ne répond pas.
 */
export const hubspot = {
  relais: "/api/demande",
  envoi:
    "https://api-eu1.hsforms.com/submissions/v3/integration/submit/149680604/7f0548ff-1279-4540-a266-b6f3297e348e",
} as const;

/* ------------------------------------------------------------------ */
/* Formatage                                                           */
/* ------------------------------------------------------------------ */

export const LOCALE: Record<Langue, string> = {
  fr: "fr-FR",
  en: "en-GB",
  es: "es-ES",
  it: "it-IT",
  nl: "nl-NL",
  no: "nb-NO",
  ar: "ar",
};

/**
 * Chiffres : l'arabe garde les chiffres occidentaux et la présentation française (« 950 000 »,
 * « 8,4 »), pour que les prix se lisent comme partout ailleurs sur le site et qu'ils soient
 * identiques au pré-rendu et dans le navigateur (la locale « ar » varie d'un moteur à l'autre).
 */
export const LOCALE_CHIFFRES: Record<Langue, string> = { ...LOCALE, ar: "fr-FR" };

/** Abréviation des minutes à côté d'un chiffre : « 19 min », « 19 د » en arabe (دقيقة). */
export const uniteMinutes = (langue: Langue) => (langue === "ar" ? "د" : "min");

/** Écriture de droite à gauche : l'arabe seulement. */
export const estRtl = (langue: Langue) => langue === "ar";

/**
 * Montant, surface ou pourcentage posé dans une phrase arabe : entouré de marques d'isolement
 * (U+2066 … U+2069) pour rester lu de gauche à droite, « 950 000 € » et non « € 950 000 », et
 * d'espaces insécables pour ne pas être coupé en fin de ligne. Sans effet dans les autres langues.
 */
export function gaucheADroite(texte: string, langue: Langue) {
  return estRtl(langue) ? `\u2066${texte.replace(/ /g, "\u00a0")}\u2069` : texte;
}

/** 2000 → « 2 000 » (fr) ou « 2,000 » (en), sans espace fine insécable. */
/** 8.4 → « 8,4 » (fr) ou « 8.4 » (en) : une décimale au plus. */
export function formatDecimal(valeur: number, langue: Langue = "fr") {
  return new Intl.NumberFormat(LOCALE_CHIFFRES[langue], { maximumFractionDigits: 1 }).format(valeur);
}

export function formatNombre(valeur: number, langue: Langue = "fr") {
  return new Intl.NumberFormat(LOCALE_CHIFFRES[langue], { maximumFractionDigits: 0 })
    .format(valeur)
    .replace(/\u202f/g, "\u00a0");
}

export function formatSurface(m2: number, langue: Langue = "fr") {
  return gaucheADroite(`${formatNombre(m2, langue)} m²`, langue);
}

/* ------------------------------------------------------------------ */
/* Financement                                                         */
/* ------------------------------------------------------------------ */

/**
 * Points de départ du simulateur de crédit. Valeurs d'illustration, réglables
 * par le visiteur : le taux et la durée dépendent de la banque et du profil.
 */
export const financement = {
  // VALEUR D'ILLUSTRATION — à remplacer par les conditions d'une banque partenaire
  tauxAnnuel: { valeur: 0.05, confirme: false } as Hypothese<number>,
  // VALEUR D'ILLUSTRATION — à remplacer par les conditions d'une banque partenaire
  dureeAnnees: { valeur: 15, confirme: false } as Hypothese<number>,
};

/** Bornes des curseurs du crédit : repères d'interface. L'apport part de la part à la réservation. */
export const bornesFinancement = {
  apport: { min: 0.1, max: 0.9, pas: 0.05 },
  tauxAnnuel: { min: 0.02, max: 0.09, pas: 0.0025 },
  dureeAnnees: { min: 5, max: 25, pas: 1 },
  revenuNetMensuelEUR: { min: 0, max: 15_000, pas: 100 },
};

/* ------------------------------------------------------------------ */
/* Prix affichés                                                       */
/* ------------------------------------------------------------------ */

export type Taux = { GBP: number; NOK: number; MAD: number; date: string };

export const symbolesDevise: Record<Devise, string> = {
  EUR: "€",
  GBP: "£",
  MAD: "MAD",
  NOK: "NOK",
};

/**
 * Prix d'une villa dans la devise demandée. Euros : prix donné par le client.
 * Livres, dirhams et couronnes : contre-valeur du prix en euros, arrondie à la
 * dizaine de milliers inférieure, donc approximative.
 */
export function prixVilla(type: TypeVilla, devise: Devise, taux: Taux = devises.tauxDeSecours) {
  const prix = prixVillas[type];
  if (devise === "EUR") return { montant: prix.EUR, approximatif: false };
  const pas = devises.arrondiContreValeur;
  return { montant: Math.floor((prix.EUR * taux[devise]) / pas) * pas, approximatif: true };
}

/**
 * Bornes des curseurs de budget dans la devise affichée, arrondies à un pas lisible
 * (10 000 € ou £, 100 000 MAD ou NOK) : pas de « 1 714 360 £ » en bout de course.
 */
export function bornesBudget(devise: Devise, taux: Taux = devises.tauxDeSecours) {
  const conv = (montantEUR: number) => convertirEUR(montantEUR, devise, taux);
  const pas = 10 ** Math.round(Math.log10(conv(bornesPrixEUR.pas)));
  return {
    min: Math.ceil(conv(bornesPrixEUR.min) / pas) * pas,
    max: Math.floor(conv(bornesPrixEUR.max) / pas) * pas,
    pas,
  };
}

/** 1480000 → « 1 480 000 € » (fr) ou « €1,480,000 » (en). */
export function formatPrix(montant: number, devise: Devise, langue: Langue = "fr") {
  const nombre = formatNombre(montant, langue);
  if (langue === "en" && (devise === "EUR" || devise === "GBP"))
    return `${symbolesDevise[devise]}${nombre}`;
  return gaucheADroite(`${nombre} ${symbolesDevise[devise]}`, langue);
}

/** Montant en euros converti dans la devise demandée, pour un repère (pas un prix de villa). */
export function convertirEUR(
  montantEUR: number,
  devise: Devise,
  taux: Taux = devises.tauxDeSecours,
) {
  return devise === "EUR" ? montantEUR : montantEUR * taux[devise];
}

/** 1200000 → « 1,2 M € » ; 857400 → « 857 k £ ». */
export function formatMontantCourt(montant: number, devise: Devise, langue: Langue = "fr") {
  const nombre = new Intl.NumberFormat(LOCALE_CHIFFRES[langue], {
    notation: "compact",
    maximumSignificantDigits: 3,
  })
    .format(montant)
    .replace(/\u202f/g, "\u00a0");
  if (langue === "en" && (devise === "EUR" || devise === "GBP"))
    return `${symbolesDevise[devise]}${nombre}`;
  return gaucheADroite(`${nombre} ${symbolesDevise[devise]}`, langue);
}

/** « 2026-09-16 » → « 16/09/2026 » (fr) ou « 16 Sep 2026 » (en). */
export function formatDate(iso: string, langue: Langue = "fr") {
  const date = new Date(`${iso}T12:00:00Z`);
  const options: Intl.DateTimeFormatOptions =
    langue === "en"
      ? { day: "numeric", month: "short", year: "numeric" }
      : { day: "2-digit", month: "2-digit", year: "numeric" };
  return new Intl.DateTimeFormat(LOCALE_CHIFFRES[langue], { ...options, timeZone: "UTC" }).format(date);
}

/** Mois en arabe standard, écrits ici : le nom rendu par le navigateur change d'un pays arabe à l'autre. */
const MOIS_ARABES = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

/** Mois et année : « août 2027 » (fr) ou « August 2027 » (en), identiques au pré-rendu et dans le navigateur. */
export function formatMois({ annee, mois }: Mois, langue: Langue = "fr") {
  if (langue === "ar") return `${MOIS_ARABES[mois - 1]} ${annee}`;
  const date = new Date(Date.UTC(annee, mois - 1, 15));
  return new Intl.DateTimeFormat(LOCALE[langue], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Évolution signée, à la typographie de chaque langue : 0,241 → « +24,1 % » (fr), « +24.1% » (en). */
export function formatEvolution(part: number, langue: Langue = "fr") {
  return gaucheADroite(
    new Intl.NumberFormat(LOCALE_CHIFFRES[langue], {
      style: "percent",
      maximumFractionDigits: 1,
      signDisplay: "exceptZero",
    }).format(part),
    langue,
  );
}

/** Part entière, à la typographie de chaque langue : 1 → « 100 % » (fr), « 100% » (en). */
export function formatPart(part: number, langue: Langue = "fr") {
  return gaucheADroite(
    new Intl.NumberFormat(LOCALE_CHIFFRES[langue], {
      style: "percent",
      maximumFractionDigits: 0,
    }).format(part),
    langue,
  );
}

/** Mois entiers d'aujourd'hui jusqu'à une échéance (0 si elle est passée). */
export function moisRestants({ annee, mois }: Mois, aujourdhui: Date) {
  const ecart = (annee - aujourdhui.getFullYear()) * 12 + (mois - 1 - aujourdhui.getMonth());
  return Math.max(0, ecart);
}

const UNITES = [
  "zéro",
  "un",
  "deux",
  "trois",
  "quatre",
  "cinq",
  "six",
  "sept",
  "huit",
  "neuf",
  "dix",
  "onze",
  "douze",
  "treize",
  "quatorze",
  "quinze",
  "seize",
  "dix-sept",
  "dix-huit",
  "dix-neuf",
  "vingt",
];

/** 14 → « quatorze » (jusqu'à vingt, en chiffres au-delà). */
export function nombreEnLettres(valeur: number) {
  return UNITES[valeur] ?? String(valeur);
}

/**
 * Le plan de masse (image du plan de l'architecte) est masqué sur tout le site :
 * la vue aérienne interactive le remplace. Passer à true pour le réafficher.
 */
export const AFFICHER_PLAN_MASSE = false;
