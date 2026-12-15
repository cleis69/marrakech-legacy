import {
  ModeleCalcul,
  ModeleChantier,
  ModeleChoix,
  ModeleDehors,
  ModeleFinal,
  ModeleFormulaire,
  ModeleLieu,
  ModeleOuverture,
  ModeleVilla,
} from "../dossier/modele";
import { Bandeau } from "../dossier/sections";
import { QuestionsSection } from "../QuestionsSection";

/**
 * Page d'atterrissage des publicités : une seule action, recevoir la liste des dernières villas
 * disponibles.
 *
 * 15/12/2026, demande de l'utilisateur : page refaite sur la disposition d'un modèle choisi par lui,
 * dans le style CITYSTAR. Ouverture (titre, prix, photos), formulaire, échéancier à calculer,
 * chantier, pièces, extérieurs, emplacement, choix restant, questions, formulaire rappelé.
 * Elle remplace la version courte du 09/12/2026 (formulaire en premier). À surveiller : avant cette
 * version courte, aucune des 17 visites venues de Meta n'avait atteint le formulaire placé sous
 * l'ouverture. C'est pourquoi l'ouverture reste courte sur téléphone.
 */
export function DossierPage() {
  return (
    <div className="mo">
      <Bandeau />
      <ModeleOuverture />
      <ModeleFormulaire />
      <ModeleCalcul />
      <ModeleChantier />
      <ModeleVilla />
      <ModeleDehors />
      <ModeleLieu />
      <ModeleChoix />
      <QuestionsSection />
      <ModeleFinal />
    </div>
  );
}
