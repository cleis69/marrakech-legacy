import { DossierAppel, DossierFormulaire, Bandeau, FicheVilla, Garanties } from "../dossier/sections";
import { QuestionsSection } from "../QuestionsSection";

/**
 * Page d'atterrissage des publicités : une seule action, recevoir la liste des dernières villas
 * disponibles.
 *
 * 09/12/2026, demande de l'utilisateur (« affiche directement le remplissage du formulaire et
 * diminue la longueur totale de la page ») : le formulaire en étapes est la première chose vue,
 * avec un en-tête réduit sur téléphone, et la page passe d'environ 7 900 à 3 500 pixels de haut
 * sur téléphone. Retirés : l'ouverture plein écran (titre, trois chiffres, bouton), la villa pièce
 * par pièce, le calendrier de livraison et la visite 360°. Le 09/12, aucune des 17 visites venues
 * de Meta n'avait cliqué ni touché le formulaire, qui était alors placé sous l'ouverture.
 * Restent, sous le formulaire : ce que l'on achète, les garanties, les questions et un dernier
 * appel qui ramène au formulaire.
 */
export function DossierPage() {
  return (
    <>
      {/* Bandeau défilant tout en haut (16/11/2026) : villas restantes, liste des disponibilités. */}
      <Bandeau />
      <DossierFormulaire enHaut />
      {/* Ce que l'on achète (16/11/2026) : six points et un aperçu flouté du plan. */}
      <FicheVilla />
      <Garanties />
      <QuestionsSection />
      <DossierAppel />
    </>
  );
}
