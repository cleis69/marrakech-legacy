import { ArrowRight, Lock } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

import { useDevise } from "../currency";
import { envoyerDemande } from "../demande";
import {
  listeIndicatifs,
  numeroComplet,
  numeroInternational,
  numeroPlausible,
  paysProbable,
} from "../indicatifs";
import { signaler } from "../mesure";
import type { LangueGuide } from "./slugs";
import { textesGuides } from "./textes";

const CLE = "citystar_guides";

/** Vrai si ce navigateur a déjà donné ses coordonnées : les six guides restent alors ouverts. */
function dejaOuvert() {
  try {
    return window.localStorage.getItem(CLE) === "1";
  } catch {
    return false;
  }
}

function retenir() {
  try {
    window.localStorage.setItem(CLE, "1");
  } catch {
    /* Navigation privée : le guide est ouvert pour cette visite seulement. */
  }
}

/**
 * Le guide complet contre les coordonnées (18/11/2026, demande de l'utilisateur) : prénom, nom,
 * e-mail et WhatsApp, tous obligatoires. La demande part dans HubSpot par le relais, avec le guide
 * lu dans le message. Elle n'est pas comptée comme une demande Google Ads (ce n'est pas une
 * demande de brochure) : seul l'événement `guide_debloque` est envoyé à la balise.
 * Le texte entier reste dans la page pour les moteurs de recherche (balisage « payant » dans
 * donnees.ts) ; seule sa suite est masquée tant que le formulaire n'est pas rempli.
 */
export function useGuideOuvert() {
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => setOuvert(dejaOuvert()), []);
  return [ouvert, () => setOuvert(true)] as const;
}

export function Verrou({
  langue,
  guide,
  onOuvert,
}: {
  langue: LangueGuide;
  /** Titre court du guide, écrit dans la fiche HubSpot. */
  guide: string;
  onOuvert: () => void;
}) {
  const { t: site } = useDevise();
  const t = textesGuides[langue].article.verrou;
  const [indicatifs, setIndicatifs] = useState<ReturnType<typeof listeIndicatifs> | null>(null);
  const [pays, setPays] = useState("");
  const [numero, setNumero] = useState("");
  const [numeroSignale, setNumeroSignale] = useState(false);
  const [etat, setEtat] = useState<"repos" | "envoi" | "erreur">("repos");
  const numeroFaux = numero.trim() !== "" && !numeroPlausible(pays, numero);
  const commence = useRef(false);

  useEffect(() => {
    setIndicatifs(listeIndicatifs(langue));
    setPays((actuel) => actuel || paysProbable(langue));
  }, [langue]);

  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (numeroFaux) {
      setNumeroSignale(true);
      signaler("formulaire_incomplet", { formulaire: "guide", champ: "telephone_longueur" });
      return;
    }
    const champs = new FormData(event.currentTarget);
    const texte = (nom: string) => String(champs.get(nom) ?? "").trim();
    const prenom = texte("prenom");
    const nom = texte("nom");
    setEtat("envoi");
    const ok = await envoyerDemande({
      nom: `${prenom} ${nom}`.trim(),
      prenom,
      nomFamille: nom,
      email: texte("email"),
      telephone: numeroComplet(pays, numero),
      message: `Guide acheteur lu : ${guide}.`,
      reponses: {},
      langue,
      consentement: site.contact.consentement,
    });
    if (!ok) {
      setEtat("erreur");
      signaler("formulaire_erreur", { formulaire: "guide" });
      return;
    }
    retenir();
    signaler("guide_debloque", { guide });
    onOuvert();
  }

  return (
    <section className="gd-verrou" aria-labelledby="gd-verrou">
      <Lock aria-hidden="true" />
      <h2 id="gd-verrou">{t.titre}</h2>
      <p>{t.texte}</p>
      <form
        onSubmit={envoyer}
        onFocus={() => {
          if (commence.current) return;
          commence.current = true;
          signaler("formulaire_commence", { formulaire: "guide" });
        }}
      >
        <div className="gd-verrou-ligne">
          <label>
            {t.prenom} <span aria-hidden="true">*</span>
            <input name="prenom" autoComplete="given-name" required />
          </label>
          <label>
            {t.nom} <span aria-hidden="true">*</span>
            <input name="nom" autoComplete="family-name" required />
          </label>
        </div>
        <label>
          {t.email} <span aria-hidden="true">*</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <div className="gd-verrou-tel">
          <label htmlFor="gd-telephone">
            {t.whatsapp} <span aria-hidden="true">*</span>
          </label>
          <div>
            <select
              name="indicatif"
              aria-label={site.contact.indicatif}
              value={pays}
              onChange={(event) => setPays(event.target.value)}
              required={!numeroInternational(numero)}
            >
              <option value="">{site.contact.indicatif}</option>
              {indicatifs?.prioritaires.map(({ pays: code, libelle }) => (
                <option key={code} value={code}>
                  {libelle}
                </option>
              ))}
              {indicatifs && (
                <>
                  <optgroup label={site.contact.europe}>
                    {indicatifs.europe.map(({ pays: code, libelle }) => (
                      <option key={code} value={code}>
                        {libelle}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={site.contact.autresPays}>
                    {indicatifs.monde.map(({ pays: code, libelle }) => (
                      <option key={code} value={code}>
                        {libelle}
                      </option>
                    ))}
                  </optgroup>
                </>
              )}
            </select>
            <input
              id="gd-telephone"
              type="tel"
              name="telephone"
              inputMode="tel"
              autoComplete="tel-national"
              value={numero}
              onChange={(event) => setNumero(event.target.value)}
              required
              aria-invalid={numeroSignale && numeroFaux ? true : undefined}
            />
          </div>
          {numeroSignale && numeroFaux && (
            <p className="gd-verrou-erreur" role="alert">
              {site.contact.numeroIncomplet}
            </p>
          )}
        </div>
        {etat === "erreur" && (
          <p className="gd-verrou-erreur" role="alert">
            {site.contact.erreur}
          </p>
        )}
        <button type="submit" className="gd-bouton" disabled={etat === "envoi"}>
          {etat === "envoi" ? t.envoi : t.bouton} <ArrowRight aria-hidden="true" />
        </button>
        <p className="gd-verrou-accord">{site.contact.consentement}</p>
      </form>
    </section>
  );
}
