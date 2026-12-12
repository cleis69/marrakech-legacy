import type { CleGuide, LangueGuide } from "./slugs";

/*
 * Infographies des guides (18/11/2026, demande de l'utilisateur : « chiffres, stats, images,
 * design »). Chaque chiffre reprend un fait déjà écrit et sourcé dans le guide : rien de nouveau ici.
 * Les visuels sont rattachés aux parties par leur rang (0 = première partie), identique en FR et EN.
 */

export type CleImage = "facade" | "chantier" | "salon" | "portail" | "piscine" | "suite";

export type Chiffre = { valeur: string; libelle: string };
type Ligne = { libelle: string; part: number; affiche: string };

export type Visuel =
  /** Trois ou quatre grands chiffres. */
  | { type: "chiffres"; items: readonly Chiffre[] }
  /** Frise d'étapes numérotées. */
  | { type: "etapes"; items: readonly { titre: string; texte?: string }[] }
  /** Une barre découpée en parts (échéancier, frais). */
  | { type: "repartition"; titre: string; items: readonly Ligne[]; note?: string }
  /** Barres horizontales (barèmes). */
  | { type: "barres"; titre: string; items: readonly Ligne[]; note?: string }
  /** Une photo du domaine avec sa légende. */
  | { type: "image"; image: CleImage; legende: string };

export type VisuelsGuide = {
  /** Chiffres clés, sous le titre, avant le texte (partie libre). */
  chiffres: readonly Chiffre[];
  /** Visuel ajouté à une partie ; `remplace` : il remplace la liste à puces de cette partie. */
  parties: Partial<Record<number, { visuel: Visuel; remplace?: boolean }>>;
};

export const visuelsGuides: Record<LangueGuide, Record<CleGuide, VisuelsGuide>> = {
  fr: {
    acheter: {
      chiffres: [
        { valeur: "100 %", libelle: "des loyers et du prix de revente transférables, si l’achat est financé en devises" },
        { valeur: "6 mois", libelle: "au plus pour un contrat de réservation" },
        { valeur: "1 mois", libelle: "pour vous rétracter après la réservation" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "facade", legende: "Villa CITYSTAR, route de Fès, km 11" } },
        4: {
          remplace: true,
          visuel: {
            type: "etapes",
            items: [
              { titre: "Réservation", texte: "Facultative, après le permis de construire ; un mois pour vous rétracter." },
              { titre: "Contrat préliminaire", texte: "Titre foncier, permis, prix, échéancier, date de livraison et garantie." },
              { titre: "Paiements", texte: "Au fil du chantier." },
              { titre: "Achèvement", texte: "Permis d’habiter, puis titre foncier de votre villa." },
              { titre: "Contrat définitif", texte: "Remise des clés ; vous êtes propriétaire à l’inscription." },
            ],
          },
        },
      },
    },
    surPlan: {
      chiffres: [
        { valeur: "1 mois", libelle: "pour vous rétracter après la réservation, remboursé sous 7 jours" },
        { valeur: "1 %", libelle: "d’indemnité par mois de retard, plafonnée à 10 % par an" },
        { valeur: "+20 %", libelle: "des sommes versées, en plus du remboursement, si la livraison n’a pas lieu" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "chantier", legende: "Le chantier CITYSTAR en 2026" } },
        2: {
          remplace: true,
          visuel: {
            type: "repartition",
            titre: "L’échéancier maximal fixé par la loi (article 618-6)",
            items: [
              { libelle: "Réservation", part: 5, affiche: "5 %" },
              { libelle: "Contrat préliminaire", part: 5, affiche: "5 %" },
              { libelle: "Lancement des travaux", part: 10, affiche: "10 %" },
              { libelle: "Fondations, gros œuvre, finitions", part: 60, affiche: "60 %" },
              { libelle: "Contrat définitif et clés", part: 20, affiche: "20 %" },
            ],
            note: "Les 60 % se répartissent sur trois phases, selon l’accord des parties.",
          },
        },
        4: {
          visuel: {
            type: "chiffres",
            items: [
              { valeur: "6 mois", libelle: "de prolongation au plus, annoncée un mois avant" },
              { valeur: "10 %", libelle: "d’indemnité de retard au plus par an" },
            ],
          },
        },
      },
    },
    frais: {
      chiffres: [
        { valeur: "4 %", libelle: "de droits d’enregistrement pour un logement construit" },
        { valeur: "1,5 %", libelle: "pour l’inscription au titre foncier" },
        { valeur: "6 à 7 %", libelle: "de frais au total, en plus du prix" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "salon", legende: "Le salon d’une villa CITYSTAR" } },
        6: {
          remplace: true,
          visuel: {
            type: "barres",
            titre: "Taxe d’habitation, selon la valeur locative annuelle",
            items: [
              { libelle: "Jusqu’à 5 000 DH", part: 0, affiche: "0 %" },
              { libelle: "5 001 à 20 000 DH", part: 10, affiche: "10 %" },
              { libelle: "20 001 à 40 000 DH", part: 20, affiche: "20 %" },
              { libelle: "Au-delà de 40 000 DH", part: 30, affiche: "30 %" },
            ],
            note: "Résidence principale : abattement de 75 %. Construction neuve en résidence principale : exonérée cinq ans.",
          },
        },
        8: {
          visuel: {
            type: "repartition",
            titre: "Les frais d’une villa de 1 000 000 €",
            items: [
              { libelle: "Droits d’enregistrement", part: 40, affiche: "40 000 €" },
              { libelle: "Conservation foncière", part: 15, affiche: "15 000 €" },
              { libelle: "Notaire (ordre de grandeur)", part: 10, affiche: "≈ 10 000 €" },
              { libelle: "TVA sur le notaire", part: 2, affiche: "≈ 2 000 €" },
            ],
            note: "Honoraires du notaire : ordre de grandeur, à confirmer par son devis.",
          },
        },
      },
    },
    titre: {
      chiffres: [
        { valeur: "100 DH", libelle: "le certificat de propriété, pour vérifier un titre" },
        { valeur: "50 %", libelle: "du prix payé : vous pouvez inscrire une prénotation" },
        { valeur: "60 jours", libelle: "après le permis d’habiter pour demander les titres individuels" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "portail", legende: "L’entrée du domaine CITYSTAR" } },
        2: {
          visuel: {
            type: "etapes",
            items: [
              { titre: "Titre du terrain", texte: "Cité dans votre contrat." },
              { titre: "Prénotation", texte: "Au-delà de 50 % du prix payé." },
              { titre: "Permis d’habiter", texte: "La villa est achevée." },
              { titre: "Division du titre", texte: "Demandée dans les 60 jours." },
              { titre: "Titre de votre villa", texte: "Le contrat définitif y est inscrit." },
            ],
          },
        },
      },
    },
    fonds: {
      chiffres: [
        { valeur: "Sans limite", libelle: "de montant ni de durée pour transférer vos loyers" },
        { valeur: "100 %", libelle: "du prix de revente transférable, plus-value comprise" },
        { valeur: "Fin avril", libelle: "pour fournir la preuve des impôts de l’année précédente" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "piscine", legende: "La piscine d’une villa CITYSTAR, 2026" } },
        1: {
          visuel: {
            type: "etapes",
            items: [
              { titre: "Virement en devises", texte: "Depuis votre banque, à l’étranger." },
              { titre: "Attestation", texte: "Délivrée par votre banque marocaine." },
              { titre: "Notaire", texte: "Chaque versement passe par son étude." },
              { titre: "Loyers ou revente", texte: "Avec les justificatifs gardés." },
              { titre: "Transfert", texte: "Vers votre pays." },
            ],
          },
        },
      },
    },
    financement: {
      chiffres: [
        { valeur: "80 %", libelle: "du prix finançable par une banque marocaine" },
        { valeur: "4,99 %", libelle: "taux moyen des crédits immobiliers, 3e trimestre 2026" },
        { valeur: "20 %", libelle: "d’impôt sur la plus-value, au minimum 3 % du prix" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "suite", legende: "Une suite d’une villa CITYSTAR" } },
        2: {
          remplace: true,
          visuel: {
            type: "barres",
            titre: "Barème de l’impôt, après l’abattement de 40 %",
            items: [
              { libelle: "Jusqu’à 40 000 DH", part: 0, affiche: "0 %" },
              { libelle: "40 001 à 60 000 DH", part: 10, affiche: "10 %" },
              { libelle: "60 001 à 80 000 DH", part: 20, affiche: "20 %" },
              { libelle: "80 001 à 100 000 DH", part: 30, affiche: "30 %" },
              { libelle: "100 001 à 180 000 DH", part: 34, affiche: "34 %" },
              { libelle: "Au-delà de 180 000 DH", part: 37, affiche: "37 %" },
            ],
          },
        },
        3: {
          visuel: {
            type: "chiffres",
            items: [
              { valeur: "160 000 DH", libelle: "de loyers bruts" },
              { valeur: "96 000 DH", libelle: "de revenu net, après 40 %" },
              { valeur: "10 800 DH", libelle: "d’impôt" },
            ],
          },
        },
      },
    },
  },
  en: {
    acheter: {
      chiffres: [
        { valeur: "100%", libelle: "of rent and resale proceeds transferable abroad, if the purchase is funded in foreign currency" },
        { valeur: "6 months", libelle: "at most for a reservation contract" },
        { valeur: "1 month", libelle: "to withdraw after reserving" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "facade", legende: "CITYSTAR villa, Route de Fès, km 11" } },
        4: {
          remplace: true,
          visuel: {
            type: "etapes",
            items: [
              { titre: "Reservation", texte: "Optional, after the building permit; one month to withdraw." },
              { titre: "Preliminary contract", texte: "Land title, permit, price, schedule, delivery date and guarantee." },
              { titre: "Payments", texte: "As the works progress." },
              { titre: "Completion", texte: "Occupancy permit, then your villa’s own land title." },
              { titre: "Final contract", texte: "Keys handed over; you own the villa once it is registered." },
            ],
          },
        },
      },
    },
    surPlan: {
      chiffres: [
        { valeur: "1 month", libelle: "to withdraw after reserving, refunded within 7 days" },
        { valeur: "1%", libelle: "indemnity per month of delay, capped at 10% a year" },
        { valeur: "+20%", libelle: "of the sums paid, on top of your refund, if delivery does not happen" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "chantier", legende: "The CITYSTAR site in 2026" } },
        2: {
          remplace: true,
          visuel: {
            type: "repartition",
            titre: "The maximum schedule set by law (article 618-6)",
            items: [
              { libelle: "Reservation", part: 5, affiche: "5%" },
              { libelle: "Preliminary contract", part: 5, affiche: "5%" },
              { libelle: "Start of works", part: 10, affiche: "10%" },
              { libelle: "Foundations, structure, finishing", part: 60, affiche: "60%" },
              { libelle: "Final contract and keys", part: 20, affiche: "20%" },
            ],
            note: "The 60% is split over three phases, as the parties agree.",
          },
        },
        4: {
          visuel: {
            type: "chiffres",
            items: [
              { valeur: "6 months", libelle: "of extension at most, announced one month ahead" },
              { valeur: "10%", libelle: "delay indemnity at most per year" },
            ],
          },
        },
      },
    },
    frais: {
      chiffres: [
        { valeur: "4%", libelle: "registration duty on a built home" },
        { valeur: "1.5%", libelle: "to register the sale on the land title" },
        { valeur: "6 to 7%", libelle: "in total costs, on top of the price" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "salon", legende: "The living room of a CITYSTAR villa" } },
        6: {
          remplace: true,
          visuel: {
            type: "barres",
            titre: "Housing tax, by annual rental value",
            items: [
              { libelle: "Up to 5,000 DH", part: 0, affiche: "0%" },
              { libelle: "5,001 to 20,000 DH", part: 10, affiche: "10%" },
              { libelle: "20,001 to 40,000 DH", part: 20, affiche: "20%" },
              { libelle: "Above 40,000 DH", part: 30, affiche: "30%" },
            ],
            note: "Main residence: 75% allowance. New home used as a main residence: exempt for five years.",
          },
        },
        8: {
          visuel: {
            type: "repartition",
            titre: "Costs for a €1,000,000 villa",
            items: [
              { libelle: "Registration duty", part: 40, affiche: "€40,000" },
              { libelle: "Land registry", part: 15, affiche: "€15,000" },
              { libelle: "Notary (order of magnitude)", part: 10, affiche: "≈ €10,000" },
              { libelle: "VAT on the notary", part: 2, affiche: "≈ €2,000" },
            ],
            note: "Notary’s fees: order of magnitude, to be confirmed by their quote.",
          },
        },
      },
    },
    titre: {
      chiffres: [
        { valeur: "100 DH", libelle: "for a certificate of ownership, to check a title" },
        { valeur: "50%", libelle: "of the price paid: you can register a protective entry" },
        { valeur: "60 days", libelle: "after the occupancy permit to apply for individual titles" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "portail", legende: "The entrance to the CITYSTAR estate" } },
        2: {
          visuel: {
            type: "etapes",
            items: [
              { titre: "Land title", texte: "Stated in your contract." },
              { titre: "Protective entry", texte: "Once over 50% of the price is paid." },
              { titre: "Occupancy permit", texte: "The villa is completed." },
              { titre: "Title split", texte: "Applied for within 60 days." },
              { titre: "Your villa’s title", texte: "The final contract is registered on it." },
            ],
          },
        },
      },
    },
    fonds: {
      chiffres: [
        { valeur: "No limit", libelle: "on amount or time to transfer your rent" },
        { valeur: "100%", libelle: "of the resale price transferable, capital gain included" },
        { valeur: "End of April", libelle: "to provide proof of the previous year’s taxes" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "piscine", legende: "The pool of a CITYSTAR villa, 2026" } },
        1: {
          visuel: {
            type: "etapes",
            items: [
              { titre: "Foreign-currency transfer", texte: "From your bank abroad." },
              { titre: "Certificate", texte: "Issued by your Moroccan bank." },
              { titre: "Notary", texte: "Every payment goes through the notary." },
              { titre: "Rent or resale", texte: "With the proof you kept." },
              { titre: "Transfer", texte: "Back to your country." },
            ],
          },
        },
      },
    },
    financement: {
      chiffres: [
        { valeur: "80%", libelle: "of the price can be financed by a Moroccan bank" },
        { valeur: "4.99%", libelle: "average mortgage rate, Q3 2026" },
        { valeur: "20%", libelle: "tax on capital gains, at least 3% of the price" },
      ],
      parties: {
        0: { visuel: { type: "image", image: "suite", legende: "A suite in a CITYSTAR villa" } },
        2: {
          remplace: true,
          visuel: {
            type: "barres",
            titre: "Income tax scale, after the 40% allowance",
            items: [
              { libelle: "Up to 40,000 DH", part: 0, affiche: "0%" },
              { libelle: "40,001 to 60,000 DH", part: 10, affiche: "10%" },
              { libelle: "60,001 to 80,000 DH", part: 20, affiche: "20%" },
              { libelle: "80,001 to 100,000 DH", part: 30, affiche: "30%" },
              { libelle: "100,001 to 180,000 DH", part: 34, affiche: "34%" },
              { libelle: "Above 180,000 DH", part: 37, affiche: "37%" },
            ],
          },
        },
        3: {
          visuel: {
            type: "chiffres",
            items: [
              { valeur: "160,000 DH", libelle: "of gross rent" },
              { valeur: "96,000 DH", libelle: "of net income, after 40%" },
              { valeur: "10,800 DH", libelle: "of tax" },
            ],
          },
        },
      },
    },
  },
};
