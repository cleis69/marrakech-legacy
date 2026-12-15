import {
  Armchair,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  SunMedium,
  Trees,
  TreePalm,
  Waves,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  calendrier,
  contact,
  engagements,
  formatMois,
  formatPart,
  formatPrix,
  formatSurface,
  fourchetteVillas,
  gaucheADroite,
  type Langue,
  prixVilla,
  prixVillas,
  programme,
  reservation,
  typeDepart,
  uniteMinutes,
  villasRestantes,
} from "@/config/citystar";
import chantierVilla from "@/assets/citystar/chantier/P10.webp";
import chantierEntree from "@/assets/citystar/chantier/P07.webp";
import chantierPiscine from "@/assets/citystar/chantier/P04.webp";
import chantierJardin from "@/assets/citystar/chantier/P15.webp";
import piscineSm from "@/assets/citystar/rendus-sm/ext-piscine-jour.webp";
import piscineLg from "@/assets/citystar/rendus/ext-piscine-jour.webp";
import soirSm from "@/assets/citystar/rendus-sm/ext-piscine-soir.webp";
import soirLg from "@/assets/citystar/rendus/ext-piscine-soir.webp";
import facadeSm from "@/assets/citystar/rendus-sm/ext-facade-entree.webp";
import facadeLg from "@/assets/citystar/rendus/ext-facade-entree.webp";
import crepusculeSm from "@/assets/citystar/rendus-sm/ext-facade-crepuscule.webp";
import crepusculeLg from "@/assets/citystar/rendus/ext-facade-crepuscule.webp";
import jardinSm from "@/assets/citystar/rendus-sm/ext-facade-jardin.webp";
import jardinLg from "@/assets/citystar/rendus/ext-facade-jardin.webp";
import pergolaSm from "@/assets/citystar/rendus-sm/ext-pergola-jour.webp";
import pergolaLg from "@/assets/citystar/rendus/ext-pergola-jour.webp";
import domaineSm from "@/assets/citystar/rendus-sm/ext-terrasses-cactus.webp";
import salonSm from "@/assets/citystar/rendus-sm/int-salon-double-hauteur.webp";
import salonLg from "@/assets/citystar/rendus/int-salon-double-hauteur.webp";
import cuisineSm from "@/assets/citystar/rendus-sm/int-cuisine.webp";
import cuisineLg from "@/assets/citystar/rendus/int-cuisine.webp";
import repasSm from "@/assets/citystar/rendus-sm/int-salle-a-manger.webp";
import repasLg from "@/assets/citystar/rendus/int-salle-a-manger.webp";
import chambreSm from "@/assets/citystar/rendus-sm/int-chambre-jour.webp";
import chambreLg from "@/assets/citystar/rendus/int-chambre-jour.webp";
import suiteSm from "@/assets/citystar/rendus-sm/int-chambre-bois.webp";
import suiteLg from "@/assets/citystar/rendus/int-chambre-bois.webp";
import bainSm from "@/assets/citystar/rendus-sm/int-bain-baignoire.webp";
import bainLg from "@/assets/citystar/rendus/int-bain-baignoire.webp";

import { Souligne } from "../Accents";
import { TEXTES_CHANTIER } from "../ChantierSection";
import { CLASSE_DEMANDE, CLASSE_SANS_BARRE, ID_DEMANDE } from "../contexte";
import { useDevise } from "../currency";
import { LocationMap, type Place } from "../LocationMap";
import { FormulaireEtapes } from "./FormulaireEtapes";
import { LienWhatsApp, useDemanderDossier } from "./sections";
import { textesDossier } from "./textes";
import { textesModele } from "./textesModele";

/*
 * Page d'atterrissage refaite le 15/12/2026 sur le modèle demandé par l'utilisateur : même ordre et
 * même disposition des blocs, dans le style CITYSTAR, avec nos textes, nos images et nos chiffres
 * (config). L'acompte est le seul palier de paiement confirmé : le solde n'est jamais découpé.
 */

const acompte = reservation.paliers.find((palier) => palier.etape === "reservation")?.part ?? null;

function useModele() {
  const { langue } = useDevise();
  return { langue, t: textesModele[langue], d: textesDossier[langue] };
}

/** « 525–565 m² » et « 4–5 », comme ailleurs sur la page. */
function fourchettes(langue: Langue) {
  const [surfaceMin, surfaceMax] = fourchetteVillas("surfaceConstruiteM2");
  const [suitesMin, suitesMax] = fourchetteVillas("suites");
  return {
    surface: gaucheADroite(`${surfaceMin}–${surfaceMax} m²`, langue),
    suites: gaucheADroite(`${suitesMin}–${suitesMax}`, langue),
    terrain: formatSurface(programme.terrainMaxM2, langue),
  };
}

function Titre({ id, lignes }: { id: string; lignes: readonly string[] }) {
  return (
    <h2 id={id}>
      {lignes[0]} <span className="ton">{lignes.slice(1).join(" ")}</span>
    </h2>
  );
}

function Bouton({ children, clair = false }: { children: React.ReactNode; clair?: boolean }) {
  const demander = useDemanderDossier();
  return (
    <button type="button" className={`mo-bouton${clair ? " is-clair" : ""}`} onClick={demander}>
      {children} <ArrowRight aria-hidden="true" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Ouverture : le titre et le prix à gauche, les photos à droite     */
/* ------------------------------------------------------------------ */

/* Que des vues de la villa (15/12/2026, demande de l'utilisateur) : elle doit toujours se voir ici. */
const VUES = [
  { sm: piscineSm, lg: piscineLg },
  { sm: soirSm, lg: soirLg },
  { sm: crepusculeSm, lg: crepusculeLg },
  { sm: jardinSm, lg: jardinLg },
];

const ICONES = [Waves, BedDouble, Bath, Trees, Armchair, SunMedium, ShieldCheck, TreePalm];

function Diaporama() {
  const { langue, t } = useModele();
  const [vue, setVue] = useState(0);
  /* Seules les photos déjà vues et la suivante sont chargées. */
  const [chargees, setChargees] = useState(1);
  const [arret, setArret] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setArret(true);
  }, []);
  useEffect(() => {
    setChargees((n) => Math.max(n, Math.min(vue + 2, VUES.length)));
    if (arret) return;
    const minuteur = window.setTimeout(() => setVue((v) => (v + 1) % VUES.length), 5000);
    return () => window.clearTimeout(minuteur);
  }, [vue, arret]);

  const choisir = (i: number) => {
    setChargees(VUES.length);
    setArret(true);
    setVue(i);
  };

  return (
    <div className="mo-photos">
      {VUES.slice(0, chargees).map((photo, i) => (
        <img
          key={photo.sm}
          className={i === vue ? "is-vue" : undefined}
          src={photo.sm}
          srcSet={`${photo.sm} 800w, ${photo.lg} 1600w`}
          sizes="(max-width: 900px) 100vw, 60vw"
          alt=""
          fetchPriority={i === 0 ? "high" : "auto"}
          /* La première photo s'affiche avec la page : en différé, le cadre restait vide un instant. */
          decoding={i === 0 ? "sync" : "async"}
          width="1600"
          height="900"
        />
      ))}
      <p className="mo-pastille">{t.hero.pastille(programme.trajetMaxMinutes)}</p>
      <div className="mo-photos-bas">
        <p className="mo-preuve">
          <Check aria-hidden="true" />
          {t.hero.preuve(formatPart(engagements.fondsPropres, langue))}
        </p>
        <div className="mo-points">
          {VUES.map((photo, i) => (
            <button
              key={photo.sm}
              type="button"
              aria-label={t.hero.photo(i + 1)}
              aria-current={i === vue}
              onClick={() => choisir(i)}
            />
          ))}
          <button
            type="button"
            className="mo-pause"
            aria-label={arret ? t.hero.lecture : t.hero.pause}
            onClick={() => setArret((a) => !a)}
          >
            {arret ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ModeleOuverture() {
  const { langue, t, d } = useModele();
  const { devise, taux } = useDevise();
  const f = fourchettes(langue);
  /* L'euro fait foi ; la contre-valeur dans la devise de la langue est en petit, marquée « ≈ ». */
  const contreValeur = prixVilla(typeDepart, devise, taux);
  return (
    <section className={`mo-ouverture ${CLASSE_SANS_BARRE}`} aria-labelledby="mo-titre">
      <div className="mo-titre">
        <h1 id="mo-titre">
          <span className="sr-only">CITYSTAR — </span>
          {t.hero.titre}{" "}
          <span className="ton">
            {t.hero.avant}
            <Souligne>{t.hero.mot}</Souligne>
            {t.hero.apres}
          </span>
        </h1>
        <p>{t.hero.phrase(f.surface, f.terrain)}</p>
      </div>
      <Diaporama />
      <div className="mo-prise">
        <dl className="mo-faits">
          <div className="mo-prix">
            <dt>{t.hero.aPartirDe}</dt>
            <dd>
              <span className="mo-entoure">
                {formatPrix(prixVillas[typeDepart].EUR, "EUR", langue)}
                <svg viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M128 5C70-1 9 12 6 39c-3 25 46 37 106 35 58-2 103-14 102-38C213 13 160 3 96 9" />
                </svg>
              </span>
              {contreValeur.approximatif && (
                <small>≈ {formatPrix(contreValeur.montant, devise, langue)}</small>
              )}
            </dd>
          </div>
          <div>
            <dt>{t.hero.livraison}</dt>
            <dd>{formatMois(calendrier.livraison, langue)}</dd>
          </div>
        </dl>
        <div className="mo-actions">
          <Bouton>{d.parcours.cta}</Bouton>
          <a className="mo-second" href="#la-villa">
            {t.hero.voir} <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
      <ul className="mo-atouts">
        {t.atouts(f.suites, f.terrain).map((atout, i) => {
          const Icone = ICONES[i] ?? Check;
          return (
            <li key={atout}>
              <Icone aria-hidden="true" />
              <span>{atout}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2 et 10. Le formulaire dans son cadre sombre                         */
/* ------------------------------------------------------------------ */

/** Le nombre de villas restantes (config) et sa jauge, en tête du formulaire. */
function Compteur() {
  const { t } = useModele();
  return (
    <div className="mo-compteur">
      <p>{t.formulaire.compteur(villasRestantes, programme.nombreVillas)}</p>
      <div aria-hidden="true">
        {Array.from({ length: programme.nombreVillas }, (_, i) => (
          <i key={i} className={i < villasRestantes ? "is-libre" : undefined} />
        ))}
      </div>
    </div>
  );
}

export function ModeleFormulaire() {
  const { t, d } = useModele();
  return (
    <section className="mo-form" aria-labelledby="mo-form-titre">
      <div className="mo-form-tete">
        <p className="vp-kicker">{d.contenu.kicker}</p>
        <Titre id="mo-form-titre" lignes={t.formulaire.titre} />
      </div>
      <div className="mo-form-carte">
        <FormulaireEtapes id={ID_DEMANDE} classe={CLASSE_DEMANDE} entete={<Compteur />} />
      </div>
      <div className="mo-form-suite">
        <h3>{d.contenu.ensuite}</h3>
        <ol className="mo-etapes">
          {d.contenu.etapes.map((etape, i) => (
            <li key={etape.titre}>
              <span aria-hidden="true">{i + 1}</span>
              <div>
                <strong>{etape.titre}</strong>
                <p>{etape.texte}</p>
              </div>
            </li>
          ))}
        </ol>
        <h3>{t.formulaire.recevez}</h3>
        <ul className="mo-recevez">
          {t.formulaire.elements.map((element) => (
            <li key={element}>
              <Check aria-hidden="true" />
              {element}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ModeleFinal() {
  const { langue, d } = useModele();
  return (
    <section className="mo-form mo-form--final" aria-labelledby="mo-final-titre">
      <div className="mo-form-tete">
        <p className="vp-kicker">{d.parcours.final.kicker}</p>
        <h2 id="mo-final-titre">{d.parcours.final.titre}</h2>
        <p>{d.parcours.final.texte}</p>
      </div>
      <div className="mo-form-carte">
        <FormulaireEtapes id={`${ID_DEMANDE}-fin`} classe={CLASSE_DEMANDE} entete={<Compteur />} />
      </div>
      <div className="mo-form-suite mo-contact">
        <h3>{d.parcours.final.question}</h3>
        <LienWhatsApp className="mo-second">
          <MessageCircle aria-hidden="true" /> {d.parcours.bulleWhatsapp}
        </LienWhatsApp>
        <a className="mo-second" href={`tel:${contact.telephone}`}>
          <Phone aria-hidden="true" /> {gaucheADroite(contact.telephoneAffiche, langue)}
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. L'échéancier à calculer                                           */
/* ------------------------------------------------------------------ */

const PRIX = Object.values(prixVillas)
  .map((prix) => prix.EUR)
  .sort((a, b) => a - b);
const PAS = 10_000;

export function ModeleCalcul() {
  const { langue, t } = useModele();
  const { t: site } = useDevise();
  const [prix, setPrix] = useState(PRIX[0] ?? 0);
  if (acompte == null) return null;
  const euros = (montant: number) => formatPrix(Math.round(montant), "EUR", langue);
  const etapes = site.livraison.etapes;
  const part = formatPart(acompte, langue);
  return (
    <section className="mo-calcul" aria-labelledby="mo-calcul-titre">
      <div className="mo-calcul-tete">
        <p className="vp-kicker">{t.calcul.kicker}</p>
        <Titre id="mo-calcul-titre" lignes={t.calcul.titre} />
        <p>{t.calcul.intro(part)}</p>
        <label htmlFor="mo-prix">{t.calcul.prix}</label>
        <output htmlFor="mo-prix">{euros(prix)}</output>
        <input
          id="mo-prix"
          type="range"
          min={PRIX[0]}
          max={PRIX[PRIX.length - 1]}
          step={PAS}
          value={prix}
          aria-valuetext={euros(prix)}
          onChange={(event) => setPrix(Number(event.target.value))}
        />
        <div className="mo-puces">
          {PRIX.map((exemple) => (
            <button
              key={exemple}
              type="button"
              aria-pressed={prix === exemple}
              onClick={() => setPrix(exemple)}
            >
              {euros(exemple)}
            </button>
          ))}
        </div>
      </div>
      <div className="mo-calcul-carte">
        <div className="mo-barre" aria-hidden="true">
          <span style={{ flexGrow: acompte }}>{part}</span>
          <span style={{ flexGrow: 1 - acompte }}>{formatPart(1 - acompte, langue)}</span>
        </div>
        <ol>
          <li>
            <span className="mo-num" aria-hidden="true">
              1
            </span>
            <p>{t.calcul.reservation}</p>
            <strong>{euros(prix * acompte)}</strong>
          </li>
          <li>
            <span className="mo-num" aria-hidden="true">
              2
            </span>
            <div>
              <p>{t.calcul.solde}</p>
              <ul>
                {[etapes.fondations, etapes.grosOeuvre, etapes.finitions, t.calcul.cles].map(
                  (etape) => (
                    <li key={etape}>{etape}</li>
                  ),
                )}
              </ul>
            </div>
            <strong>{euros(prix - prix * acompte)}</strong>
          </li>
        </ol>
        <p className="mo-note">{t.calcul.note}</p>
        <Bouton>{t.calcul.cta}</Bouton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Le chantier et le promoteur, sur fond sombre                      */
/* ------------------------------------------------------------------ */

/* Vraies photos du domaine, dans l'ordre de TEXTES_CHANTIER : villa, entrée, piscine, jardin. */
const PHOTOS_CHANTIER = [chantierVilla, chantierEntree, chantierPiscine, chantierJardin];

export function ModeleChantier() {
  const { langue, t } = useModele();
  const c = TEXTES_CHANTIER[langue];
  const f = fourchettes(langue);
  const chiffres = t.chantier.chiffres(
    formatPart(engagements.fondsPropres, langue),
    programme.nombreVillas,
    f.terrain,
  );
  return (
    <section className="mo-chantier" aria-labelledby="mo-chantier-titre">
      <div className="mo-cadre">
        <div className="mo-tete">
          <div>
            <p className="vp-kicker">{c.kicker}</p>
            <Titre id="mo-chantier-titre" lignes={t.chantier.titre} />
          </div>
          <p>{t.chantier.intro}</p>
        </div>
        <ul className="mo-chiffres">
          {chiffres.map((chiffre) => (
            <li key={chiffre.fort}>
              <strong>{chiffre.fort}</strong>
              <p>{chiffre.texte}</p>
            </li>
          ))}
        </ul>
        <ul className="mo-reelles">
          {PHOTOS_CHANTIER.map((photo, i) => (
            <li key={photo}>
              <img src={photo} alt={c.alts[i]} loading="lazy" decoding="async" />
              <span className="mo-annee">2026</span>
              <span className="mo-legende">{c.legendes[i]}</span>
            </li>
          ))}
        </ul>
        <p className="mo-note">{c.note}</p>
        <div className="mo-temoin">
          <img src={domaineSm} alt="" loading="lazy" decoding="async" />
          <div>
            <p className="vp-kicker">{t.chantier.aujourdhui}</p>
            <h3>{t.chantier.temoin}</h3>
            <p>{t.chantier.temoinTexte}</p>
          </div>
          <Bouton clair>{t.chantier.cta}</Bouton>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. La villa, pièce par pièce                                         */
/* ------------------------------------------------------------------ */

/* `nom` : rang de la pièce dans textes.ts (parcours.villa.pieces). */
const PIECES = [
  { nom: 2, sm: facadeSm, lg: facadeLg },
  { nom: 0, sm: salonSm, lg: salonLg },
  { nom: 6, sm: cuisineSm, lg: cuisineLg },
  { nom: 7, sm: repasSm, lg: repasLg },
  { nom: 3, sm: chambreSm, lg: chambreLg },
  { nom: 5, sm: suiteSm, lg: suiteLg },
  { nom: 8, sm: bainSm, lg: bainLg },
  { nom: 1, sm: piscineSm, lg: piscineLg },
];

export function ModeleVilla() {
  const { t, d } = useModele();
  const v = d.parcours.villa;
  const bande = useRef<HTMLOListElement>(null);
  const defiler = (sens: 1 | -1) => {
    const liste = bande.current;
    const carte = liste?.querySelector("li");
    if (!liste || !carte) return;
    const droiteAGauche = getComputedStyle(liste).direction === "rtl" ? -1 : 1;
    liste.scrollBy({ left: sens * droiteAGauche * (carte.clientWidth + 16), behavior: "smooth" });
  };
  return (
    <section id="la-villa" className="mo-villa" aria-labelledby="mo-villa-titre">
      <div className="mo-tete">
        <div>
          <p className="vp-kicker">{v.kicker}</p>
          <Titre id="mo-villa-titre" lignes={v.titre} />
        </div>
        <div className="mo-fleches">
          <button type="button" aria-label={t.villa.precedent} onClick={() => defiler(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label={t.villa.suivant} onClick={() => defiler(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol className="mo-pieces" ref={bande}>
        {PIECES.map((piece, i) => (
          <li key={piece.sm}>
            <img
              src={piece.sm}
              srcSet={`${piece.sm} 800w, ${piece.lg} 1600w`}
              sizes="(max-width: 900px) 84vw, 52vw"
              alt=""
              loading="lazy"
              decoding="async"
              width="1600"
              height="900"
            />
            <p>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {v.pieces[piece.nom]}
            </p>
          </li>
        ))}
      </ol>
      <div className={`mo-fin ${CLASSE_SANS_BARRE}`}>
        <p>{t.villa.fin}</p>
        <Bouton>{d.parcours.cta}</Bouton>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Dehors : la mosaïque                                              */
/* ------------------------------------------------------------------ */

export function ModeleDehors() {
  const { langue, t } = useModele();
  const o = t.dehors;
  const f = fourchettes(langue);
  const photos = [
    { ...o.piscine, sm: soirSm, lg: soirLg },
    { ...o.terrasses, sm: pergolaSm, lg: pergolaLg },
    { titre: o.jardin.titre, pastilles: o.jardin.pastilles(f.terrain), sm: jardinSm, lg: jardinLg },
  ];
  const icones = [ShieldCheck, SunMedium, TreePalm];
  return (
    <section className="mo-dehors" aria-labelledby="mo-dehors-titre">
      <div className="mo-tete">
        <div>
          <p className="vp-kicker">{o.kicker}</p>
          <Titre id="mo-dehors-titre" lignes={o.titre} />
        </div>
      </div>
      <ul className="mo-mosaique">
        {photos.map((photo) => (
          <li key={photo.titre} className="mo-grande">
            <img
              src={photo.sm}
              srcSet={`${photo.sm} 800w, ${photo.lg} 1600w`}
              sizes="(max-width: 900px) 100vw, 60vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>{photo.titre}</h3>
              <p>
                {photo.pastilles.map((pastille) => (
                  <span key={pastille}>{pastille}</span>
                ))}
              </p>
            </div>
          </li>
        ))}
        {o.petites(programme.nombreVillas).map((petite, i) => {
          const Icone = icones[i] ?? Check;
          return (
            <li key={petite.titre} className="mo-petite">
              <Icone aria-hidden="true" />
              <h3>{petite.titre}</h3>
              <p>{petite.texte}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. L'emplacement : la durée en très grand, la carte à droite         */
/* ------------------------------------------------------------------ */

export function ModeleLieu() {
  const { langue, t } = useModele();
  const { t: site } = useDevise();
  const [lieu, setLieu] = useState<Place | null>(null);
  const l = site.localisation;
  const minutes = programme.trajetMaxMinutes;
  const lignes: { id: Place; titre: string; note: string }[] = [
    { id: "med", titre: l.lieux.med.titre, note: l.lieux.med.note(minutes) },
    { id: "air", titre: l.lieux.air.titre, note: l.lieux.air.note(minutes) },
    { id: "palm", titre: l.lieux.palm.titre, note: l.lieux.palm.note },
  ];
  return (
    <section id="localisation" className="mo-lieu" aria-labelledby="mo-lieu-titre">
      <div>
        <p className="vp-kicker">{l.label}</p>
        <Titre id="mo-lieu-titre" lignes={l.titre} />
        <p className="mo-duree">
          <small>{t.lieu.moinsDe}</small>
          <span>
            {minutes}
            <em>{uniteMinutes(langue)}</em>
          </span>
        </p>
        <p className="mo-trajet">
          <span>CITYSTAR</span>
          <i aria-hidden="true" />
          <span>{l.lieux.med.titre}</span>
        </p>
        <ul>
          {lignes.map((ligne) => (
            <li key={ligne.id}>
              <button
                type="button"
                aria-pressed={lieu === ligne.id}
                onClick={() => setLieu(lieu === ligne.id ? null : ligne.id)}
              >
                <span>{ligne.titre}</span>
                <strong>{ligne.note}</strong>
              </button>
            </li>
          ))}
        </ul>
        <p className="mo-note">{l.schema}</p>
      </div>
      <LocationMap selected={lieu} onSelect={setLieu} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Le choix qui se réduit, sur fond sombre                           */
/* ------------------------------------------------------------------ */

export function ModeleChoix() {
  const { langue, t, d } = useModele();
  const f = fourchettes(langue);
  return (
    <section className={`mo-choix ${CLASSE_SANS_BARRE}`} aria-labelledby="mo-choix-titre">
      <div className="mo-cadre">
        <p className="vp-kicker">{t.choix.kicker}</p>
        <Titre id="mo-choix-titre" lignes={t.choix.titre(villasRestantes)} />
        <ol>
          {t.choix.colonnes(f.surface, f.suites).map((colonne, i) => (
            <li key={colonne.titre}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{colonne.titre}</h3>
              <p>{colonne.texte}</p>
            </li>
          ))}
        </ol>
        <div className="mo-fin">
          <p>{t.choix.phrase}</p>
          <Bouton clair>{d.parcours.cta}</Bouton>
        </div>
      </div>
    </section>
  );
}
