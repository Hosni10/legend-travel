import { agencyImage, photo } from "./images";
import type { GalleryItem } from "./types";

const reel = "https://www.instagram.com/legend.travel/reels/";

/** Moments from the agency's own Instagram reels (stills exported from the published videos). */
export const agencyMoments: GalleryItem[] = [
  {
    kind: "agency",
    href: reel,
    image: agencyImage("/images/agency/reel-good-vibes-2.jpg", {
      en: "Legend Travel group dancing at sunset on a trip",
      fr: "Groupe Legend Travel dansant au coucher du soleil pendant un voyage",
      ar: "مجموعة Legend Travel ترقص عند الغروب خلال رحلة",
    }, 360, 640),
    caption: { en: "Good vibes", fr: "Good vibes", ar: "أجواء رائعة" },
  },
  {
    kind: "agency",
    href: reel,
    image: agencyImage("/images/agency/reel-ambiance-2.jpg", {
      en: "Travellers celebrating on the Legend Travel bus",
      fr: "Voyageurs faisant la fête dans le bus Legend Travel",
      ar: "مسافرون يحتفلون في حافلة Legend Travel",
    }, 360, 640),
    caption: { en: "On the road", fr: "En route", ar: "على الطريق" },
  },
  {
    kind: "agency",
    href: reel,
    image: agencyImage("/images/agency/reel-good-vibes-1.jpg", {
      en: "Smiling travellers on a hiking trail with Legend Travel",
      fr: "Voyageurs souriants sur un sentier avec Legend Travel",
      ar: "مسافرون مبتسمون على مسار مشي مع Legend Travel",
    }, 360, 640),
    caption: { en: "On the trail", fr: "Sur le sentier", ar: "على المسار" },
  },
  {
    kind: "agency",
    href: reel,
    image: agencyImage("/images/agency/reel-ambiance-1.jpg", {
      en: "Evening atmosphere on the Legend Travel bus",
      fr: "Ambiance du soir dans le bus Legend Travel",
      ar: "أجواء المساء في حافلة Legend Travel",
    }, 360, 640),
    caption: { en: "Ambiance", fr: "Ambiance", ar: "الأجواء" },
  },
];

export const landscapes: GalleryItem[] = [
  {
    kind: "destination",
    href: "/destinations/merzouga",
    image: photo("/images/hero/merzouga-dunes.jpg", {
      en: "Two walkers on a dune ridge in Erg Chebbi",
      fr: "Deux marcheurs sur une crête de dune de l'erg Chebbi",
      ar: "شخصان على قمة كثيب في عرق الشبي",
    }),
    caption: { en: "Erg Chebbi, Merzouga", fr: "Erg Chebbi, Merzouga", ar: "عرق الشبي، مرزوكة" },
  },
  {
    kind: "destination",
    href: "/destinations/chefchaouen",
    image: photo("/images/gallery/chefchaouen-street.jpg", {
      en: "A blue street in Chefchaouen",
      fr: "Une ruelle bleue de Chefchaouen",
      ar: "زقاق أزرق في شفشاون",
    }),
    caption: { en: "Chefchaouen", fr: "Chefchaouen", ar: "شفشاون" },
  },
  {
    kind: "destination",
    href: "/destinations/fes",
    image: photo("/images/gallery/fes-bab-boujloud.jpg", {
      en: "Bab Boujloud, the blue gate of Fes",
      fr: "Bab Boujloud, la porte bleue de Fès",
      ar: "باب بوجلود، الباب الأزرق لفاس",
    }),
    caption: { en: "Bab Boujloud, Fes", fr: "Bab Boujloud, Fès", ar: "باب بوجلود، فاس" },
  },
  {
    kind: "destination",
    href: "/trips/tidghine-chefchaouen",
    image: photo("/images/trips/ketama-cedars.jpg", {
      en: "Cedar forest in the Rif near Ketama",
      fr: "Forêt de cèdres dans le Rif près de Ketama",
      ar: "غابة أرز في الريف قرب كتامة",
    }),
    caption: { en: "Rif cedars", fr: "Cèdres du Rif", ar: "أرز الريف" },
  },
  {
    kind: "destination",
    href: "/destinations/marrakech",
    image: photo("/images/gallery/koutoubia.jpg", {
      en: "The Koutoubia minaret above Marrakech",
      fr: "Le minaret de la Koutoubia au-dessus de Marrakech",
      ar: "صومعة الكتبية فوق مراكش",
    }),
    caption: { en: "Koutoubia, Marrakech", fr: "Koutoubia, Marrakech", ar: "الكتبية، مراكش" },
  },
  {
    kind: "destination",
    href: "/destinations/al-hoceima",
    image: photo("/images/destinations/al-hoceima.jpg", {
      en: "Quemado bay in Al Hoceima",
      fr: "La baie de Quemado à Al Hoceima",
      ar: "خليج كيمادو بالحسيمة",
    }),
    caption: { en: "Al Hoceima", fr: "Al Hoceima", ar: "الحسيمة" },
  },
  {
    kind: "destination",
    href: "/destinations/chefchaouen",
    image: photo("/images/gallery/akchour-waterfall.jpg", {
      en: "The trail to the Akchour waterfalls",
      fr: "Le sentier des cascades d'Akchour",
      ar: "مسار شلالات أقشور",
    }),
    caption: { en: "Akchour", fr: "Akchour", ar: "أقشور" },
  },
  {
    kind: "destination",
    href: "/destinations/agafay",
    image: photo("/images/destinations/agafay.jpg", {
      en: "Hills of the Agafay desert",
      fr: "Collines du désert d'Agafay",
      ar: "تلال صحراء أكفاي",
    }),
    caption: { en: "Agafay", fr: "Agafay", ar: "أكفاي" },
  },
  {
    kind: "destination",
    href: "/destinations/essaouira",
    image: photo("/images/destinations/essaouira.jpg", {
      en: "Fishing boats in Essaouira",
      fr: "Barques de pêche à Essaouira",
      ar: "قوارب الصيد في الصويرة",
    }),
    caption: { en: "Essaouira", fr: "Essaouira", ar: "الصويرة" },
  },
];
