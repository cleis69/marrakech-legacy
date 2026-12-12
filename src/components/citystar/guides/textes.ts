import type { LangueGuide } from "./slugs";
import type { TextesGuides } from "./types";

/** Les mots des pages de guides, autour des articles eux-mêmes (contenu/fr.ts, contenu/en.ts). */
export const textesGuides: Record<LangueGuide, TextesGuides> = {
  fr: {
    index: {
      titre: "Acheter au Maroc depuis l’étranger : 6 guides pratiques — CITYSTAR",
      description:
        "Achat sur plan, frais de notaire, titre foncier, transfert des fonds, crédit et fiscalité des loyers : six guides pour acheter une villa à Marrakech quand on vit à l’étranger.",
      kicker: "Guides pour acheteurs",
      h1: ["Acheter au Maroc", "depuis l’étranger"],
      intro:
        "Six guides courts pour comprendre chaque étape d’un achat à Marrakech : le cadre légal, les frais, le titre de propriété, l’argent qui entre et qui sort, le crédit et les impôts.",
      lire: "Lire le guide",
    },
    article: {
      kicker: "Guide pour acheteurs",
      accueil: "Accueil",
      guides: "Guides",
      minutes: (n) => `${n} min de lecture`,
      miseAJour: "Mis à jour en novembre 2026",
      sommaire: "Dans ce guide",
      citystar: "Chez CITYSTAR",
      sources: "Sources",
      avertissement:
        "Ce guide donne des informations générales, à jour à la date indiquée. Il ne remplace pas le conseil d’un notaire, d’un avocat ou d’un conseiller fiscal, qui tiendra compte de votre situation.",
      autres: "Les autres guides",
      appel: {
        titre: "Une question sur votre projet ?",
        texte:
          "Recevez la brochure, les prix et l’échéancier, ou parlez à un consultant : il vous répond sur votre situation.",
        brochure: "Recevoir la brochure",
      },
      verrou: {
        titre: "Lire le guide complet",
        texte:
          "Indiquez vos coordonnées pour lire la suite de ce guide, et des cinq autres. Un consultant peut aussi répondre à vos questions sur WhatsApp.",
        prenom: "Prénom",
        nom: "Nom",
        email: "E-mail",
        whatsapp: "Numéro WhatsApp",
        bouton: "Lire le guide complet",
        envoi: "Envoi…",
        merci: "Merci : le guide complet est ouvert, ainsi que les cinq autres.",
      },
    },
  },
  en: {
    index: {
      titre: "Buying property in Morocco from abroad: 6 practical guides — CITYSTAR",
      description:
        "Off-plan purchase, notary fees and taxes, title deed, transferring funds, mortgages and rental income tax: six guides to buying a villa in Marrakech when you live abroad.",
      kicker: "Buyer guides",
      h1: ["Buying in Morocco", "from abroad"],
      intro:
        "Six short guides to each step of buying in Marrakech: the legal framework, the costs, the title deed, money coming in and going out, mortgages and taxes.",
      lire: "Read the guide",
    },
    article: {
      kicker: "Buyer guide",
      accueil: "Home",
      guides: "Guides",
      minutes: (n) => `${n} min read`,
      miseAJour: "Updated November 2026",
      sommaire: "In this guide",
      citystar: "At CITYSTAR",
      sources: "Sources",
      avertissement:
        "This guide gives general information, up to date at the date shown. It does not replace advice from a notary, a lawyer or a tax adviser, who will take your own situation into account.",
      autres: "The other guides",
      appel: {
        titre: "A question about your plans?",
        texte:
          "Get the brochure, prices and payment schedule, or talk to a consultant about your own situation.",
        brochure: "Get the brochure",
      },
      verrou: {
        titre: "Read the full guide",
        texte:
          "Enter your details to read the rest of this guide, and of the five others. A consultant can also answer your questions on WhatsApp.",
        prenom: "First name",
        nom: "Last name",
        email: "Email",
        whatsapp: "WhatsApp number",
        bouton: "Read the full guide",
        envoi: "Sending…",
        merci: "Thank you: the full guide is open, along with the five others.",
      },
    },
  },
};
