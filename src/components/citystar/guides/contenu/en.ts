import { SOURCES as S } from "../sources";
import type { GuidesLangue } from "../types";

/* Guides in English (18/11/2026): the same facts and sources as the French guides. */
export const guidesEn: GuidesLangue = {
  acheter: {
    titre: "Buying property in Morocco as a foreigner: the 2026 guide — CITYSTAR",
    h1: ["Buying in Morocco", "as a foreigner"],
    court: "Buying in Morocco as a foreigner",
    description:
      "Who can buy, the notary’s role, the convertible dirham account and the steps of an off-plan purchase: the essentials for foreign and diaspora buyers in Marrakech.",
    chapeau:
      "A foreigner can buy a home in Morocco in their own name, without living there. Here is who can buy, which accounts and documents you need, and how a purchase works, from reservation to title deed.",
    minutes: 6,
    blocs: [
      {
        titre: "Who can buy",
        paragraphes: [
          "Foreigners, whether or not they live in Morocco, foreign companies and Moroccans living abroad (MRE) can all invest in Morocco. The Office des Changes instruction expressly lists buying real estate as a form of foreign investment.",
          "You can buy in your own name or through a company. Since 1 January 2026, transfers of shares in property companies are registered at 5% instead of 6%.",
        ],
      },
      {
        titre: "The real limit: agricultural land",
        paragraphes: [
          "Foreigners cannot own agricultural land (dahir of 2 March 1973). Outside urban perimeters, a foreigner buying land needs a non-agricultural-use certificate (VNA), issued by the regional governor after an application to the Regional Investment Centre. It can take several months, and it is not granted in high-potential farming zones.",
          "For a villa in a private estate, ask early: is the land in an urban zone, or does it hold this certificate?",
        ],
      },
      {
        titre: "An authentic deed, and funds held at the CDG",
        paragraphes: [
          "In Morocco, a property sale must be made by authentic deed, or it is void (Law 39-08 on real rights, article 4). In practice, the notary drafts the deed, checks the title and registers the sale.",
          "Money you pay to the notary does not stay in the notary’s account: the law requires it to be deposited with the Caisse de Dépôt et de Gestion (CDG), the state deposit fund, in a sub-account for each transaction.",
        ],
      },
      {
        titre: "A convertible dirham account",
        paragraphes: [
          "Moroccan banks can open a foreign-currency or convertible dirham account for foreigners, resident or not, and for MREs. It is funded by transfers from abroad; a cash deposit in foreign currency is accepted only with the customs import declaration, dated within six months.",
          "Keep every transfer notice and every bank certificate: they are what will let you transfer your rent and your resale proceeds out of Morocco later (see the guide “Paying from abroad and repatriating funds”).",
        ],
      },
      {
        titre: "The steps of an off-plan purchase",
        paragraphes: [
          "Off-plan sales follow a path set by the Moroccan Code of Obligations and Contracts (see the guide “Buying off-plan in Morocco”):",
        ],
        points: [
          "The reservation contract, optional: signed once the building permit exists, valid for six months at most, with one month to withdraw.",
          "The preliminary sale contract: it states the land title number, the building permit, the price, the payment terms, the delivery date and the developer’s guarantee.",
          "Payments, as the works progress.",
          "Completion: occupancy permit or certificate of conformity, then creation of your villa’s own land title.",
          "The final sale contract and handover of keys. You own the villa once the sale is entered on its land title.",
        ],
      },
      {
        titre: "Documents to prepare",
        paragraphes: ["For a private buyer, the file is short:"],
        points: [
          "a valid passport;",
          "the details of your convertible dirham account;",
          "proof of every transfer from abroad;",
          "with a mortgage, the bank’s loan offer;",
          "when buying through a company, its articles and its representative’s power of attorney.",
        ],
      },
    ],
    citystar:
      "Your villa reservation is signed before a notary, and every payment goes through the notary’s office. Ask your consultant for the land title number and the building permit number: the law requires both to appear in your contract.",
    sources: [S.igoc, S.doc, S.nc737, S.vna, S.cdg],
  },

  surPlan: {
    titre: "Buying off-plan in Morocco: payments, guarantees, delays — CITYSTAR",
    h1: ["Buying off-plan", "in Morocco"],
    court: "Buying off-plan in Morocco",
    description:
      "Reservation contract, preliminary contract, staged payments, completion guarantee, delays and penalties: what Moroccan law requires of the developer and guarantees to you.",
    chapeau:
      "In Morocco, off-plan sales (sale of a property “in the future state of completion”) are governed by the Code of Obligations and Contracts, amended in 2016 by Law 107-12. Here is what the law requires of the developer, and what it guarantees to you.",
    minutes: 7,
    blocs: [
      {
        titre: "A mandatory framework",
        paragraphes: [
          "Every off-plan sale of a home or professional premises must comply with articles 618-1 to 618-20 of the Code of Obligations and Contracts, or it is void, whoever the seller is. The regime comes from Law 44-00, amended by Law 107-12 (dahir of 3 February 2016).",
        ],
      },
      {
        titre: "Reservation contract, then preliminary contract",
        paragraphes: [
          "The reservation contract is optional. It can only be signed once the building permit has been granted, is valid for six months at most and cannot be renewed. You have one month to withdraw, and your money is then refunded in full within seven days. Meanwhile it sits in a special bank account that the seller can neither use nor have seized.",
          "The preliminary sale contract is signed after the building permit, by authentic deed or by an authorised professional, and initialled on every page. It must state the land title number, the building permit date and number, the price and payment terms, the delivery date and the references of the guarantee.",
          "The seller also draws up specifications matching the approved plans, signed by both parties. For titled land, they are filed at the land registry together with the architect’s plans. Reservation and preliminary contracts are exempt from registration duties.",
        ],
      },
      {
        titre: "Payments that follow the works",
        paragraphes: ["Article 618-6 sets the maximum share of the price you can pay at each stage:"],
        points: [
          "5% when the reservation contract is signed;",
          "5% when the preliminary contract is signed, or 10% if there was no reservation;",
          "10% when works start;",
          "60% over three phases, split as the parties agree: foundations up to ground-floor level, structural work of the whole building, then finishing work and occupancy permit;",
          "20% when the final contract is signed and the keys are handed over.",
        ],
      },
      {
        titre: "The guarantees",
        paragraphes: [
          "After the preliminary contract, the seller must provide either a completion guarantee or a guarantee that your payments will be refunded. Whoever drew up the contract may not release money to the seller until this guarantee covers everything you have paid.",
          "Once your payments exceed half the price, you can have a protective entry (prénotation) registered on the land title: it secures your rights and carries over to your plot when the title is split.",
          "Any payment demanded before the reservation or preliminary contract is signed is void.",
        ],
      },
      {
        titre: "Delays and penalties",
        paragraphes: [
          "The seller may extend the delivery date once, by six months at most, provided you are told at least one month before the deadline. Late payment by the buyer, like late works by the seller, carries an indemnity of 1% a month, capped at 10% a year, starting one month after formal notice.",
          "If delivery does not happen on the agreed date, extension included, you can terminate the contract with no penalty and receive, on top of your refund, 20% of the sums paid. You can also assign your contract to someone else, in the same form.",
        ],
      },
      {
        titre: "Handover",
        paragraphes: [
          "The home counts as completed once the occupancy permit or certificate of conformity is issued. Within 60 days, the seller informs you and applies to split the land title; you are told within 30 days of the individual titles being created.",
          "The final sale contract is then signed, and you become the owner when it is entered on your villa’s land title.",
        ],
      },
    ],
    citystar:
      "At CITYSTAR, the reservation is signed before a notary and every payment goes through the notary’s office. The build is fully funded by the developer’s own capital: it depends neither on developer loans nor on off-plan sales. Your consultant gives you the detailed payment schedule for your villa, stage by stage.",
    sources: [S.doc, S.cdg],
  },

  frais: {
    titre: "Notary fees and taxes when buying property in Morocco (2026) — CITYSTAR",
    h1: ["Purchase costs", "and taxes in Morocco"],
    court: "Purchase costs and taxes",
    description:
      "4% registration duty, 1.5% land registry fee, notary, VAT, the new 2026 surcharge on cash payments and local taxes: the real cost of buying property in Morocco.",
    chapeau:
      "On top of the price of a home come costs of roughly 6 to 7%: registration duty, land registry fee, notary’s fees and VAT. Then, every year, two local taxes. The details, based on the rules in force in 2026.",
    minutes: 6,
    blocs: [
      {
        titre: "Registration duty: 4%",
        paragraphes: [
          "Buying a built home is taxed at 4% of the price. This rate also covers the land it stands on, up to five times the covered area; bare land is taxed at 5%. For a villa on a large plot, ask the notary how the part beyond that limit is treated.",
        ],
      },
      {
        titre: "Land registry: 1.5%",
        paragraphes: [
          "Entering the sale on the land title costs 1.5% of the price, plus a fixed fee of 100 DH. A certificate of ownership, to check a title, costs 100 DH.",
        ],
      },
      {
        titre: "The notary",
        paragraphes: [
          "Notaries’ fees are set by regulation. They are often around 1% of the price, plus 20% VAT (10% before 2023). Ask the notary for the exact amount before signing.",
        ],
      },
      {
        titre: "Pay by transfer: a 2026 rule",
        paragraphes: [
          "Since 1 July 2026, a sale above 300,000 DH carries an extra 2% duty on any part of the price paid outside accepted means (bank transfer, crossed non-endorsable cheque…), or if the deed does not state how the price was paid.",
          "For a buyer paying by transfer from abroad, the surcharge does not apply, provided the deed records the payment references. Nor does it apply to the part financed by a bank loan.",
        ],
      },
      {
        titre: "With a mortgage: lower duties since 2026",
        paragraphes: [
          "Since 1 January 2026, loan deeds from banks are exempt from registration duty, and the mortgage pays a fixed 200 DH. Registering it at the land registry is still charged.",
        ],
      },
      {
        titre: "VAT on a new home",
        paragraphes: [
          "The sale of a new home by a developer is subject to 20% VAT, calculated on the price minus the cost of the land. It is normally included in the advertised price: have this confirmed in writing.",
        ],
      },
      {
        titre: "Every year: two local taxes",
        paragraphes: ["The housing tax is based on the home’s rental value, main or second home:"],
        points: [
          "up to 5,000 DH rental value: exempt;",
          "5,001 to 20,000 DH: 10%;",
          "20,001 to 40,000 DH: 20%;",
          "above 40,000 DH: 30%;",
          "a main residence gets a 75% allowance, and a new home used as a main residence is exempt for five years.",
        ],
      },
      {
        titre: "The municipal services tax",
        paragraphes: [
          "It comes on top: 10.50% of the rental value in urban perimeters, delimited centres and resorts, and 6.50% in other areas covered by a development plan. Both taxes only apply in these areas. Since 2025 they are assessed and collected by the national tax administration (DGI).",
        ],
      },
      {
        titre: "An example",
        paragraphes: [
          "For a €1,000,000 villa whose whole price falls under the 4% rate, allow about €40,000 in registration duty and €15,000 in land registry fees, plus the notary’s fees and their VAT.",
        ],
      },
    ],
    citystar:
      "The price of each CITYSTAR villa is shown on the website. The notary gives you the exact costs for your villa before you sign.",
    sources: [S.cgi, S.nc737, S.ancfcc, S.tvaNotaires, S.fiscaliteLocale],
  },

  titre: {
    titre: "The title deed in Morocco: checking it and receiving yours — CITYSTAR",
    h1: ["The title deed", "in Morocco"],
    court: "The title deed",
    description:
      "What a Moroccan land title is, how to check one before buying, and how your villa’s own title is created after an off-plan purchase.",
    chapeau:
      "In Morocco, the land title (titre foncier) is the proof of ownership. Once registered, it can no longer be challenged. Here is how to check one, and how, in an off-plan purchase, your villa’s own title is created.",
    minutes: 5,
    blocs: [
      {
        titre: "What a land title is",
        paragraphes: [
          "Land titles are kept by the national land registry agency (ANCFCC). Under the dahir of 12 August 1913, a title is “final and unassailable”: it is the sole starting point of all rights over the property. What it records is authoritative, and nobody can acquire the property by mere occupation at the registered owner’s expense.",
        ],
      },
      {
        titre: "Checking a title before you buy",
        paragraphes: [
          "Anyone can request a certificate of ownership from the land registry: it costs 100 DH and shows the registered owner and any charges on the property, such as a mortgage or a seizure. The notary carries out this check before signing; nothing stops you from doing it too.",
        ],
      },
      {
        titre: "Off-plan: from the land’s title to the villa’s",
        paragraphes: [
          "The preliminary contract states the title number of the land. The specifications and the architect’s plans are filed against it.",
          "Once you have paid more than half the price, you can register a protective entry (prénotation): it secures your rights on the title, then on your plot’s own title.",
          "After the occupancy permit is issued, the developer has 60 days to apply to split the land title into individual titles, and 30 days to tell you once they are created. The final sale contract is signed on your villa’s title; you own it once the contract is registered.",
        ],
      },
      {
        titre: "How long it takes",
        paragraphes: [
          "Once a complete file is lodged, the ANCFCC gives short indicative times: a few days to register a sale, fifteen days to a month for the titles of a subdivision, depending on the number of plots. The real timing depends mostly on when the full file is lodged.",
        ],
      },
    ],
    citystar:
      "Ask your consultant for the land title number of the estate: you can request a certificate of ownership from the land registry yourself.",
    sources: [S.immatriculation, S.ancfcc, S.doc],
  },

  fonds: {
    titre: "Paying from abroad and repatriating funds from Morocco (2026) — CITYSTAR",
    h1: ["Paying from abroad,", "then repatriating funds"],
    court: "Paying from abroad and repatriating funds",
    description:
      "Convertible dirham account, proof of transfers, sending rent and resale proceeds abroad: the Office des Changes rules in force in 2026.",
    chapeau:
      "A purchase funded in foreign currency guarantees your right to transfer rent and resale proceeds abroad, on one condition: keep proof of every transfer. The Office des Changes rules, 2026 edition.",
    minutes: 5,
    blocs: [
      {
        titre: "The rule: what comes in in foreign currency can go out",
        paragraphes: [
          "Under the general foreign-exchange instruction in force since 1 January 2026, foreign investments funded in foreign currency enjoy full freedom of transfer: income, and sale proceeds including any capital gain. Buying property is one of them.",
        ],
      },
      {
        titre: "How to pay",
        paragraphes: [
          "You pay by transfer from abroad, or by debiting your convertible dirham account. For each payment, your Moroccan bank issues a certificate (for example “Formule 4” for a debit from a convertible account). Keep them with the transfer notices from your home bank: you will be asked for them when transferring money out.",
        ],
      },
      {
        titre: "Transferring rent",
        paragraphes: [
          "For a non-resident foreigner, banks transfer rental income with no limit on amount or time. They ask for:",
        ],
        points: [
          "a certificate of ownership;",
          "a lease with a certain date;",
          "for MREs and resident foreigners, proof of foreign-currency funding;",
          "proof that the previous year’s taxes were paid, provided before the end of April.",
        ],
      },
      {
        titre: "Selling and repatriating the price",
        paragraphes: [
          "When you sell, the bank asks for proof of the original foreign-currency funding, copies of the purchase and sale deeds, and proof that taxes were paid. The net price, including any capital gain, can then be transferred.",
          "Without this proof, a non-resident foreigner’s proceeds go into a term convertible account. Between two foreigners, or a foreigner and an MRE, the price may be paid abroad: the buyer then takes over the seller’s transfer rights.",
        ],
      },
      {
        titre: "With a Moroccan mortgage",
        paragraphes: [
          "If part of the price was financed by a dirham loan, on resale you can transfer your initial foreign-currency contribution, the loan capital repaid in foreign currency, and the capital gain.",
        ],
      },
    ],
    citystar:
      "Every payment for your villa goes through the notary’s office. Keep your transfer notices and your bank’s certificates: they are what will let you transfer rent and resale proceeds later.",
    sources: [S.igoc],
  },

  financement: {
    titre: "Mortgages in Morocco and rental income tax for non-residents — CITYSTAR",
    h1: ["Mortgages, rent", "and tax in Morocco"],
    court: "Mortgages and rental income tax",
    description:
      "Borrowing up to 80% in Morocco, average rates in 2026, tax on rent and capital gains, the France–Morocco tax treaty and short-term letting: the essentials for non-residents.",
    chapeau:
      "A non-resident can borrow up to 80% of the price in Morocco. Rent and capital gains are taxed in Morocco, and your own country’s tax treaty decides what happens at home. The rules in force in 2026.",
    minutes: 7,
    blocs: [
      {
        titre: "Borrowing in Morocco",
        paragraphes: [
          "Moroccan banks may lend in dirhams to non-resident foreigners and MREs up to 80% of the property price. The rest is paid in foreign currency, and so are the repayments.",
          "A non-resident foreigner signs a sworn statement that they do not already own a home in Morocco; the loan is paid into a special account. MREs are exempt from this and, since 2026, may finance several properties this way.",
        ],
      },
      {
        titre: "Interest rates",
        paragraphes: [
          "According to Bank Al-Maghrib, the average mortgage rate was 4.99% in the third quarter of 2026, across all borrowers. The policy rate has been 2.25% since June 2025. Compare with an offer from a bank in your own country, which may finance the purchase against your assets there.",
        ],
      },
      {
        titre: "Tax on rental income",
        paragraphes: [
          "Rent from a property in Morocco is taxed in Morocco. 40% of the gross rent is deducted, and the rest follows the income tax scale:",
        ],
        points: [
          "up to 40,000 DH: 0%;",
          "40,001 to 60,000 DH: 10%;",
          "60,001 to 80,000 DH: 20%;",
          "80,001 to 100,000 DH: 30%;",
          "100,001 to 180,000 DH: 34%;",
          "above 180,000 DH: 37%.",
        ],
      },
      {
        titre: "An example from the tax administration",
        paragraphes: [
          "160,000 DH of gross rent gives 96,000 DH of net income and 10,800 DH of tax, before family allowances. The return is due before 1 March.",
        ],
      },
      {
        titre: "Capital gains on resale",
        paragraphes: [
          "Capital gains are taxed at 20%, with a minimum of 3% of the sale price, even with no gain. The purchase price is indexed and increased by acquisition costs (a flat 15%, or the actual amount), works and loan interest.",
          "A main residence occupied for at least five years is exempt, including the home that MREs keep for their stays in Morocco. The return and payment are due within 30 days of the sale.",
        ],
      },
      {
        titre: "And at home? The example of France",
        paragraphes: [
          "Under the tax treaty of 29 May 1970, rent from a property in Morocco is taxable only in Morocco. France does not tax it, but takes it into account to set the rate on your other income. Capital gains are taxable in Morocco; how France treats them should be checked with a tax adviser.",
          "For Belgium, the Netherlands, Norway, Spain, Italy or the United Kingdom, the treaty signed with Morocco decides: have it checked before you buy.",
        ],
      },
      {
        titre: "Short-term letting",
        paragraphes: [
          "Renting by the night falls under Law 80-14 on tourist accommodation and its 2023 decree: a declaration then an operating licence, ID checks on guests, an individual guest form kept for one year and online declaration of nights. Look into it before letting your villa.",
        ],
      },
    ],
    citystar:
      "The CITYSTAR estate is fully funded by the developer’s own capital, and you can finance your villa with a bank mortgage. The simulator on the Investing page gives an order of magnitude for rental income, based on illustrative assumptions.",
    sources: [S.igoc, S.cgi, S.nc737, S.bam, S.tauxDirecteur, S.conventionFrance, S.bofip, S.hebergement],
  },
};
