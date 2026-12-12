import { ArrowRight, MessageCircle, PhoneCall, Video } from "lucide-react";
import { useEffect } from "react";

import { contact, gaucheADroite } from "@/config/citystar";

import { useDevise } from "../currency";
import { chemin } from "../liens";
import { merci } from "../merci";
import { signalerDemandeGoogleAds } from "../mesure";
import { PageHeader } from "../PageHeader";
import { AgendaReservation, rendezVousActif } from "../rendezVous";
import banniere from "@/assets/citystar/rendus/ext-piscine-soir.webp";

/** Après un formulaire de pub : WhatsApp avec le message prêt, l'appel, ou les villas. */
export function MerciPage() {
  const { langue } = useDevise();
  const t = merci[langue];
  /* La page compte elle-même la demande, dans toutes les langues : le conteneur de balises, qui
     comptait /merci en français, n'est plus chargé depuis le 16/11/2026 (voir mesure.ts). */
  useEffect(() => {
    signalerDemandeGoogleAds();
  }, [langue]);
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.whatsapp.message)}`;

  const choix = [
    { href: whatsapp, titre: t.whatsapp.titre, texte: t.whatsapp.texte, icone: MessageCircle },
    /* Appel vidéo réservé (18/11/2026), seulement si la page Google Agenda est renseignée. */
    ...(rendezVousActif()
      ? [{ href: contact.rendezVous, titre: t.video.titre, texte: t.video.texte, icone: Video }]
      : []),
    {
      href: `tel:${contact.telephone}`,
      titre: t.appeler.titre,
      texte: gaucheADroite(contact.telephoneAffiche, langue),
      icone: PhoneCall,
    },
    {
      href: chemin(langue, "villas"),
      titre: t.villas.titre,
      texte: t.villas.texte,
      icone: ArrowRight,
    },
  ];

  return (
    <>
      <PageHeader
        appel={false}
        image={banniere}
        kicker={t.kicker}
        titre={t.titreH1}
        intro={t.intro}
      />
      <section className="circle merci" aria-labelledby="merci-titre">
        <div className="circle-text">
          <h2 id="merci-titre">{t.sousTitre}</h2>
          <p>{t.rappel}</p>
        </div>
        <ul className="circle-choix">
          {choix.map(({ href, titre, texte, icone: Icone }) => (
            <li key={titre}>
              <a
                href={href}
                {...(href.startsWith("https") ? { target: "_blank", rel: "noopener" } : {})}
              >
                <span>
                  <b>{titre}</b>
                  <small>{texte}</small>
                </span>
                <Icone aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <AgendaReservation titre={t.video.titre} texte={t.video.texte} />
    </>
  );
}
