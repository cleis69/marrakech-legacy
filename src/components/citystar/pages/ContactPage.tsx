import { Mail, MessageCircle, Phone, PhoneCall } from "lucide-react";

import { contact, gaucheADroite } from "@/config/citystar";

import { useDevise } from "../currency";
import { LocationSection } from "../LocationSection";
import { PageHeader } from "../PageHeader";
import { useSite } from "../site";
import { PillButton } from "../ui/PillButton";
import contactBanniere from "@/assets/citystar/rendus/ext-facade-crepuscule.webp";
import { DossierFormulaire } from "../dossier/sections";
import { merci } from "../merci";
import { AgendaReservation } from "../rendezVous";

export function ContactPage() {
  const { langue, t } = useDevise();
  const { ouvrirContact, ouvrirPlan } = useSite();

  return (
    <>
      <PageHeader
        image={contactBanniere}
        kicker={t.pages.contact.kicker}
        titre={t.pages.contact.titreH1}
        intro={t.pages.contact.intro}
      />
      {/* Le formulaire en étapes d'abord (15/11/2026), puis les coordonnées. */}
      <DossierFormulaire />
      {/* Le calendrier de réservation affiché en entier (18/11/2026). */}
      <AgendaReservation titre={merci[langue].video.titre} texte={merci[langue].video.texte} />
      <section className="ct section-pad" aria-label={t.pages.contact.kicker}>
        <div className="ct-tiles">
          <a className="ct-tile" href={`tel:${contact.telephone}`}>
            <i aria-hidden="true">
              <Phone />
            </i>
            <span>
              <small>{t.pied.appeler}</small>
              <b>{gaucheADroite(contact.telephoneAffiche, langue)}</b>
            </span>
          </a>
          <a
            className="ct-tile"
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <i aria-hidden="true">
              <MessageCircle />
            </i>
            <span>
              <small>{t.pied.whatsapp}</small>
              <b>{t.pied.consultant}</b>
            </span>
          </a>
          <a className="ct-tile" href={`mailto:${contact.email}`}>
            <i aria-hidden="true">
              <Mail />
            </i>
            <span>
              <small>{t.pied.ecrire}</small>
              <b>{contact.email}</b>
            </span>
          </a>
        </div>
        <div className="ct-actions">
          <PillButton label={t.pages.contact.formulaire} icon={PhoneCall} onClick={ouvrirContact} />
        </div>
      </section>
      <LocationSection onOpenPlan={ouvrirPlan} />
    </>
  );
}
