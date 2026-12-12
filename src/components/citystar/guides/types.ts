import type { CleGuide } from "./slugs";

/** Une partie d'un guide : un intertitre, des paragraphes, et parfois une liste. */
export type Bloc = {
  titre: string;
  paragraphes: readonly string[];
  points?: readonly string[];
};

export type Guide = {
  /** Titre de la page (onglet et résultats de recherche). */
  titre: string;
  /** Titre affiché en grand, en deux tons. */
  h1: readonly [string, string];
  /** Titre court, pour les cartes et le fil d'Ariane. */
  court: string;
  description: string;
  chapeau: string;
  minutes: number;
  blocs: readonly Bloc[];
  /** Ce que cela veut dire pour un acheteur CITYSTAR, sans rien promettre que le promoteur n'a pas dit. */
  citystar: string;
  sources: readonly { nom: string; url: string }[];
};

export type GuidesLangue = Record<CleGuide, Guide>;

export type TextesGuides = {
  index: {
    titre: string;
    description: string;
    kicker: string;
    h1: readonly [string, string];
    intro: string;
    lire: string;
  };
  article: {
    kicker: string;
    accueil: string;
    guides: string;
    minutes: (n: number) => string;
    miseAJour: string;
    sommaire: string;
    citystar: string;
    sources: string;
    avertissement: string;
    autres: string;
    appel: { titre: string; texte: string; brochure: string };
    /** Formulaire qui ouvre la suite du guide (18/11/2026) : prénom, nom, e-mail et WhatsApp. */
    verrou: {
      titre: string;
      texte: string;
      prenom: string;
      nom: string;
      email: string;
      whatsapp: string;
      bouton: string;
      envoi: string;
      merci: string;
    };
  };
};
