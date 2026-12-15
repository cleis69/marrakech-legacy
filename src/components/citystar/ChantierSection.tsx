import { type Langue, calendrier, formatMois } from "@/config/citystar";
import villa from "@/assets/citystar/chantier/P10.webp";
import entree from "@/assets/citystar/chantier/P07.webp";
import piscine from "@/assets/citystar/chantier/P04.webp";
import jardin from "@/assets/citystar/chantier/P15.webp";

import { Souligne } from "./Accents";
import { useDevise } from "./currency";

type Texte = {
  kicker: string;
  titre: string;
  /** Mot du titre souligné d'un trait tracé (18/11/2026). */
  souligne: string;
  texte: string;
  livraison: (mois: string) => string;
  note: string;
  /** Légendes : ce que l'acheteur aura, pas un constat de chantier (règle du client, 02/11/2026). */
  legendes: readonly [string, string, string, string];
  /** Descriptions des photos, pour les lecteurs d'écran. */
  alts: readonly [string, string, string, string];
};

/* Mêmes mots que la série « Le chantier avance » des réseaux (02/11/2026) ; l'arabe est à faire
   relire par un locuteur natif. Seulement l'année, jamais le mois : les photos ont quelques mois. */
export const TEXTES_CHANTIER: Record<Langue, Texte> = {
  fr: {
    kicker: "Avancement du chantier · 2026",
    titre: "Le chantier avance",
    souligne: "avance",
    texte:
      "Votre villa, votre entrée, votre piscine, votre jardin : le domaine CITYSTAR en 2026, au km 11 de la route de Fès.",
    livraison: (m) => `Première villa livrée en ${m}.`,
    note: "Photos réelles du domaine, 2026.",
    legendes: ["Votre villa.", "Votre entrée.", "Votre piscine.", "Votre jardin."],
    alts: [
      "Villa CITYSTAR en construction : façade, baies vitrées et piscine",
      "Entrée d’une villa CITYSTAR, avec son claustra et ses appliques",
      "Piscine privée d’une villa CITYSTAR, palmiers et gazon",
      "Jardin d’une villa CITYSTAR : olivier et palmiers plantés",
    ],
  },
  en: {
    kicker: "Construction progress · 2026",
    titre: "The build is moving forward",
    souligne: "moving forward",
    texte:
      "Your villa, your entrance, your pool, your garden: the CITYSTAR estate in 2026, at km 11 on the Route de Fès.",
    livraison: (m) => `First villa delivered in ${m}.`,
    note: "Real photos of the estate, 2026.",
    legendes: ["Your villa.", "Your entrance.", "Your pool.", "Your garden."],
    alts: [
      "CITYSTAR villa under construction: façade, glazed openings and pool",
      "Entrance of a CITYSTAR villa, with its screen and wall lights",
      "Private pool of a CITYSTAR villa, palm trees and lawn",
      "Garden of a CITYSTAR villa: olive tree and palm trees planted",
    ],
  },
  es: {
    kicker: "Avance de las obras · 2026",
    titre: "La obra avanza",
    souligne: "avanza",
    texte:
      "Su villa, su entrada, su piscina, su jardín: el dominio CITYSTAR en 2026, en el km 11 de la carretera de Fez.",
    livraison: (m) => `Primera villa entregada en ${m}.`,
    note: "Fotos reales del dominio, 2026.",
    legendes: ["Su villa.", "Su entrada.", "Su piscina.", "Su jardín."],
    alts: [
      "Villa CITYSTAR en construcción: fachada, ventanales y piscina",
      "Entrada de una villa CITYSTAR, con su celosía y sus apliques",
      "Piscina privada de una villa CITYSTAR, palmeras y césped",
      "Jardín de una villa CITYSTAR: olivo y palmeras plantados",
    ],
  },
  it: {
    kicker: "Avanzamento del cantiere · 2026",
    titre: "Il cantiere avanza",
    souligne: "avanza",
    texte:
      "La sua villa, il suo ingresso, la sua piscina, il suo giardino: il complesso CITYSTAR nel 2026, al km 11 della strada per Fès.",
    livraison: (m) => `Consegna della prima villa: ${m}.`,
    note: "Foto reali del complesso, 2026.",
    legendes: ["La sua villa.", "Il suo ingresso.", "La sua piscina.", "Il suo giardino."],
    alts: [
      "Villa CITYSTAR in costruzione: facciata, vetrate e piscina",
      "Ingresso di una villa CITYSTAR, con frangisole e applique",
      "Piscina privata di una villa CITYSTAR, palme e prato",
      "Giardino di una villa CITYSTAR: ulivo e palme già piantati",
    ],
  },
  nl: {
    kicker: "Voortgang van de bouw · 2026",
    titre: "De bouw vordert",
    souligne: "vordert",
    texte:
      "Uw villa, uw entree, uw zwembad, uw tuin: het CITYSTAR-domein in 2026, op km 11 van de Route de Fès.",
    livraison: (m) => `Eerste villa opgeleverd in ${m}.`,
    note: "Echte foto’s van het domein, 2026.",
    legendes: ["Uw villa.", "Uw entree.", "Uw zwembad.", "Uw tuin."],
    alts: [
      "CITYSTAR-villa in aanbouw: gevel, glazen puien en zwembad",
      "Entree van een CITYSTAR-villa, met lamellen en wandlampen",
      "Privézwembad van een CITYSTAR-villa, palmen en gazon",
      "Tuin van een CITYSTAR-villa: olijfboom en palmen geplant",
    ],
  },
  no: {
    kicker: "Byggefremdrift · 2026",
    titre: "Byggingen går framover",
    souligne: "framover",
    texte:
      "Din villa, din inngang, ditt basseng, din hage: CITYSTAR-området i 2026, ved km 11 på Route de Fès.",
    livraison: (m) => `Første villa overlevert i ${m}.`,
    note: "Ekte bilder fra området, 2026.",
    legendes: ["Din villa.", "Din inngang.", "Ditt basseng.", "Din hage."],
    alts: [
      "CITYSTAR-villa under bygging: fasade, store vindusflater og basseng",
      "Inngangen til en CITYSTAR-villa, med lameller og vegglamper",
      "Privat basseng ved en CITYSTAR-villa, palmer og plen",
      "Hagen til en CITYSTAR-villa: oliventre og palmer plantet",
    ],
  },
  ar: {
    kicker: "تقدّم الأشغال · 2026",
    titre: "الأشغال تتقدّم",
    souligne: "تتقدّم",
    texte: "فيلتكم، مدخلكم، مسبحكم، حديقتكم: مشروع سيتي ستار في 2026، عند الكيلومتر 11 من طريق فاس.",
    livraison: (m) => `تسليم أول فيلا في ${m}.`,
    note: "صور حقيقية من المشروع، 2026.",
    legendes: ["فيلتكم.", "مدخلكم.", "مسبحكم.", "حديقتكم."],
    alts: [
      "فيلا سيتي ستار في طور البناء: الواجهة والنوافذ الزجاجية والمسبح",
      "مدخل فيلا سيتي ستار",
      "المسبح الخاص لفيلا سيتي ستار، مع النخيل والعشب",
      "حديقة فيلا سيتي ستار: شجرة زيتون ونخيل",
    ],
  },
};

const PHOTOS = [
  { src: villa, largeur: 1200, hauteur: 900 },
  { src: entree, largeur: 800, hauteur: 1067 },
  { src: piscine, largeur: 800, hauteur: 1067 },
  { src: jardin, largeur: 800, hauteur: 1067 },
] as const;

/**
 * Avancement du chantier (18/11/2026, repris de BNG IMMO à la demande de l'utilisateur) : les
 * vraies photos du domaine déjà choisies pour les réseaux (P10, P07, P04, P15), avec « 2026 » et
 * jamais le mois. À renouveler avec les photos du suivi mensuel.
 */
export function ChantierSection() {
  const { langue } = useDevise();
  const t = TEXTES_CHANTIER[langue];
  return (
    <section className="ch" aria-labelledby="ch-titre">
      <div className="ch-tete" data-vu="">
        <p className="eyebrow">{t.kicker}</p>
        <h2 id="ch-titre">
          {t.titre.split(t.souligne)[0]}
          <Souligne>{t.souligne}</Souligne>
          {t.titre.split(t.souligne)[1]}
        </h2>
        <p>
          {t.texte} {t.livraison(formatMois(calendrier.livraison, langue))}
        </p>
      </div>
      <ul className="ch-photos">
        {PHOTOS.map(({ src, largeur, hauteur }, i) => (
          <li key={src} data-vu="" style={{ "--i": i } as React.CSSProperties}>
            <figure>
              <img
                src={src}
                alt={t.alts[i]}
                loading="lazy"
                decoding="async"
                width={largeur}
                height={hauteur}
              />
              <figcaption>{t.legendes[i]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="ch-note">{t.note}</p>
    </section>
  );
}
