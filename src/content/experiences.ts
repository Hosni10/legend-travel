import { photo } from "./images";
import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    key: "cultural",
    title: { en: "Cultural discovery", fr: "Découverte culturelle", ar: "اكتشاف ثقافي" },
    description: {
      en: "Medinas, souks and living traditions — from henna artists in Jemaa el-Fnaa to the blue lanes of Chefchaouen.",
      fr: "Médinas, souks et traditions vivantes, des artistes du henné de Jemaa el-Fna aux ruelles bleues de Chefchaouen.",
      ar: "مدن عتيقة وأسواق وتقاليد حية، من نقاشات الحناء في جامع الفنا إلى أزقة شفشاون الزرقاء.",
    },
    image: photo("/images/experiences/cultural.jpg", {
      en: "A henna artist at work in Jemaa el-Fnaa, Marrakech",
      fr: "Une artiste du henné à l'œuvre sur la place Jemaa el-Fna, Marrakech",
      ar: "نقاشة حناء في ساحة جامع الفنا بمراكش",
    }),
    destinationSlugs: ["marrakech", "chefchaouen", "fes"],
  },
  {
    key: "desert",
    title: { en: "Desert adventures", fr: "Aventures dans le désert", ar: "مغامرات صحراوية" },
    description: {
      en: "Golden dunes at Merzouga, the stone hills of Agafay, camel treks and nights beneath an open sky.",
      fr: "Les dunes dorées de Merzouga, les collines pierreuses d'Agafay, les balades à dromadaire et les nuits à la belle étoile.",
      ar: "كثبان مرزوكة الذهبية، وتلال أكفاي الحجرية، وجولات على الجمال، وليالٍ تحت سماء مفتوحة.",
    },
    image: photo("/images/experiences/desert.jpg", {
      en: "Dromedaries resting in the Agafay desert",
      fr: "Dromadaires au repos dans le désert d'Agafay",
      ar: "جمال تستريح في صحراء أكفاي",
    }),
    destinationSlugs: ["merzouga", "agafay"],
  },
  {
    key: "mountain",
    title: { en: "Mountain escapes", fr: "Évasions en montagne", ar: "ملاذات جبلية" },
    description: {
      en: "Snowy peaks, cedar forests and high plateaus across the Rif and the Atlas — the heart of our weekend trips.",
      fr: "Sommets enneigés, forêts de cèdres et hauts plateaux du Rif et de l'Atlas : le cœur de nos week-ends.",
      ar: "قمم مثلجة وغابات أرز وهضاب عالية في الريف والأطلس، قلب رحلاتنا في عطل نهاية الأسبوع.",
    },
    image: photo("/images/experiences/mountain.jpg", {
      en: "Cedar forest and hills in the Middle Atlas near Ifrane",
      fr: "Forêt de cèdres et collines du Moyen Atlas près d'Ifrane",
      ar: "غابة أرز وتلال في الأطلس المتوسط قرب إفران",
    }),
    destinationSlugs: ["atlas-mountains", "imlchil", "chefchaouen"],
  },
  {
    key: "coastal",
    title: { en: "Coastal experiences", fr: "Escapades côtières", ar: "تجارب ساحلية" },
    description: {
      en: "Mediterranean coves at Al Hoceima, Atlantic winds in Essaouira and long beaches in Agadir.",
      fr: "Les criques méditerranéennes d'Al Hoceima, les vents atlantiques d'Essaouira et les longues plages d'Agadir.",
      ar: "خلجان المتوسط في الحسيمة، ورياح الأطلسي في الصويرة، وشواطئ أكادير الطويلة.",
    },
    image: photo("/images/experiences/coastal.jpg", {
      en: "Boats moored at the docks of Essaouira harbour",
      fr: "Bateaux amarrés aux quais du port d'Essaouira",
      ar: "قوارب راسية على أرصفة ميناء الصويرة",
    }),
    destinationSlugs: ["al-hoceima", "essaouira", "agadir"],
  },
  {
    key: "historical",
    title: { en: "Historical tours", fr: "Circuits historiques", ar: "جولات تاريخية" },
    description: {
      en: "Imperial cities, ancient medinas and earthen ksour that tell a thousand years of Moroccan history.",
      fr: "Villes impériales, médinas anciennes et ksour de terre qui racontent mille ans d'histoire marocaine.",
      ar: "مدن إمبراطورية ومدن عتيقة وقصور طينية تحكي ألف عام من تاريخ المغرب.",
    },
    image: photo("/images/experiences/historical.jpg", {
      en: "The earthen ksar of Aït Benhaddou",
      fr: "Le ksar en terre d'Aït Benhaddou",
      ar: "قصر آيت بن حدو الطيني",
    }),
    destinationSlugs: ["fes", "marrakech", "casablanca"],
  },
  {
    key: "food",
    title: { en: "Local food & traditions", fr: "Saveurs et traditions locales", ar: "المطبخ والتقاليد المحلية" },
    description: {
      en: "Slow-cooked tagines, mint tea and regional dishes shared along the way.",
      fr: "Tajines mijotés, thé à la menthe et spécialités régionales partagés en chemin.",
      ar: "طواجن مطهوة على نار هادئة، وأتاي بالنعناع، وأطباق محلية نتقاسمها على الطريق.",
    },
    image: photo("/images/experiences/food.jpg", {
      en: "A Moroccan meat tagine with olives and preserved lemon",
      fr: "Un tajine marocain à la viande, aux olives et au citron confit",
      ar: "طاجين مغربي باللحم والزيتون والحامض المصبر",
    }),
    destinationSlugs: ["fes", "marrakech", "essaouira"],
  },
];
