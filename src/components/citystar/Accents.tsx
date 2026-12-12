import { engagements, formatPart, type Langue } from "@/config/citystar";
import notaire from "@/assets/citystar/rendus-sm/entree-portail.webp";
import fonds from "@/assets/citystar/chantier/P10.webp";
import credit from "@/assets/citystar/rendus-sm/int-salon-double-hauteur.webp";
import livre from "@/assets/citystar/rendus-sm/ext-facade-crepuscule.webp";
import b1 from "@/assets/citystar/rendus-sm/ext-piscine-jour.webp";
import b2 from "@/assets/citystar/rendus-sm/int-cuisine.webp";
import b3 from "@/assets/citystar/rendus-sm/ext-pergola-jour.webp";
import b4 from "@/assets/citystar/rendus-sm/int-suite-claire.webp";
import b5 from "@/assets/citystar/rendus-sm/ext-terrasses-cactus.webp";
import b6 from "@/assets/citystar/rendus-sm/int-bain-marbre.webp";
import b7 from "@/assets/citystar/rendus-sm/ext-piscine-crepuscule.webp";
import b8 from "@/assets/citystar/rendus-sm/int-salle-a-manger.webp";

import { useDevise } from "./currency";
import { textesDossier } from "./dossier/textes";

/*
 * Éléments de mise en page repris de l'esprit des sites demandés par l'utilisateur le 18/11/2026
 * (BNG IMMO et Panthera Designer), dans le style CITYSTAR : un mot souligné d'un trait tracé à la
 * main, des cartes numérotées sur photo en bande, et un bandeau de photos qui défile. Aucun texte ni
 * image de ces sites. En mouvement réduit, rien ne bouge (voir accents.css).
 */

/** Un mot souligné d'un trait qui se trace quand le titre arrive à l'écran. */
export function Souligne({ children }: { children: React.ReactNode }) {
  return (
    <span className="sg" data-vu="trace">
      {children}
      <svg className="sg-trait" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9.5C38 4 78 3.2 118 5.6c26 1.6 52 3.4 80-.8" pathLength="1" />
      </svg>
    </span>
  );
}

const TITRES: Record<Langue, { kicker: string; debut: string; mot: string; fin: string }> = {
  fr: { kicker: "Pourquoi CITYSTAR", debut: "Acheter sur plan,", mot: "sereinement", fin: "." },
  en: { kicker: "Why CITYSTAR", debut: "Buying off-plan,", mot: "with peace of mind", fin: "." },
  es: { kicker: "Por qué CITYSTAR", debut: "Comprar sobre plano,", mot: "con tranquilidad", fin: "." },
  it: { kicker: "Perché CITYSTAR", debut: "Comprare su progetto,", mot: "in serenità", fin: "." },
  nl: { kicker: "Waarom CITYSTAR", debut: "Kopen op plan,", mot: "met een gerust hart", fin: "." },
  no: { kicker: "Hvorfor CITYSTAR", debut: "Kjøpe på tegning,", mot: "trygt", fin: "." },
  ar: { kicker: "لماذا سيتي ستار", debut: "الشراء على التصميم،", mot: "بكل اطمئنان", fin: "." },
};

const PHOTOS_GARANTIES = [notaire, fonds, credit, livre];

/** Les quatre garanties en cartes numérotées 01 à 04 sur photo, en bande que l'on fait défiler. */
export function GarantiesNumerotees() {
  const { langue } = useDevise();
  const t = textesDossier[langue];
  const titre = TITRES[langue];
  const garanties = t.garanties(formatPart(engagements.fondsPropres, langue));
  return (
    <section className="gn" aria-labelledby="gn-titre">
      <div className="gn-tete" data-vu="">
        <p className="eyebrow">{titre.kicker}</p>
        <h2 id="gn-titre">
          {titre.debut}{" "}
          <span className="ton">
            <Souligne>{titre.mot}</Souligne>
            {titre.fin}
          </span>
        </h2>
      </div>
      <ol className="gn-bande">
        {garanties.map((g, i) => (
          <li key={g.titre} data-vu="" style={{ "--i": i } as React.CSSProperties}>
            <img src={PHOTOS_GARANTIES[i]} alt="" loading="lazy" decoding="async" />
            <span className="gn-voile" aria-hidden="true" />
            <span className="gn-numero" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="gn-repere" aria-hidden="true">
              [{String(i + 1).padStart(2, "0")}]
            </span>
            <div className="gn-texte">
              <h3>{g.titre}</h3>
              <p>{g.texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const BANDEAU = [b1, b2, b3, b4, b5, b6, b7, b8];

/** Bandeau de photos du domaine qui défile sans fin (décoratif : les photos sont aussi dans la page). */
export function BandeauPhotos() {
  return (
    <section className="bp" aria-hidden="true">
      <div className="bp-piste">
        {[...BANDEAU, ...BANDEAU].map((src, i) => (
          <img key={i} src={src} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </section>
  );
}
