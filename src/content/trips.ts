import { agencyImage, photo } from "./images";
import type { Localized, Trip } from "./types";

/**
 * Packages published by Legend Travel on Instagram on 7 Dec 2026.
 * Verified from the official posters: name, region, price, "2 nuits", and the included
 * services (Transport touristique A/R, Hôtel or Gîte, Repas, Guides, Animation).
 * Not published, so intentionally left empty: day-by-day itinerary, exclusions, dates.
 */

const included = (stay: Localized): Localized<string[]> => ({
  en: ["Return tourist transport", stay.en, "Meals", "Guides", "Entertainment"],
  fr: ["Transport touristique aller-retour", stay.fr, "Repas", "Guides", "Animation"],
  ar: ["النقل السياحي ذهاباً وإياباً", stay.ar, "الوجبات", "المرشدون", "التنشيط"],
});

const practicalInfo: Localized<string[]> = {
  en: [
    "Departure dates and the meeting point are confirmed by the team on WhatsApp.",
    "Booking and payment details are shared directly by Legend Travel.",
    "Mountain weather changes quickly: pack warm layers and good walking shoes.",
  ],
  fr: [
    "Les dates de départ et le point de rendez-vous sont confirmés par l'équipe sur WhatsApp.",
    "Les modalités de réservation et de paiement sont communiquées directement par Legend Travel.",
    "En montagne, la météo change vite : prévoyez des vêtements chauds et de bonnes chaussures de marche.",
  ],
  ar: [
    "تؤكد مواعيد الانطلاق ونقطة التجمع من طرف الفريق عبر واتساب.",
    "تُرسل تفاصيل الحجز والأداء مباشرة من طرف Legend Travel.",
    "يتغير الطقس بسرعة في الجبل: احرصوا على ملابس دافئة وأحذية مشي مريحة.",
  ],
};

export const trips: Trip[] = [
  {
    slug: "tidghine-chefchaouen",
    order: 1,
    featured: true,
    destinationSlug: "chefchaouen",
    title: { en: "Tidghine — Chefchaouen", fr: "Tidghine — Chefchaouen", ar: "تدغين — شفشاون" },
    area: {
      en: "Rif Mountains · Chefchaouen region",
      fr: "Montagnes du Rif · région de Chefchaouen",
      ar: "جبال الريف · منطقة شفشاون",
    },
    summary: {
      en: "A two-night mountain getaway to Tidghine in the Rif, with transport, hotel, meals, guides and entertainment included.",
      fr: "Une escapade de deux nuits à Tidghine, dans le Rif : transport, hôtel, repas, guides et animation inclus.",
      ar: "عطلة جبلية لليلتين في تدغين بجبال الريف، تشمل النقل والفندق والوجبات والمرشدين والتنشيط.",
    },
    overview: {
      en: "Jbel Tidghine is the highest summit of the Rif, rising to about 2,450 metres among cedar forests. Legend Travel's Tidghine package is a guided two-night trip in the Chefchaouen region, with return tourist transport, a hotel stay, meals and entertainment. Message the team on WhatsApp for the next departure dates and the detailed programme.",
      fr: "Le Jbel Tidghine est le plus haut sommet du Rif, culminant à environ 2 450 mètres au milieu des forêts de cèdres. Le séjour Tidghine de Legend Travel est un voyage guidé de deux nuits dans la région de Chefchaouen, avec transport touristique aller-retour, hébergement à l'hôtel, repas et animation. Écrivez à l'équipe sur WhatsApp pour connaître les prochaines dates de départ et le programme détaillé.",
      ar: "جبل تدغين أعلى قمة في سلسلة جبال الريف، يرتفع إلى نحو 2450 متراً وسط غابات الأرز. رحلة تدغين مع Legend Travel رحلة مؤطرة لليلتين في منطقة شفشاون، تشمل النقل السياحي ذهاباً وإياباً، والإقامة في فندق، والوجبات والتنشيط. راسلوا الفريق عبر واتساب لمعرفة مواعيد الانطلاق القادمة والبرنامج المفصل.",
    },
    nights: 2,
    price: { amount: 1250, currency: "MAD" },
    experiences: ["mountain", "hiking", "snow"],
    categories: ["weekend", "group"],
    coverImage: photo("/images/trips/ketama-snow.jpg", {
      en: "Snow-covered cedar forest in the Ketama area of the Rif",
      fr: "Forêt de cèdres enneigée dans la région de Ketama, dans le Rif",
      ar: "غابة أرز مكسوة بالثلوج بمنطقة كتامة في الريف",
    }),
    gallery: [
      agencyImage("/images/agency/poster-tidghine.jpg", {
        en: "Official Legend Travel poster for the Tidghine trip",
        fr: "Affiche officielle Legend Travel du voyage Tidghine",
        ar: "الملصق الرسمي لرحلة تدغين من Legend Travel",
      }, 640, 640),
      photo("/images/trips/ketama-cedars.jpg", {
        en: "Cedar trees in the Ketama forest",
        fr: "Cèdres dans la forêt de Ketama",
        ar: "أشجار الأرز في غابة كتامة",
      }),
      photo("/images/trips/rif-snow.jpg", {
        en: "A snowy day in the Rif mountains",
        fr: "Une journée enneigée dans les montagnes du Rif",
        ar: "يوم مثلج في جبال الريف",
      }),
    ],
    highlights: {
      en: ["Jbel Tidghine, the highest peak of the Rif", "Guided walks with the team", "Cedar forests of the Rif", "Entertainment throughout the trip"],
      fr: ["Le Jbel Tidghine, plus haut sommet du Rif", "Marches guidées avec l'équipe", "Les forêts de cèdres du Rif", "Animation tout au long du voyage"],
      ar: ["جبل تدغين، أعلى قمة في الريف", "جولات مشي مؤطرة مع الفريق", "غابات الأرز في الريف", "تنشيط طوال الرحلة"],
    },
    itinerary: [],
    included: included({ en: "Hotel accommodation (2 nights)", fr: "Hébergement à l'hôtel (2 nuits)", ar: "الإقامة في فندق (ليلتان)" }),
    excluded: { en: [], fr: [], ar: [] },
    practicalInfo,
    source: {
      label: "Instagram @legend.travel",
      url: "https://www.instagram.com/legend.travel/p/DgqNCRJFsTn/",
      publishedAt: "2026-12-07",
    },
  },
  {
    slug: "imlchil-bab-nouayad",
    order: 2,
    featured: true,
    destinationSlug: "imlchil",
    title: { en: "Imlchil — Bab n'Ouayad", fr: "Imlchil — Bab n'Ouayad", ar: "إملشيل — باب نواياد" },
    area: {
      en: "Eastern High Atlas · Imlchil",
      fr: "Haut Atlas oriental · Imlchil",
      ar: "الأطلس الكبير الشرقي · إملشيل",
    },
    summary: {
      en: "Two nights in the high country of Imlchil, heading for Bab n'Ouayad (2,804 m), with transport, gîte, meals, guides and entertainment included.",
      fr: "Deux nuits sur les hauteurs d'Imlchil, cap sur Bab n'Ouayad (2 804 m) : transport, gîte, repas, guides et animation inclus.",
      ar: "ليلتان في مرتفعات إملشيل نحو قمة باب نواياد (2804 م)، تشمل النقل والمأوى والوجبات والمرشدين والتنشيط.",
    },
    overview: {
      en: "Imlchil sits on the high plateaus of the eastern High Atlas, home to the lakes Isli and Tislit and the Aït Haddidou villages. This Legend Travel package heads for Mount Bab n'Ouayad, signposted at 2,804 metres, on a guided two-night trip with return tourist transport, gîte accommodation, meals and entertainment. Message the team on WhatsApp for upcoming dates and the full programme.",
      fr: "Imlchil se trouve sur les hauts plateaux du Haut Atlas oriental, entre les lacs Isli et Tislit et les villages des Aït Haddidou. Ce séjour Legend Travel met le cap sur le mont Bab n'Ouayad, culminant à 2 804 mètres, pour un voyage guidé de deux nuits avec transport touristique aller-retour, hébergement en gîte, repas et animation. Écrivez à l'équipe sur WhatsApp pour les prochaines dates et le programme complet.",
      ar: "تقع إملشيل على الهضاب العالية للأطلس الكبير الشرقي، موطن بحيرتي إسلي وتسليت وقرى آيت حديدو. تتجه هذه الرحلة مع Legend Travel نحو جبل باب نواياد على ارتفاع 2804 متر، في رحلة مؤطرة لليلتين تشمل النقل السياحي ذهاباً وإياباً، والإقامة في مأوى جبلي، والوجبات والتنشيط. راسلوا الفريق عبر واتساب لمعرفة المواعيد القادمة والبرنامج الكامل.",
    },
    nights: 2,
    price: { amount: 1200, currency: "MAD" },
    experiences: ["mountain", "hiking", "snow"],
    categories: ["weekend", "group"],
    coverImage: photo("/images/destinations/imlchil.jpg", {
      en: "Lake Isli near Imlchil in the High Atlas",
      fr: "Le lac Isli près d'Imlchil dans le Haut Atlas",
      ar: "بحيرة إسلي قرب إملشيل في الأطلس الكبير",
    }),
    gallery: [
      agencyImage("/images/agency/poster-imlchil.jpg", {
        en: "Official Legend Travel poster for the Imlchil – Bab n'Ouayad trip",
        fr: "Affiche officielle Legend Travel du voyage Imlchil – Bab n'Ouayad",
        ar: "الملصق الرسمي لرحلة إملشيل – باب نواياد من Legend Travel",
      }, 640, 640),
      photo("/images/destinations/atlas-mountains.jpg", {
        en: "Snow-covered peaks of the High Atlas",
        fr: "Sommets enneigés du Haut Atlas",
        ar: "قمم الأطلس الكبير المكسوة بالثلوج",
      }),
    ],
    highlights: {
      en: ["Mount Bab n'Ouayad, 2,804 m", "The high plateaus of the eastern Atlas", "Guided walks with the team", "Gîte accommodation in the mountains"],
      fr: ["Le mont Bab n'Ouayad, 2 804 m", "Les hauts plateaux de l'Atlas oriental", "Marches guidées avec l'équipe", "Hébergement en gîte de montagne"],
      ar: ["جبل باب نواياد، 2804 م", "الهضاب العالية للأطلس الشرقي", "جولات مشي مؤطرة مع الفريق", "الإقامة في مأوى جبلي"],
    },
    itinerary: [],
    included: included({ en: "Gîte accommodation (2 nights)", fr: "Hébergement en gîte (2 nuits)", ar: "الإقامة في مأوى جبلي (ليلتان)" }),
    excluded: { en: [], fr: [], ar: [] },
    practicalInfo,
    source: {
      label: "Instagram @legend.travel",
      url: "https://www.instagram.com/legend.travel/p/DgqMsUuFrsL/",
      publishedAt: "2026-12-07",
    },
  },
  {
    slug: "fahs-lmhar-chefchaouen",
    order: 3,
    featured: true,
    destinationSlug: "chefchaouen",
    title: { en: "Fahs Lmhar — Chefchaouen", fr: "Fahs Lmhar — Chefchaouen", ar: "فحص لمهار — شفشاون" },
    area: {
      en: "Rif Mountains · Chefchaouen region",
      fr: "Montagnes du Rif · région de Chefchaouen",
      ar: "جبال الريف · منطقة شفشاون",
    },
    summary: {
      en: "A two-night nature escape to Fahs Lmhar in the Chefchaouen region, with transport, hotel, meals, guides and entertainment included.",
      fr: "Une escapade nature de deux nuits à Fahs Lmhar, dans la région de Chefchaouen : transport, hôtel, repas, guides et animation inclus.",
      ar: "عطلة في أحضان الطبيعة لليلتين في فحص لمهار بمنطقة شفشاون، تشمل النقل والفندق والوجبات والمرشدين والتنشيط.",
    },
    overview: {
      en: "Fahs Lmhar lies in the Chefchaouen region of the Rif, a setting of green countryside and mountain views made for an easy-going nature weekend. Legend Travel's package is a guided two-night trip with return tourist transport, a hotel stay, meals and entertainment. Ask the team on WhatsApp for departure dates and the detailed programme.",
      fr: "Fahs Lmhar se trouve dans la région de Chefchaouen, dans le Rif : un décor de campagne verdoyante et de montagnes, idéal pour un week-end nature en toute simplicité. Le séjour Legend Travel est un voyage guidé de deux nuits avec transport touristique aller-retour, hébergement à l'hôtel, repas et animation. Demandez les dates de départ et le programme détaillé à l'équipe sur WhatsApp.",
      ar: "يقع فحص لمهار في منطقة شفشاون بجبال الريف، بين الطبيعة الخضراء والإطلالات الجبلية، وهو مكان مثالي لعطلة نهاية أسبوع هادئة في الطبيعة. رحلة Legend Travel رحلة مؤطرة لليلتين تشمل النقل السياحي ذهاباً وإياباً، والإقامة في فندق، والوجبات والتنشيط. اسألوا الفريق عبر واتساب عن مواعيد الانطلاق والبرنامج المفصل.",
    },
    nights: 2,
    price: { amount: 1190, currency: "MAD" },
    experiences: ["nature", "hiking", "mountain"],
    categories: ["weekend", "group"],
    coverImage: photo("/images/trips/chefchaouen-valley.jpg", {
      en: "Green fields below the snow-capped Rif mountains near Chefchaouen",
      fr: "Prairies verdoyantes sous les sommets enneigés du Rif près de Chefchaouen",
      ar: "حقول خضراء تحت قمم الريف المكسوة بالثلوج قرب شفشاون",
    }),
    gallery: [
      agencyImage("/images/agency/poster-fahs-lmhar.jpg", {
        en: "Official Legend Travel poster for the Fahs Lmhar trip",
        fr: "Affiche officielle Legend Travel du voyage Fahs Lmhar",
        ar: "الملصق الرسمي لرحلة فحص لمهار من Legend Travel",
      }, 640, 640),
      photo("/images/trips/rif-akchour.jpg", {
        en: "Green gorges of the Rif in the Chefchaouen region",
        fr: "Gorges verdoyantes du Rif dans la région de Chefchaouen",
        ar: "خوانق الريف الخضراء بمنطقة شفشاون",
      }),
      photo("/images/gallery/akchour-waterfall.jpg", {
        en: "Trail to the Akchour waterfalls near Chefchaouen",
        fr: "Le sentier des cascades d'Akchour près de Chefchaouen",
        ar: "مسار شلالات أقشور قرب شفشاون",
      }),
    ],
    highlights: {
      en: ["Green Rif countryside around Chefchaouen", "Guided nature walks", "Hotel, meals and entertainment included"],
      fr: ["La campagne verdoyante du Rif autour de Chefchaouen", "Balades nature guidées", "Hôtel, repas et animation inclus"],
      ar: ["طبيعة الريف الخضراء حول شفشاون", "جولات مؤطرة في الطبيعة", "الفندق والوجبات والتنشيط مشمولة"],
    },
    itinerary: [],
    included: included({ en: "Hotel accommodation (2 nights)", fr: "Hébergement à l'hôtel (2 nuits)", ar: "الإقامة في فندق (ليلتان)" }),
    excluded: { en: [], fr: [], ar: [] },
    practicalInfo,
    source: {
      label: "Instagram @legend.travel",
      url: "https://www.instagram.com/legend.travel/p/DgqLdHaFh_B/",
      publishedAt: "2026-12-07",
    },
  },
];
