import { ArrowRight, Clock, MessageCircle, Video } from "lucide-react";
import { useState } from "react";

import aerien from "@/assets/citystar/rendus/ext-aerien-piscine.webp";
import facade from "@/assets/citystar/rendus/ext-facade-crepuscule.webp";
import pergola from "@/assets/citystar/rendus/ext-pergola-jour.webp";
import salon from "@/assets/citystar/rendus/int-salon.webp";
import portail from "@/assets/citystar/rendus/entree-portail.webp";
import piscine from "@/assets/citystar/rendus/ext-piscine-soir.webp";
import suite from "@/assets/citystar/rendus/int-suite-salon.webp";

import { LienWhatsApp } from "../dossier/sections";
import { chemin, Lien, slug } from "../liens";
import { merci } from "../merci";
import { PageHeader } from "../PageHeader";
import { LienRendezVous } from "../rendezVous";
import { contenuGuides } from "../guides/contenu";
import { cheminGuide, cheminIndex } from "../guides/donnees";
import { type CleGuide, GUIDES, type LangueGuide } from "../guides/slugs";
import { textesGuides } from "../guides/textes";
import { useGuideOuvert, Verrou } from "../guides/Verrou";
import { Chiffres, Infographie } from "../guides/Infographie";
import { type Visuel, visuelsGuides } from "../guides/visuels";
import type { Bloc } from "../guides/types";

/** Parties lisibles sans formulaire ; la suite s'ouvre contre les coordonnées (18/11/2026). */
export const PARTIES_LIBRES = 2;

const IMAGES: Record<CleGuide, string> = {
  acheter: facade,
  surPlan: pergola,
  frais: salon,
  titre: portail,
  fonds: piscine,
  financement: suite,
};

/** Ancre d'un intertitre : « 2. Les frais » → « les-frais ». */
const ancre = (texte: string) =>
  texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Cartes({ langue, sauf }: { langue: LangueGuide; sauf?: CleGuide }) {
  const t = textesGuides[langue];
  const liste = contenuGuides[langue];
  return (
    <ul className="gd-cartes">
      {GUIDES.filter((g) => g.cle !== sauf).map((g, i) => {
        const guide = liste[g.cle];
        return (
          <li key={g.cle} data-vu="" style={{ "--i": i } as React.CSSProperties}>
            <Lien vers={cheminGuide(langue, g[langue])}>
              <img src={IMAGES[g.cle]} alt="" loading="lazy" decoding="async" />
              <span className="gd-carte-texte">
                <small>{t.article.minutes(guide.minutes)}</small>
                <b>{guide.court}</b>
                <span>{guide.description}</span>
                <em>
                  {t.index.lire} <ArrowRight aria-hidden="true" />
                </em>
              </span>
            </Lien>
          </li>
        );
      })}
    </ul>
  );
}

/** La liste des six guides. */
export function GuidesPage({ langue }: { langue: LangueGuide }) {
  const t = textesGuides[langue].index;
  return (
    <>
      <PageHeader kicker={t.kicker} titre={t.h1} intro={t.intro} image={aerien} appel={false} />
      <section className="gd-liste" aria-label={t.kicker}>
        <Cartes langue={langue} />
      </section>
    </>
  );
}

/**
 * Une partie d'un guide, avec son infographie éventuelle (chiffres, frise, barres, photo) après le
 * texte. Composant à part : défini dans la page, il serait recréé à chaque rendu, et les apparitions
 * au défilement perdraient ses éléments.
 */
function Partie({ b, ajout }: { b: Bloc; ajout: { visuel: Visuel; remplace?: boolean } | undefined }) {
  return (
    <section aria-labelledby={ancre(b.titre)}>
      <h2 id={ancre(b.titre)}>{b.titre}</h2>
      {b.paragraphes.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {b.points && !ajout?.remplace && (
        <ul>
          {b.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {ajout && <Infographie visuel={ajout.visuel} />}
    </section>
  );
}

/** Un guide : le texte, ce que cela veut dire chez CITYSTAR, les sources, puis les autres guides. */
export function GuidePage({ langue, cle }: { langue: LangueGuide; cle: CleGuide }) {
  const t = textesGuides[langue].article;
  const guide = contenuGuides[langue][cle];
  const video = merci[langue].video;
  const [ouvert, ouvrir] = useGuideOuvert();
  const [vientDOuvrir, setVientDOuvrir] = useState(false);
  const libres = guide.blocs.slice(0, PARTIES_LIBRES);
  const reserve = guide.blocs.slice(PARTIES_LIBRES);
  const visuels = visuelsGuides[langue][cle];
  /* Tant que le guide est fermé, le sommaire mène au formulaire pour les parties réservées. */
  const lien = (i: number, id: string) => (ouvert || i < PARTIES_LIBRES ? `#${id}` : "#gd-verrou");
  return (
    <>
      <PageHeader
        kicker={t.kicker}
        titre={guide.h1}
        intro={guide.chapeau}
        image={IMAGES[cle]}
        appel={false}
      />
      <article className="gd">
        <nav className="gd-fil" aria-label={t.guides}>
          <Lien vers={chemin(langue, "")}>{t.accueil}</Lien>
          <span aria-hidden="true">/</span>
          <Lien vers={cheminIndex(langue)}>{t.guides}</Lien>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{guide.court}</span>
        </nav>
        <p className="gd-meta">
          <Clock aria-hidden="true" /> {t.minutes(guide.minutes)} · {t.miseAJour}
        </p>
        {/* Les chiffres clés du guide, avant le texte : lisibles sans formulaire. */}
        <div className="gd-tete-chiffres">
          <Chiffres items={visuels.chiffres} tete />
        </div>

        <div className="gd-grille">
          <aside className="gd-sommaire">
            <p>{t.sommaire}</p>
            <ol>
              {guide.blocs.map((b, i) => (
                <li key={b.titre}>
                  <a href={lien(i, ancre(b.titre))}>{b.titre}</a>
                </li>
              ))}
              <li>
                <a href={lien(guide.blocs.length, "chez-citystar")}>{t.citystar}</a>
              </li>
            </ol>
          </aside>

          <div className="gd-corps">
            {libres.map((b, i) => (
              <Partie key={b.titre} b={b} ajout={visuels.parties[i]} />
            ))}

            {!ouvert && (
              <Verrou
                langue={langue}
                guide={guide.court}
                onOuvert={() => {
                  ouvrir();
                  setVientDOuvrir(true);
                }}
              />
            )}

            {/* La suite est dans la page (moteurs de recherche), masquée tant que le guide est fermé. */}
            <div className={`gd-reserve${ouvert ? "" : " is-ferme"}`}>
              {vientDOuvrir && (
                <p className="gd-ouvert" role="status">
                  {t.verrou.merci}
                </p>
              )}
              {reserve.map((b, i) => (
                <Partie key={b.titre} b={b} ajout={visuels.parties[i + PARTIES_LIBRES]} />
              ))}

              <section className="gd-citystar" aria-labelledby="chez-citystar">
                <h2 id="chez-citystar">{t.citystar}</h2>
                <p>{guide.citystar}</p>
              </section>
            </div>

            <p className="gd-avertissement">{t.avertissement}</p>

            <section className="gd-sources" aria-labelledby="gd-sources">
              <h2 id="gd-sources">{t.sources}</h2>
              <ol>
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener">
                      {s.nom}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </article>

      <section className="gd-appel" aria-labelledby="gd-appel">
        <div>
          <h2 id="gd-appel">{t.appel.titre}</h2>
          <p>{t.appel.texte}</p>
          <div className="gd-appel-liens">
            <Lien vers={chemin(langue, slug("dossier", langue))} className="gd-bouton">
              {t.appel.brochure} <ArrowRight aria-hidden="true" />
            </Lien>
            <LienRendezVous page={`guide_${cle}`} className="gd-lien">
              <Video aria-hidden="true" /> {video.titre}
            </LienRendezVous>
            <LienWhatsApp className="gd-lien">
              <MessageCircle aria-hidden="true" /> WhatsApp
            </LienWhatsApp>
          </div>
        </div>
      </section>

      <section className="gd-liste gd-liste--autres" aria-labelledby="gd-autres">
        <h2 id="gd-autres">{t.autres}</h2>
        <Cartes langue={langue} sauf={cle} />
      </section>
    </>
  );
}
