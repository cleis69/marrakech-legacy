import { ArchitectureSection } from "../ArchitectureSection";
import { useDevise } from "../currency";
import { Galerie } from "../Galerie";
import { PageHeader } from "../PageHeader";
import { useSite } from "../site";
import { TourSection } from "../TourSection";
import galerieBanniere from "@/assets/citystar/rendus/int-salon.webp";
import { DossierAppel, DossierFormulaire } from "../dossier/sections";

export function GaleriePage() {
  const { t } = useDevise();
  const { ouvrirVisite } = useSite();
  return (
    <>
      <PageHeader
        image={galerieBanniere}
        kicker={t.pages.galerie.kicker}
        titre={t.pages.galerie.titreH1}
        intro={t.pages.galerie.intro}
      />
      <Galerie />
      <ArchitectureSection />
      <TourSection onOpenTour={ouvrirVisite} />
      <DossierFormulaire />
      <DossierAppel />
    </>
  );
}
