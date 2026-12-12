import { SOURCES as S } from "../sources";
import type { GuidesLangue } from "../types";

/*
 * Guides en français (18/11/2026). Chaque chiffre vient d'un texte cité en source. Le cas CITYSTAR
 * ne reprend que ce que le site dit déjà : réservation chez le notaire, fonds propres, crédit possible.
 */
export const guidesFr: GuidesLangue = {
  acheter: {
    titre: "Acheter un bien au Maroc quand on est étranger : le guide 2026 — CITYSTAR",
    h1: ["Acheter au Maroc", "quand on est étranger"],
    court: "Acheter au Maroc quand on est étranger",
    description:
      "Qui peut acheter, le rôle du notaire, le compte en dirhams convertibles et les étapes d’un achat sur plan : l’essentiel pour un acheteur étranger ou MRE à Marrakech.",
    chapeau:
      "Un étranger peut acheter un logement au Maroc en son nom, sans y résider. Voici qui peut acheter, avec quels comptes et quels documents, et comment se déroule un achat, de la réservation au titre de propriété.",
    minutes: 6,
    blocs: [
      {
        titre: "Qui peut acheter",
        paragraphes: [
          "Les étrangers, qu’ils résident au Maroc ou non, les sociétés étrangères et les Marocains résidant à l’étranger (MRE) peuvent investir au Maroc. L’instruction de l’Office des changes cite expressément l’achat de biens immobiliers parmi les investissements étrangers.",
          "Vous pouvez acheter en votre nom propre ou par une société. Depuis le 1er janvier 2026, la cession de parts de sociétés à prépondérance immobilière est enregistrée à 5 % au lieu de 6 %.",
        ],
      },
      {
        titre: "La vraie limite : les terres agricoles",
        paragraphes: [
          "Un étranger ne peut pas posséder de terre agricole (dahir du 2 mars 1973). Hors des périmètres urbains, l’achat d’un terrain par un étranger demande une attestation de vocation non agricole (VNA), délivrée par le wali de la région après une demande au Centre régional d’investissement. Elle peut prendre plusieurs mois, et elle n’est pas accordée dans les zones à fort potentiel agricole.",
          "Pour une villa dans un domaine loti, posez la question tôt : le terrain est-il en zone urbaine, ou dispose-t-il de cette attestation ?",
        ],
      },
      {
        titre: "Un acte authentique, et des fonds déposés à la CDG",
        paragraphes: [
          "Au Maroc, la vente d’un bien immobilier doit être faite par acte authentique, sous peine de nullité (loi 39-08 sur les droits réels, article 4). Dans la pratique, c’est le notaire qui rédige l’acte, vérifie le titre foncier et fait inscrire la vente.",
          "Les sommes que vous versez au notaire ne restent pas sur son compte : la loi l’oblige à les déposer à la Caisse de dépôt et de gestion (CDG), sur un sous-compte propre à chaque opération.",
        ],
      },
      {
        titre: "Un compte en dirhams convertibles",
        paragraphes: [
          "Les banques marocaines peuvent ouvrir aux étrangers, résidents ou non, et aux MRE un compte en devises ou en dirhams convertibles. Il est alimenté par des virements venus de l’étranger ; un dépôt d’espèces en devises n’est accepté qu’avec la déclaration d’importation faite à la douane, datée de moins de six mois.",
          "Gardez chaque avis de virement et chaque attestation de la banque : ce sont eux qui vous permettront, plus tard, de transférer vos loyers et le prix de revente (voir le guide « Payer depuis l’étranger et rapatrier ses fonds »).",
        ],
      },
      {
        titre: "Les étapes d’un achat sur plan",
        paragraphes: [
          "La vente sur plan suit un parcours fixé par le Code des obligations et contrats (voir le guide « Acheter sur plan au Maroc ») :",
        ],
        points: [
          "Le contrat de réservation, facultatif : signé après l’obtention du permis de construire, valable six mois au plus, avec un mois pour vous rétracter.",
          "Le contrat préliminaire de vente : il cite le numéro du titre foncier, le permis de construire, le prix, les modalités de paiement, la date de livraison et la garantie donnée par le promoteur.",
          "Les paiements, au fur et à mesure du chantier.",
          "L’achèvement : permis d’habiter ou certificat de conformité, puis création du titre foncier de votre villa.",
          "Le contrat de vente définitif et la remise des clés. Vous êtes propriétaire quand la vente est inscrite au titre foncier.",
        ],
      },
      {
        titre: "Les documents à prévoir",
        paragraphes: ["Pour un acheteur particulier, le dossier tient en peu de pièces :"],
        points: [
          "un passeport en cours de validité ;",
          "les coordonnées de votre compte en dirhams convertibles ;",
          "les justificatifs de chaque virement venu de l’étranger ;",
          "en cas de crédit, l’offre de prêt de la banque ;",
          "pour un achat par une société, ses statuts et le pouvoir de son représentant.",
        ],
      },
    ],
    citystar:
      "La réservation de votre villa se signe chez le notaire, et chaque versement passe par son étude. Demandez à votre consultant le numéro du titre foncier et celui du permis de construire : la loi impose qu’ils figurent dans votre contrat.",
    sources: [S.igoc, S.doc, S.nc737, S.vna, S.cdg],
  },

  surPlan: {
    titre: "Acheter sur plan au Maroc (VEFA) : paiements, garanties, retards — CITYSTAR",
    h1: ["Acheter sur plan", "au Maroc"],
    court: "Acheter sur plan au Maroc",
    description:
      "Contrat de réservation, contrat préliminaire, paiements par étapes, garantie d’achèvement, retards et pénalités : ce que la loi marocaine impose au promoteur et vous garantit.",
    chapeau:
      "Au Maroc, la vente sur plan (vente d’immeuble en l’état futur d’achèvement) est encadrée par le Code des obligations et contrats, modifié en 2016 par la loi 107-12. Voici ce que la loi impose au promoteur, et ce qu’elle vous garantit.",
    minutes: 7,
    blocs: [
      {
        titre: "Un cadre obligatoire",
        paragraphes: [
          "Toute vente sur plan d’un logement ou d’un local professionnel doit respecter les articles 618-1 à 618-20 du Code des obligations et contrats, sous peine de nullité, quel que soit le vendeur. Ce régime vient de la loi 44-00, modifiée par la loi 107-12 (dahir du 3 février 2016).",
        ],
      },
      {
        titre: "Contrat de réservation, puis contrat préliminaire",
        paragraphes: [
          "Le contrat de réservation est facultatif. Il ne peut être signé qu’une fois le permis de construire obtenu, il vaut six mois au plus et ne se renouvelle pas. Vous disposez d’un mois pour vous rétracter : la somme versée vous est alors rendue en entier sous sept jours. En attendant, elle reste sur un compte bancaire spécial, que le vendeur ne peut ni utiliser ni voir saisir.",
          "Le contrat préliminaire de vente est signé après le permis de construire, par acte authentique ou par un professionnel habilité, et paraphé à chaque page. Il doit citer le numéro du titre foncier, la date et le numéro du permis de construire, le prix et ses modalités de paiement, la date de livraison et les références de la garantie.",
          "Le vendeur établit aussi un cahier des charges conforme aux plans autorisés, signé par les deux parties. Pour un terrain titré, il est déposé à la conservation foncière avec les plans de l’architecte. Les contrats de réservation et préliminaire sont exonérés de droits d’enregistrement.",
        ],
      },
      {
        titre: "Des paiements qui suivent le chantier",
        paragraphes: [
          "L’article 618-6 fixe la part du prix que vous pouvez payer, au plus, à chaque étape :",
        ],
        points: [
          "5 % à la signature du contrat de réservation ;",
          "5 % à la signature du contrat préliminaire, ou 10 % s’il n’y a pas eu de réservation ;",
          "10 % au lancement des travaux ;",
          "60 % en trois phases, réparties selon l’accord des parties : fondations jusqu’au rez-de-chaussée, gros œuvre de l’ensemble, puis finitions et permis d’habiter ;",
          "20 % à la signature du contrat définitif et à la remise des clés.",
        ],
      },
      {
        titre: "Les garanties",
        paragraphes: [
          "Après le contrat préliminaire, le vendeur doit fournir soit une garantie d’achèvement des travaux, soit une garantie de remboursement des sommes versées. Celui qui a rédigé le contrat ne peut pas remettre l’argent au vendeur tant que cette garantie ne couvre pas tout ce que vous avez payé.",
          "Dès que vos versements dépassent la moitié du prix, vous pouvez faire inscrire une prénotation sur le titre foncier : elle protège vos droits et suit votre lot quand le titre est divisé.",
          "Tout versement exigé avant la signature du contrat de réservation ou du contrat préliminaire est nul.",
        ],
      },
      {
        titre: "Retards et pénalités",
        paragraphes: [
          "Le vendeur peut prolonger une seule fois le délai de livraison, de six mois au plus, à condition de vous prévenir au moins un mois avant l’échéance. Un retard de paiement de l’acheteur, comme un retard de travaux du vendeur, donne droit à une indemnité de 1 % par mois, plafonnée à 10 % par an, un mois après une mise en demeure.",
          "Si la livraison n’a pas lieu à la date convenue, prolongation comprise, vous pouvez résilier le contrat sans pénalité et recevoir, en plus du remboursement, 20 % des sommes versées. Vous pouvez aussi céder votre contrat à quelqu’un d’autre, dans la même forme.",
        ],
      },
      {
        titre: "La remise des clés",
        paragraphes: [
          "Le logement est achevé quand le permis d’habiter ou le certificat de conformité est délivré. Dans les 60 jours, le vendeur vous en informe et demande la division du titre foncier ; il vous prévient dans les 30 jours de la création des titres individuels.",
          "Le contrat de vente définitif se signe alors, et vous devenez propriétaire au moment où il est inscrit au titre foncier de votre villa.",
        ],
      },
    ],
    citystar:
      "Chez CITYSTAR, la réservation se signe chez le notaire et chaque versement passe par son étude. Le chantier est financé sur fonds propres : il ne dépend ni d’un crédit du promoteur ni des ventes sur plan. Votre consultant vous remet l’échéancier détaillé de votre villa, étape par étape.",
    sources: [S.doc, S.cdg],
  },

  frais: {
    titre: "Frais de notaire et taxes à l’achat d’un bien au Maroc (2026) — CITYSTAR",
    h1: ["Frais et taxes", "à l’achat au Maroc"],
    court: "Frais de notaire et taxes",
    description:
      "Droits d’enregistrement de 4 %, conservation foncière de 1,5 %, notaire, TVA, nouveau supplément de 2026 sur les paiements en espèces, taxes locales : le coût réel d’un achat au Maroc.",
    chapeau:
      "Au prix d’un logement s’ajoutent des frais d’environ 6 à 7 % : droits d’enregistrement, conservation foncière, honoraires du notaire et TVA. Puis, chaque année, deux taxes locales. Le détail, selon les textes en vigueur en 2026.",
    minutes: 6,
    blocs: [
      {
        titre: "Droits d’enregistrement : 4 %",
        paragraphes: [
          "L’achat d’un logement construit est taxé à 4 % du prix. Ce taux couvre aussi le terrain sur lequel il est bâti, dans la limite de cinq fois la surface couverte ; un terrain nu est taxé à 5 %. Pour une villa sur un grand terrain, demandez au notaire comment la part au-delà de cette limite est traitée.",
        ],
      },
      {
        titre: "Conservation foncière : 1,5 %",
        paragraphes: [
          "L’inscription de la vente au titre foncier coûte 1,5 % du prix, plus un droit fixe de 100 DH. Un certificat de propriété, pour vérifier un titre, coûte 100 DH.",
        ],
      },
      {
        titre: "Le notaire",
        paragraphes: [
          "Les honoraires du notaire sont fixés par voie réglementaire. Ils sont souvent de l’ordre de 1 % du prix, auxquels s’ajoute une TVA de 20 % (10 % avant 2023). Demandez le montant exact au notaire avant de signer.",
        ],
      },
      {
        titre: "Payer par virement : une règle de 2026",
        paragraphes: [
          "Depuis le 1er juillet 2026, une vente de plus de 300 000 DH supporte 2 % de droits supplémentaires sur la part du prix payée en dehors des moyens admis (virement, chèque barré non endossable…), ou si l’acte ne précise pas comment le prix a été payé.",
          "Pour un acheteur qui paie par virement depuis l’étranger, ce supplément ne s’applique pas, à condition que l’acte cite les références des paiements. Il ne s’applique pas non plus à la part financée par un crédit bancaire.",
        ],
      },
      {
        titre: "Avec un crédit : moins de droits depuis 2026",
        paragraphes: [
          "Depuis le 1er janvier 2026, les actes de prêt consentis par les banques sont exonérés de droits d’enregistrement, et l’hypothèque paie un droit fixe de 200 DH. Son inscription à la conservation foncière reste payante.",
        ],
      },
      {
        titre: "La TVA d’un logement neuf",
        paragraphes: [
          "La vente d’un logement neuf par un promoteur est soumise à la TVA de 20 %, calculée sur le prix diminué du coût du terrain. Elle est normalement comprise dans le prix annoncé : faites-le confirmer par écrit.",
        ],
      },
      {
        titre: "Chaque année : deux taxes locales",
        paragraphes: [
          "La taxe d’habitation porte sur la valeur locative du logement, résidence principale ou secondaire :",
        ],
        points: [
          "jusqu’à 5 000 DH de valeur locative : exonéré ;",
          "de 5 001 à 20 000 DH : 10 % ;",
          "de 20 001 à 40 000 DH : 20 % ;",
          "au-delà de 40 000 DH : 30 % ;",
          "une résidence principale bénéficie d’un abattement de 75 %, et une construction neuve qui sert de résidence principale est exonérée pendant cinq ans.",
        ],
      },
      {
        titre: "La taxe de services communaux",
        paragraphes: [
          "Elle s’ajoute : 10,50 % de la valeur locative dans les périmètres urbains, les centres délimités et les stations de villégiature, et 6,50 % dans les autres zones dotées d’un document d’urbanisme. Ces deux taxes ne s’appliquent que dans ces zones. Depuis 2025, elles sont établies et recouvrées par la Direction générale des impôts.",
        ],
      },
      {
        titre: "Un exemple",
        paragraphes: [
          "Pour une villa de 1 000 000 € dont tout le prix relève du taux de 4 %, comptez environ 40 000 € de droits d’enregistrement et 15 000 € de conservation foncière, plus les honoraires du notaire et leur TVA.",
        ],
      },
    ],
    citystar:
      "Le prix de chaque villa CITYSTAR est affiché sur le site. Le notaire vous donne le montant exact des frais de votre villa avant la signature.",
    sources: [S.cgi, S.nc737, S.ancfcc, S.tvaNotaires, S.fiscaliteLocale],
  },

  titre: {
    titre: "Le titre foncier au Maroc : le vérifier et le recevoir — CITYSTAR",
    h1: ["Le titre foncier", "au Maroc"],
    court: "Le titre foncier",
    description:
      "Ce qu’est le titre foncier, comment vérifier un titre avant d’acheter, et comment le titre de votre villa est créé après un achat sur plan.",
    chapeau:
      "Au Maroc, le titre foncier est la preuve de propriété. Inscrit à la conservation foncière, il ne peut plus être contesté. Voici comment le vérifier, et comment, dans un achat sur plan, le titre de votre villa est créé.",
    minutes: 5,
    blocs: [
      {
        titre: "Ce qu’est le titre foncier",
        paragraphes: [
          "Le titre foncier est tenu par l’Agence nationale de la conservation foncière (ANCFCC). Selon le dahir du 12 août 1913, il est « définitif et inattaquable » : il est le point de départ unique des droits sur le bien. Ce qui y est inscrit fait foi, et personne ne peut acquérir le bien par simple occupation au détriment du propriétaire inscrit.",
        ],
      },
      {
        titre: "Vérifier un titre avant d’acheter",
        paragraphes: [
          "Toute personne peut demander un certificat de propriété à la conservation foncière : il coûte 100 DH et donne le propriétaire inscrit ainsi que les charges qui pèsent sur le bien, comme une hypothèque ou une saisie. Le notaire fait cette vérification avant la signature ; rien ne vous empêche de la faire aussi.",
        ],
      },
      {
        titre: "Dans un achat sur plan : du titre du terrain à celui de la villa",
        paragraphes: [
          "Le contrat préliminaire cite le numéro du titre foncier du terrain. Le cahier des charges et les plans de l’architecte y sont déposés.",
          "Dès que vous avez payé plus de la moitié du prix, vous pouvez faire inscrire une prénotation : elle réserve vos droits sur le titre, puis sur celui de votre lot.",
          "Une fois le permis d’habiter délivré, le promoteur a 60 jours pour demander la division du titre du terrain en titres individuels, et 30 jours pour vous prévenir quand ils sont créés. Le contrat de vente définitif est signé sur le titre de votre villa ; vous êtes propriétaire quand il est inscrit.",
        ],
      },
      {
        titre: "Combien de temps",
        paragraphes: [
          "Une fois le dossier déposé, l’ANCFCC annonce des délais indicatifs courts : quelques jours pour inscrire une vente, de quinze jours à un mois pour les titres d’un lotissement, selon le nombre de lots. Le délai dépend surtout du moment où le dossier complet est déposé.",
        ],
      },
    ],
    citystar:
      "Demandez à votre consultant le numéro du titre foncier du terrain : vous pourrez demander vous-même un certificat de propriété à la conservation foncière.",
    sources: [S.immatriculation, S.ancfcc, S.doc],
  },

  fonds: {
    titre: "Payer depuis l’étranger et rapatrier ses fonds du Maroc (2026) — CITYSTAR",
    h1: ["Payer depuis l’étranger,", "puis rapatrier ses fonds"],
    court: "Payer depuis l’étranger et rapatrier ses fonds",
    description:
      "Compte en dirhams convertibles, justificatifs de virement, transfert des loyers et du prix de revente : les règles de l’Office des changes en vigueur en 2026.",
    chapeau:
      "Un achat financé en devises vous garantit le droit de transférer à l’étranger vos loyers et le prix de revente. À une condition : garder la preuve de chaque virement. Les règles de l’Office des changes, version 2026.",
    minutes: 5,
    blocs: [
      {
        titre: "La règle : ce qui entre en devises peut ressortir",
        paragraphes: [
          "Selon l’instruction générale des opérations de change, en vigueur depuis le 1er janvier 2026, les investissements étrangers financés en devises bénéficient d’une entière liberté de transfert : les revenus, et le produit de la vente, plus-value comprise. L’achat d’un bien immobilier en fait partie.",
        ],
      },
      {
        titre: "Comment payer",
        paragraphes: [
          "Vous payez par virement depuis l’étranger, ou en débitant votre compte en dirhams convertibles. Pour chaque opération, votre banque marocaine délivre une attestation (par exemple la « formule 4 » pour le débit d’un compte convertible). Rangez-les avec les avis de virement de votre banque d’origine : on vous les demandera au moment de transférer.",
        ],
      },
      {
        titre: "Transférer les loyers",
        paragraphes: [
          "Pour un étranger non résident, les banques transfèrent les loyers sans limite de montant ni de durée. Elles demandent :",
        ],
        points: [
          "un certificat de propriété ;",
          "un bail à date certaine ;",
          "pour les MRE et les étrangers résidents, la preuve du financement en devises ;",
          "la preuve du paiement des impôts de l’année précédente, à fournir avant fin avril.",
        ],
      },
      {
        titre: "Revendre et rapatrier le prix",
        paragraphes: [
          "À la revente, la banque demande les justificatifs du financement initial en devises, les copies des actes d’achat et de vente, et la preuve du paiement des impôts. Le prix net, plus-value comprise, peut alors être transféré.",
          "Sans ces justificatifs, le produit d’un étranger non résident est versé sur un compte convertible à terme. Entre deux étrangers, ou entre un étranger et un MRE, le prix peut être payé à l’étranger : l’acheteur reprend alors les droits de transfert du vendeur.",
        ],
      },
      {
        titre: "Avec un crédit marocain",
        paragraphes: [
          "Si une partie du prix a été financée par un crédit en dirhams, vous pourrez transférer, à la revente, votre apport initial en devises, le capital remboursé en devises et la plus-value.",
        ],
      },
    ],
    citystar:
      "Chaque versement pour votre villa passe par l’étude du notaire. Gardez les avis de virement et les attestations de votre banque : ce sont eux qui vous permettront, plus tard, de transférer loyers et prix de revente.",
    sources: [S.igoc],
  },

  financement: {
    titre: "Crédit immobilier au Maroc et fiscalité des loyers pour un non-résident — CITYSTAR",
    h1: ["Crédit, loyers", "et impôts au Maroc"],
    court: "Crédit immobilier et fiscalité des loyers",
    description:
      "Emprunter jusqu’à 80 % au Maroc, taux moyens en 2026, impôt sur les loyers et sur la plus-value, convention fiscale France–Maroc, location saisonnière : l’essentiel pour un non-résident.",
    chapeau:
      "Un non-résident peut emprunter au Maroc jusqu’à 80 % du prix. Les loyers et la plus-value sont imposés au Maroc, puis la convention fiscale de votre pays dit ce qui se passe chez vous. Les règles en vigueur en 2026.",
    minutes: 7,
    blocs: [
      {
        titre: "Emprunter au Maroc",
        paragraphes: [
          "Les banques marocaines peuvent prêter en dirhams aux étrangers non résidents et aux MRE jusqu’à 80 % du prix du bien. Le reste est payé en devises, tout comme les remboursements.",
          "Un étranger non résident signe une déclaration sur l’honneur attestant qu’il ne possède pas déjà de logement au Maroc ; le prêt est versé sur un compte spécial. Les MRE en sont dispensés et, depuis 2026, peuvent financer ainsi plusieurs biens.",
        ],
      },
      {
        titre: "Les taux",
        paragraphes: [
          "Selon Bank Al-Maghrib, le taux moyen des crédits immobiliers était de 4,99 % au troisième trimestre 2026, tous emprunteurs confondus. Le taux directeur est de 2,25 % depuis juin 2025. Comparez avec l’offre de votre banque dans votre pays, qui peut financer l’achat sur vos propres garanties.",
        ],
      },
      {
        titre: "L’impôt sur les loyers",
        paragraphes: [
          "Les loyers d’un bien situé au Maroc y sont imposés. On retire 40 % du loyer brut, puis le reste suit le barème de l’impôt sur le revenu :",
        ],
        points: [
          "jusqu’à 40 000 DH : 0 % ;",
          "de 40 001 à 60 000 DH : 10 % ;",
          "de 60 001 à 80 000 DH : 20 % ;",
          "de 80 001 à 100 000 DH : 30 % ;",
          "de 100 001 à 180 000 DH : 34 % ;",
          "au-delà de 180 000 DH : 37 %.",
        ],
      },
      {
        titre: "Un exemple de l’administration",
        paragraphes: [
          "160 000 DH de loyers bruts donnent 96 000 DH de revenu net, et 10 800 DH d’impôt avant les réductions pour charges de famille. La déclaration se fait avant le 1er mars.",
        ],
      },
      {
        titre: "La plus-value à la revente",
        paragraphes: [
          "La plus-value est imposée à 20 %, avec un minimum de 3 % du prix de vente, même sans gain. Le prix d’achat est réévalué, et augmenté des frais d’acquisition (15 % forfaitaires, ou leur montant réel), des travaux et des intérêts d’emprunt.",
          "Une résidence principale occupée au moins cinq ans est exonérée, y compris le logement que les MRE gardent pour leurs séjours au Maroc. La déclaration et le paiement se font dans les 30 jours de la vente.",
        ],
      },
      {
        titre: "Et dans votre pays ? L’exemple de la France",
        paragraphes: [
          "Selon la convention fiscale du 29 mai 1970, les loyers d’un bien situé au Maroc ne sont imposables qu’au Maroc. La France ne les impose pas, mais en tient compte pour fixer le taux de vos autres revenus. La plus-value est imposable au Maroc ; son traitement en France est à vérifier avec un conseiller fiscal.",
          "Pour la Belgique, les Pays-Bas, la Norvège, l’Espagne, l’Italie ou le Royaume-Uni, c’est la convention conclue avec le Maroc qui décide : faites-la vérifier avant d’acheter.",
        ],
      },
      {
        titre: "La location saisonnière",
        paragraphes: [
          "Louer à la nuitée relève de la loi 80-14 sur les établissements touristiques et de son décret de 2023 : une déclaration puis une autorisation d’exploitation, la vérification de l’identité des voyageurs, une fiche individuelle conservée un an et la déclaration en ligne des nuitées. Renseignez-vous avant de mettre votre villa en location.",
        ],
      },
    ],
    citystar:
      "Le domaine CITYSTAR est financé sur fonds propres, et vous pouvez financer votre villa par un crédit immobilier bancaire. Le simulateur de la page Investir donne un ordre de grandeur des loyers, à partir d’hypothèses d’illustration.",
    sources: [S.igoc, S.cgi, S.nc737, S.bam, S.tauxDirecteur, S.conventionFrance, S.bofip, S.hebergement],
  },
};
