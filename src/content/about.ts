import type { Localized } from "./types";

/**
 * Each reason is grounded in something the agency publishes; `basis` records where.
 * Add "personalized travel" or a founding story here only once the agency confirms it.
 */
export const reasons: { key: string; title: Localized; text: Localized; basis: string }[] = [
  {
    key: "all-in",
    basis: "Package posters: Transport A/R, Hôtel/Gîte, Repas, Guides, Animation",
    title: { en: "Carefully organized trips", fr: "Des voyages bien organisés", ar: "رحلات منظمة بعناية" },
    text: {
      en: "Our packages bundle return transport, accommodation, meals, guides and entertainment, so you only have to show up.",
      fr: "Nos séjours réunissent transport aller-retour, hébergement, repas, guides et animation : il ne vous reste qu'à venir.",
      ar: "تجمع رحلاتنا النقل ذهاباً وإياباً والإقامة والوجبات والمرشدين والتنشيط، فلا يبقى عليك سوى الحضور.",
    },
  },
  {
    key: "local",
    basis: "Facebook page location: Rabat",
    title: { en: "Local expertise", fr: "Une expertise locale", ar: "خبرة محلية" },
    text: {
      en: "We are a Moroccan team based in Rabat, travelling the Rif, the Atlas and the desert with our groups.",
      fr: "Nous sommes une équipe marocaine basée à Rabat, qui parcourt le Rif, l'Atlas et le désert avec ses groupes.",
      ar: "نحن فريق مغربي مقره الرباط، نجوب الريف والأطلس والصحراء رفقة مجموعاتنا.",
    },
  },
  {
    key: "authentic",
    basis: "Instagram highlights: Merzouga, Agafay, Tour du Nord, Al Hoceima, Chefchaouen, Amsefrane, Fahs Lmhar",
    title: { en: "Authentic experiences", fr: "Des expériences authentiques", ar: "تجارب أصيلة" },
    text: {
      en: "From Merzouga to Al Hoceima, our trips go beyond the postcard to mountain villages, forests and quiet valleys.",
      fr: "De Merzouga à Al Hoceima, nos voyages vont au-delà de la carte postale : villages de montagne, forêts et vallées paisibles.",
      ar: "من مرزوكة إلى الحسيمة، تتجاوز رحلاتنا الصور النمطية نحو القرى الجبلية والغابات والوديان الهادئة.",
    },
  },
  {
    key: "assistance",
    basis: "Instagram bio: two phone lines and email; WhatsApp inquiries",
    title: { en: "Friendly assistance", fr: "Une assistance chaleureuse", ar: "مواكبة ودية" },
    text: {
      en: "Two phone lines, WhatsApp and email: a real person answers your questions before, during and after the trip.",
      fr: "Deux lignes téléphoniques, WhatsApp et e-mail : une vraie personne répond à vos questions avant, pendant et après le voyage.",
      ar: "خطان هاتفيان وواتساب وبريد إلكتروني: شخص حقيقي يجيب عن أسئلتك قبل الرحلة وخلالها وبعدها.",
    },
  },
  {
    key: "vibes",
    basis: "Instagram reels: group trips, 'Ambiance' and 'Good vibes'",
    title: { en: "Good vibes on the road", fr: "De la bonne ambiance en route", ar: "أجواء رائعة على الطريق" },
    text: {
      en: "Our group trips are known for their atmosphere: music on the bus, new friends and memories to share.",
      fr: "Nos voyages en groupe sont réputés pour leur ambiance : musique dans le bus, nouvelles rencontres et souvenirs à partager.",
      ar: "تشتهر رحلاتنا الجماعية بأجوائها: موسيقى في الحافلة، وأصدقاء جدد، وذكريات للمشاركة.",
    },
  },
];

export const values: { key: string; title: Localized; text: Localized }[] = [
  {
    key: "confidence",
    title: { en: "Travel with confidence", fr: "Voyager en confiance", ar: "السفر بثقة" },
    text: {
      en: "Our motto. Clear inclusions, a reachable team and trips organized from start to finish.",
      fr: "Notre devise. Des prestations claires, une équipe joignable et des voyages organisés de bout en bout.",
      ar: "شعارنا. خدمات واضحة، وفريق قريب منك، ورحلات منظمة من البداية إلى النهاية.",
    },
  },
  {
    key: "morocco",
    title: { en: "Morocco first", fr: "Le Maroc avant tout", ar: "المغرب أولاً" },
    text: {
      en: "We focus on travel within Morocco, for Moroccans and visitors alike.",
      fr: "Nous nous concentrons sur le voyage au Maroc, pour les Marocains comme pour les visiteurs.",
      ar: "نركز على السفر داخل المغرب، للمغاربة والزوار على حد سواء.",
    },
  },
  {
    key: "together",
    title: { en: "Better together", fr: "Mieux ensemble", ar: "معاً أجمل" },
    text: {
      en: "Shared journeys, shared tables and a friendly atmosphere on every trip.",
      fr: "Des trajets partagés, des tables partagées et une ambiance conviviale à chaque voyage.",
      ar: "طريق مشترك، ومائدة مشتركة، وأجواء ودية في كل رحلة.",
    },
  },
];

/** Team members are shown on the About page only once provided by the agency. */
export const team: { name: string; role: Localized; photo?: string }[] = [];
