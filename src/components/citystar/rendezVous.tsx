import { useId } from "react";

import { contact } from "@/config/citystar";

import { useDevise } from "./currency";
import { signaler } from "./mesure";

/** Vrai quand la page de prise de rendez-vous Google Agenda est renseignée dans la config. */
export const rendezVousActif = () => contact.rendezVous.trim() !== "";

/**
 * Lien « Réserver un appel vidéo » (18/11/2026) : la deuxième option, à côté de la brochure. Il ouvre
 * la page de prise de rendez-vous Google Agenda dans un autre onglet ; chaque clic est signalé à la
 * balise (`rendezvous_clic`). Sans lien dans la config, rien ne s'affiche.
 */
export function LienRendezVous({
  page,
  className,
  children,
}: {
  /** Où le lien a été cliqué, pour la mesure. */
  page: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!rendezVousActif()) return null;
  return (
    <a
      className={className}
      href={contact.rendezVous}
      target="_blank"
      rel="noopener"
      onClick={() => signaler("rendezvous_clic", { page })}
    >
      {children}
    </a>
  );
}

/**
 * Le calendrier de réservation affiché en entier (18/11/2026, demande de l'utilisateur) : la page
 * Google Agenda intégrée dans la page, sur Contact, après le formulaire et sur la page de
 * remerciement. Jamais sur la page d'atterrissage, qui garde le simple lien. L'iframe ne se charge
 * qu'à l'approche, pour ne pas ralentir l'arrivée.
 */
export function AgendaReservation({
  titre,
  texte,
  compact = false,
}: {
  titre: string;
  texte: string;
  /** Dans la carte du formulaire : sans marges de section. */
  compact?: boolean;
}) {
  const id = useId();
  const { langue } = useDevise();
  if (!rendezVousActif()) return null;
  return (
    <section
      id={compact ? undefined : "agenda"}
      className={`agenda${compact ? " agenda--compact" : ""}`}
      aria-labelledby={id}
    >
      <div className="agenda-tete">
        <h2 id={id}>{titre}</h2>
        <p>{texte}</p>
      </div>
      <iframe
        className="agenda-cadre"
        src={`${contact.rendezVous}?gv=true&hl=${langue}`}
        title={titre}
        loading="lazy"
        onLoad={() => signaler("rendezvous_agenda_affiche", {})}
      />
    </section>
  );
}
