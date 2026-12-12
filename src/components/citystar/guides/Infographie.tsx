import facade from "@/assets/citystar/rendus/ext-facade-crepuscule.webp";
import chantier from "@/assets/citystar/chantier/P10.webp";
import salon from "@/assets/citystar/rendus/int-salon-double-hauteur.webp";
import portail from "@/assets/citystar/rendus/entree-portail.webp";
import piscine from "@/assets/citystar/chantier/P04.webp";
import suite from "@/assets/citystar/rendus/int-suite-salon.webp";

import type { Chiffre, CleImage, Visuel } from "./visuels";

/* Photos des guides : les rendus du domaine et les vraies photos du chantier (jamais d'image générée). */
const IMAGES: Record<CleImage, string> = { facade, chantier, salon, portail, piscine, suite };

/* Couleurs des parts d'une répartition, de l'encre au sable : elles restent lisibles côte à côte. */
const TEINTES = ["var(--ink)", "var(--bronze)", "var(--bronze-text)", "var(--sand)", "color-mix(in oklab, var(--sand) 45%, #fff)"];

/** Grands chiffres en cartes. */
export function Chiffres({ items, tete = false }: { items: readonly Chiffre[]; tete?: boolean }) {
  return (
    <ul className={`gi-chiffres${tete ? " gi-chiffres--tete" : ""}`}>
      {items.map((c, i) => (
        <li key={c.valeur + c.libelle} data-vu="" style={{ "--i": i } as React.CSSProperties}>
          <strong>{c.valeur}</strong>
          <span>{c.libelle}</span>
        </li>
      ))}
    </ul>
  );
}

/** Un visuel inséré dans une partie du guide. */
export function Infographie({ visuel }: { visuel: Visuel }) {
  switch (visuel.type) {
    case "chiffres":
      return <Chiffres items={visuel.items} />;
    case "etapes":
      return (
        <ol className="gi-etapes" data-vu="">
          {visuel.items.map((e, i) => (
            <li key={e.titre} style={{ "--i": i } as React.CSSProperties}>
              <span className="gi-etape-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <b>{e.titre}</b>
              {e.texte && <span>{e.texte}</span>}
            </li>
          ))}
        </ol>
      );
    case "repartition": {
      const total = visuel.items.reduce((s, l) => s + l.part, 0) || 1;
      return (
        <figure className="gi-repartition" data-vu="trace">
          <figcaption>{visuel.titre}</figcaption>
          <div className="gi-rep-barre" aria-hidden="true">
            {visuel.items.map((l, i) => (
              <span
                key={l.libelle}
                style={
                  {
                    "--part": `${(l.part / total) * 100}%`,
                    "--teinte": TEINTES[i % TEINTES.length],
                    "--i": i,
                  } as React.CSSProperties
                }
              >
                {l.part / total >= 0.12 ? l.affiche : ""}
              </span>
            ))}
          </div>
          <ul className="gi-legende">
            {visuel.items.map((l, i) => (
              <li key={l.libelle}>
                <i style={{ background: TEINTES[i % TEINTES.length] }} aria-hidden="true" />
                <span>{l.libelle}</span>
                <b>{l.affiche}</b>
              </li>
            ))}
          </ul>
          {visuel.note && <p className="gi-note">{visuel.note}</p>}
        </figure>
      );
    }
    case "barres": {
      const max = Math.max(...visuel.items.map((l) => l.part), 1);
      return (
        <figure className="gi-barres" data-vu="trace">
          <figcaption>{visuel.titre}</figcaption>
          <ul>
            {visuel.items.map((l, i) => (
              <li key={l.libelle}>
                <span>{l.libelle}</span>
                <span className="gi-piste" aria-hidden="true">
                  <span
                    style={
                      { "--part": `${Math.max((l.part / max) * 100, 2)}%`, "--i": i } as React.CSSProperties
                    }
                  />
                </span>
                <b>{l.affiche}</b>
              </li>
            ))}
          </ul>
          {visuel.note && <p className="gi-note">{visuel.note}</p>}
        </figure>
      );
    }
    case "image":
      return (
        <figure className="gi-image" data-vu="">
          <img src={IMAGES[visuel.image]} alt={visuel.legende} loading="lazy" decoding="async" />
          <figcaption>{visuel.legende}</figcaption>
        </figure>
      );
  }
}
