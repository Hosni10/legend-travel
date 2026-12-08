import { photo } from "./images";
import type { Destination } from "./types";

/**
 * Destination guides. Descriptions are general, publicly known facts about each place,
 * not agency claims. Packages are linked by `Trip.destinationSlug`.
 */
export const destinations: Destination[] = [
  {
    slug: "marrakech",
    order: 1,
    featured: true,
    region: "imperial",
    name: { en: "Marrakech", fr: "Marrakech", ar: "مراكش" },
    location: {
      en: "Marrakech-Safi, at the foot of the High Atlas",
      fr: "Marrakech-Safi, au pied du Haut Atlas",
      ar: "جهة مراكش آسفي، عند سفوح الأطلس الكبير",
    },
    tagline: {
      en: "The red city at the foot of the Atlas",
      fr: "La ville rouge au pied de l'Atlas",
      ar: "المدينة الحمراء عند سفح الأطلس",
    },
    description: {
      en: "Marrakech moves to its own rhythm: the storytellers and food stalls of Jemaa el-Fnaa at dusk, the Koutoubia minaret above the rooftops, and quiet riads hidden behind the ochre walls of the medina.",
      fr: "Marrakech vit à son propre rythme : les conteurs et les étals de Jemaa el-Fna au crépuscule, le minaret de la Koutoubia au-dessus des toits et des riads paisibles cachés derrière les remparts ocre de la médina.",
      ar: "لمراكش إيقاعها الخاص: حكواتيو ساحة جامع الفنا وأكشاك الأكل عند الغروب، وصومعة الكتبية فوق الأسطح، ورياض هادئة خلف أسوار المدينة العتيقة الحمراء.",
    },
    highlights: {
      en: ["Jemaa el-Fnaa square at sunset", "The Koutoubia minaret", "The souks of the medina", "Gardens and riads"],
      fr: ["La place Jemaa el-Fna au coucher du soleil", "Le minaret de la Koutoubia", "Les souks de la médina", "Jardins et riads"],
      ar: ["ساحة جامع الفنا عند الغروب", "صومعة الكتبية", "أسواق المدينة العتيقة", "الحدائق والرياض"],
    },
    image: photo("/images/destinations/marrakech.jpg", {
      en: "Jemaa el-Fnaa square in Marrakech at sunset",
      fr: "La place Jemaa el-Fna à Marrakech au coucher du soleil",
      ar: "ساحة جامع الفنا بمراكش عند الغروب",
    }),
  },
  {
    slug: "chefchaouen",
    order: 2,
    featured: true,
    region: "north",
    name: { en: "Chefchaouen", fr: "Chefchaouen", ar: "شفشاون" },
    location: {
      en: "Rif Mountains, northern Morocco",
      fr: "Montagnes du Rif, nord du Maroc",
      ar: "جبال الريف، شمال المغرب",
    },
    tagline: {
      en: "The blue pearl of the Rif",
      fr: "La perle bleue du Rif",
      ar: "جوهرة الريف الزرقاء",
    },
    description: {
      en: "Set against the Rif mountains, Chefchaouen is a medina washed in shades of blue. Its quiet lanes, mountain air and the trails around it — from Akchour to the high Rif — make it a favourite base for nature escapes.",
      fr: "Adossée aux montagnes du Rif, Chefchaouen est une médina baignée de bleu. Ses ruelles paisibles, l'air des montagnes et les sentiers alentour — d'Akchour aux sommets du Rif — en font une base idéale pour se ressourcer en pleine nature.",
      ar: "تستند شفشاون إلى جبال الريف، مدينة عتيقة تكسوها درجات الأزرق. أزقتها الهادئة وهواء الجبل والمسارات المحيطة بها، من أقشور إلى قمم الريف، تجعلها منطلقاً مثالياً للهروب إلى الطبيعة.",
    },
    highlights: {
      en: ["The blue-washed lanes of the medina", "Outa el Hammam square and the kasbah", "Akchour waterfalls and Talassemtane National Park", "The view from the Spanish Mosque"],
      fr: ["Les ruelles bleues de la médina", "La place Outa el Hammam et la kasbah", "Les cascades d'Akchour et le parc national de Talassemtane", "La vue depuis la mosquée espagnole"],
      ar: ["أزقة المدينة العتيقة الزرقاء", "ساحة وطاء الحمام والقصبة", "شلالات أقشور والمنتزه الوطني تلاسمطان", "الإطلالة من المسجد الإسباني"],
    },
    image: photo("/images/destinations/chefchaouen.jpg", {
      en: "Blue-painted houses of Chefchaouen against the Rif mountains",
      fr: "Les maisons bleues de Chefchaouen face aux montagnes du Rif",
      ar: "بيوت شفشاون الزرقاء أمام جبال الريف",
    }),
  },
  {
    slug: "fes",
    order: 3,
    featured: true,
    region: "imperial",
    name: { en: "Fes", fr: "Fès", ar: "فاس" },
    location: {
      en: "Fès-Meknès, northern interior",
      fr: "Fès-Meknès, intérieur nord",
      ar: "جهة فاس مكناس، شمال وسط المغرب",
    },
    tagline: {
      en: "Morocco's spiritual and artisan heart",
      fr: "Le cœur spirituel et artisan du Maroc",
      ar: "القلب الروحي والحرفي للمغرب",
    },
    description: {
      en: "Fes el-Bali is one of the largest car-free urban areas in the world — a labyrinth of workshops, madrasas and fountains where crafts such as leather tanning and zellige are still practised by hand.",
      fr: "Fès el-Bali est l'une des plus grandes zones urbaines sans voitures au monde : un labyrinthe d'ateliers, de médersas et de fontaines où le tannage du cuir et le zellige se pratiquent encore à la main.",
      ar: "فاس البالي من أكبر المناطق الحضرية الخالية من السيارات في العالم، متاهة من الورشات والمدارس العتيقة والسقايات، ما زالت فيها حرف كدباغة الجلد وصناعة الزليج تُمارس باليد.",
    },
    highlights: {
      en: ["The Fes el-Bali medina, a UNESCO World Heritage site", "The Chouara tannery", "Bab Boujloud, the blue gate", "Al-Qarawiyyin and the medersas"],
      fr: ["La médina de Fès el-Bali, patrimoine mondial de l'UNESCO", "La tannerie Chouara", "Bab Boujloud, la porte bleue", "Al Quaraouiyine et les médersas"],
      ar: ["المدينة العتيقة فاس البالي، تراث عالمي لليونسكو", "دار الدباغة شوارة", "باب بوجلود، الباب الأزرق", "جامع القرويين والمدارس العتيقة"],
    },
    image: photo("/images/destinations/fes.jpg", {
      en: "Dye pits of the Chouara tannery in Fes",
      fr: "Les cuves de teinture de la tannerie Chouara à Fès",
      ar: "أحواض الصباغة في دار الدباغة شوارة بفاس",
    }),
  },
  {
    slug: "merzouga",
    order: 4,
    featured: true,
    region: "desert",
    name: { en: "Merzouga & the Sahara", fr: "Merzouga et le Sahara", ar: "مرزوكة والصحراء" },
    location: {
      en: "Erg Chebbi, Drâa-Tafilalet",
      fr: "Erg Chebbi, Drâa-Tafilalet",
      ar: "عرق الشبي، جهة درعة تافيلالت",
    },
    tagline: {
      en: "Where the dunes of Erg Chebbi rise",
      fr: "Là où s'élèvent les dunes de l'erg Chebbi",
      ar: "حيث ترتفع كثبان عرق الشبي",
    },
    description: {
      en: "On the edge of the Sahara, the golden dunes of Erg Chebbi rise to around 150 metres. Merzouga is the place for sunrise over the sand, camel treks and quiet nights under a sky full of stars.",
      fr: "Aux portes du Sahara, les dunes dorées de l'erg Chebbi s'élèvent jusqu'à environ 150 mètres. Merzouga, c'est le lever du soleil sur le sable, les balades à dos de dromadaire et des nuits paisibles sous un ciel étoilé.",
      ar: "على أطراف الصحراء الكبرى، ترتفع كثبان عرق الشبي الذهبية إلى نحو 150 متراً. مرزوكة هي شروق الشمس فوق الرمال، وجولات على ظهور الجمال، وليالٍ هادئة تحت سماء مرصعة بالنجوم.",
    },
    highlights: {
      en: ["Sunrise and sunset over Erg Chebbi", "Camel treks into the dunes", "Nights in a desert camp", "Stargazing far from city lights"],
      fr: ["Lever et coucher du soleil sur l'erg Chebbi", "Balade à dos de dromadaire dans les dunes", "Nuit en bivouac", "Les étoiles loin des lumières de la ville"],
      ar: ["الشروق والغروب فوق عرق الشبي", "جولة على ظهر الجمل بين الكثبان", "ليلة في مخيم صحراوي", "تأمل النجوم بعيداً عن أضواء المدن"],
    },
    image: photo("/images/destinations/merzouga.jpg", {
      en: "Golden dunes of Erg Chebbi near Merzouga",
      fr: "Les dunes dorées de l'erg Chebbi près de Merzouga",
      ar: "كثبان عرق الشبي الذهبية قرب مرزوكة",
    }),
  },
  {
    slug: "essaouira",
    order: 5,
    featured: true,
    region: "atlantic",
    name: { en: "Essaouira", fr: "Essaouira", ar: "الصويرة" },
    location: {
      en: "Atlantic coast, Marrakech-Safi",
      fr: "Côte atlantique, Marrakech-Safi",
      ar: "الساحل الأطلسي، جهة مراكش آسفي",
    },
    tagline: {
      en: "Wind, ramparts and the Atlantic",
      fr: "Le vent, les remparts et l'Atlantique",
      ar: "الريح والأسوار والمحيط",
    },
    description: {
      en: "A fortified port town on the Atlantic, Essaouira pairs a white-and-blue medina with a working fishing harbour, sea ramparts and steady trade winds loved by surfers and kitesurfers.",
      fr: "Port fortifié face à l'Atlantique, Essaouira associe une médina blanche et bleue, un port de pêche animé, des remparts sur l'océan et des alizés réguliers prisés des surfeurs et des kitesurfeurs.",
      ar: "مدينة مرفئية محصنة على المحيط الأطلسي، تجمع الصويرة بين مدينة عتيقة بالأبيض والأزرق، وميناء صيد نابض بالحياة، وأسوار مطلة على البحر، ورياح منتظمة يعشقها ركاب الأمواج.",
    },
    highlights: {
      en: ["The UNESCO-listed medina", "Blue fishing boats in the port", "The Skala ramparts at sunset", "Wide beaches and trade winds"],
      fr: ["La médina classée à l'UNESCO", "Les barques bleues du port", "Les remparts de la Skala au coucher du soleil", "De longues plages et les alizés"],
      ar: ["المدينة العتيقة المصنفة تراثاً عالمياً", "قوارب الصيد الزرقاء في الميناء", "أسوار السقالة عند الغروب", "شواطئ واسعة ورياح الأطلسي"],
    },
    image: photo("/images/destinations/essaouira.jpg", {
      en: "Fishing boats in the harbour of Essaouira",
      fr: "Barques de pêche dans le port d'Essaouira",
      ar: "قوارب الصيد في ميناء الصويرة",
    }),
  },
  {
    slug: "casablanca",
    order: 6,
    featured: true,
    region: "atlantic",
    name: { en: "Casablanca", fr: "Casablanca", ar: "الدار البيضاء" },
    location: {
      en: "Atlantic coast, Casablanca-Settat",
      fr: "Côte atlantique, Casablanca-Settat",
      ar: "الساحل الأطلسي، جهة الدار البيضاء سطات",
    },
    tagline: {
      en: "Morocco's modern Atlantic metropolis",
      fr: "La métropole atlantique moderne du Maroc",
      ar: "حاضرة المغرب الأطلسية الحديثة",
    },
    description: {
      en: "Morocco's largest city mixes Art Deco boulevards, a lively seafront corniche and the Hassan II Mosque, whose minaret rises above the Atlantic waves.",
      fr: "Plus grande ville du Maroc, Casablanca mêle boulevards Art déco, corniche animée et la mosquée Hassan II, dont le minaret s'élève au-dessus des vagues de l'Atlantique.",
      ar: "أكبر مدن المغرب، تمزج الدار البيضاء بين شوارع بطراز آرت ديكو، وكورنيش نابض بالحياة، ومسجد الحسن الثاني الذي ترتفع صومعته فوق أمواج الأطلسي.",
    },
    highlights: {
      en: ["The Hassan II Mosque on the ocean", "Art Deco architecture downtown", "The Ain Diab corniche", "The Habous quarter"],
      fr: ["La mosquée Hassan II face à l'océan", "L'architecture Art déco du centre-ville", "La corniche d'Aïn Diab", "Le quartier des Habous"],
      ar: ["مسجد الحسن الثاني على المحيط", "عمارة آرت ديكو في وسط المدينة", "كورنيش عين الذئاب", "حي الأحباس"],
    },
    image: photo("/images/destinations/casablanca.jpg", {
      en: "The Hassan II Mosque in Casablanca reflected in water",
      fr: "La mosquée Hassan II à Casablanca se reflétant dans l'eau",
      ar: "انعكاس مسجد الحسن الثاني بالدار البيضاء على الماء",
    }),
  },
  {
    slug: "atlas-mountains",
    order: 7,
    featured: true,
    region: "atlas",
    name: { en: "Atlas Mountains", fr: "Montagnes de l'Atlas", ar: "جبال الأطلس" },
    location: {
      en: "High & Middle Atlas, central Morocco",
      fr: "Haut et Moyen Atlas, centre du Maroc",
      ar: "الأطلس الكبير والمتوسط، وسط المغرب",
    },
    tagline: {
      en: "Peaks, valleys and Amazigh villages",
      fr: "Sommets, vallées et villages amazighs",
      ar: "قمم ووديان وقرى أمازيغية",
    },
    description: {
      en: "The Atlas ranges run across Morocco from the Atlantic coast to the east. Here you'll find Jbel Toubkal (4,167 m), the highest summit in North Africa, the cedar forests of the Middle Atlas and Amazigh villages set in green valleys.",
      fr: "Les chaînes de l'Atlas traversent le Maroc de la côte atlantique jusqu'à l'est du pays. On y trouve le Jbel Toubkal (4 167 m), plus haut sommet d'Afrique du Nord, les forêts de cèdres du Moyen Atlas et des villages amazighs nichés dans des vallées verdoyantes.",
      ar: "تمتد سلاسل الأطلس عبر المغرب من الساحل الأطلسي إلى الشرق. هنا يقع جبل توبقال (4167 م)، أعلى قمة في شمال إفريقيا، وغابات الأرز في الأطلس المتوسط، وقرى أمازيغية بين الوديان الخضراء.",
    },
    highlights: {
      en: ["Jbel Toubkal, 4,167 m", "Cedar forests of the Middle Atlas", "Amazigh villages and valleys", "Winter snow and summer hiking"],
      fr: ["Le Jbel Toubkal, 4 167 m", "Les forêts de cèdres du Moyen Atlas", "Villages et vallées amazighs", "Neige l'hiver, randonnée l'été"],
      ar: ["جبل توبقال، 4167 م", "غابات الأرز في الأطلس المتوسط", "قرى ووديان أمازيغية", "ثلوج الشتاء ومسارات الصيف"],
    },
    image: photo("/images/destinations/atlas-mountains.jpg", {
      en: "Snow-covered peaks of the High Atlas near Toubkal",
      fr: "Sommets enneigés du Haut Atlas près du Toubkal",
      ar: "قمم الأطلس الكبير المكسوة بالثلوج قرب توبقال",
    }),
  },
  {
    slug: "agadir",
    order: 8,
    featured: true,
    region: "atlantic",
    name: { en: "Agadir", fr: "Agadir", ar: "أكادير" },
    location: {
      en: "Souss-Massa, southern Atlantic coast",
      fr: "Souss-Massa, côte atlantique sud",
      ar: "جهة سوس ماسة، الساحل الأطلسي الجنوبي",
    },
    tagline: {
      en: "Sunshine on the southern Atlantic",
      fr: "Le soleil de l'Atlantique sud",
      ar: "شمس الأطلسي الجنوبي",
    },
    description: {
      en: "With its long crescent beach, mild weather for much of the year and a seafront promenade, Agadir is Morocco's classic coastal escape — and a gateway to the Souss valley and the Anti-Atlas.",
      fr: "Avec sa longue plage en croissant, son climat doux une grande partie de l'année et sa promenade en bord de mer, Agadir est l'escapade balnéaire par excellence, et une porte vers la vallée du Souss et l'Anti-Atlas.",
      ar: "بشاطئها الطويل على شكل هلال، وطقسها المعتدل معظم أيام السنة، وكورنيشها البحري، تُعد أكادير الوجهة الساحلية المفضلة، وبوابة نحو سهل سوس والأطلس الصغير.",
    },
    highlights: {
      en: ["A long crescent-shaped beach", "The seafront promenade and marina", "The Agadir Oufella kasbah viewpoint", "Day trips into the Souss valley"],
      fr: ["Une longue plage en croissant", "La promenade et la marina", "Le belvédère de la kasbah d'Agadir Oufella", "Excursions dans la vallée du Souss"],
      ar: ["شاطئ طويل على شكل هلال", "الكورنيش والمارينا", "إطلالة قصبة أكادير أوفلا", "رحلات إلى سهل سوس"],
    },
    image: photo("/images/destinations/agadir.jpg", {
      en: "Agadir beach at sunset",
      fr: "La plage d'Agadir au coucher du soleil",
      ar: "شاطئ أكادير عند الغروب",
    }),
  },
  {
    slug: "imlchil",
    order: 9,
    featured: false,
    region: "atlas",
    name: { en: "Imlchil", fr: "Imlchil", ar: "إملشيل" },
    location: {
      en: "Eastern High Atlas, Drâa-Tafilalet",
      fr: "Haut Atlas oriental, Drâa-Tafilalet",
      ar: "الأطلس الكبير الشرقي، جهة درعة تافيلالت",
    },
    tagline: {
      en: "High plateaus and twin lakes",
      fr: "Hauts plateaux et lacs jumeaux",
      ar: "هضاب عالية وبحيرتان توأمان",
    },
    description: {
      en: "High in the eastern Atlas, Imlchil is known for the lakes Isli and Tislit, its wide plateaus and the famous betrothal moussem of the Aït Haddidou. In winter, surrounding peaks such as Bab n'Ouayad can be covered in snow.",
      fr: "Perché dans le Haut Atlas oriental, Imlchil est connu pour les lacs Isli et Tislit, ses vastes plateaux et le célèbre moussem des fiançailles des Aït Haddidou. En hiver, les sommets alentour comme Bab n'Ouayad peuvent se couvrir de neige.",
      ar: "في أعالي الأطلس الكبير الشرقي، تشتهر إملشيل ببحيرتي إسلي وتسليت، وهضابها الواسعة، وموسم الخطوبة الشهير لآيت حديدو. وفي الشتاء قد تكسو الثلوج القمم المجاورة مثل باب نواياد.",
    },
    highlights: {
      en: ["Lakes Isli and Tislit", "The Imlchil betrothal moussem", "Bab n'Ouayad peak, 2,804 m", "Aït Haddidou villages"],
      fr: ["Les lacs Isli et Tislit", "Le moussem des fiançailles d'Imlchil", "Le sommet Bab n'Ouayad, 2 804 m", "Les villages des Aït Haddidou"],
      ar: ["بحيرتا إسلي وتسليت", "موسم الخطوبة بإملشيل", "قمة باب نواياد، 2804 م", "قرى آيت حديدو"],
    },
    image: photo("/images/destinations/imlchil.jpg", {
      en: "Lake Isli near Imlchil in the High Atlas",
      fr: "Le lac Isli près d'Imlchil dans le Haut Atlas",
      ar: "بحيرة إسلي قرب إملشيل في الأطلس الكبير",
    }),
  },
  {
    slug: "al-hoceima",
    order: 10,
    featured: false,
    region: "north",
    name: { en: "Al Hoceima", fr: "Al Hoceima", ar: "الحسيمة" },
    location: {
      en: "Mediterranean coast, Rif",
      fr: "Côte méditerranéenne, Rif",
      ar: "ساحل البحر الأبيض المتوسط، الريف",
    },
    tagline: {
      en: "Turquoise coves of the Mediterranean",
      fr: "Les criques turquoise de la Méditerranée",
      ar: "خلجان المتوسط الفيروزية",
    },
    description: {
      en: "Where the Rif mountains meet the Mediterranean, Al Hoceima is a coastal town of clear turquoise water, small coves and cliffs, with Al Hoceima National Park stretching along the coast.",
      fr: "Là où le Rif rencontre la Méditerranée, Al Hoceima est une ville côtière aux eaux turquoise, aux petites criques et aux falaises, bordée par le parc national d'Al Hoceima.",
      ar: "حيث تلتقي جبال الريف بالبحر الأبيض المتوسط، الحسيمة مدينة ساحلية بمياه فيروزية صافية وخلجان صغيرة وجروف، يمتد على ساحلها المنتزه الوطني للحسيمة.",
    },
    highlights: {
      en: ["Quemado beach in town", "Coves and clear Mediterranean water", "Al Hoceima National Park", "Fresh fish by the harbour"],
      fr: ["La plage de Quemado", "Criques et eaux cristallines", "Le parc national d'Al Hoceima", "Poisson frais près du port"],
      ar: ["شاطئ كيمادو", "خلجان ومياه متوسطية صافية", "المنتزه الوطني للحسيمة", "السمك الطازج قرب الميناء"],
    },
    image: photo("/images/destinations/al-hoceima.jpg", {
      en: "Quemado bay in Al Hoceima on the Mediterranean",
      fr: "La baie de Quemado à Al Hoceima, sur la Méditerranée",
      ar: "خليج كيمادو بالحسيمة على البحر المتوسط",
    }),
  },
  {
    slug: "agafay",
    order: 11,
    featured: false,
    region: "desert",
    name: { en: "Agafay Desert", fr: "Désert d'Agafay", ar: "صحراء أكفاي" },
    location: {
      en: "Near Marrakech, foothills of the High Atlas",
      fr: "Près de Marrakech, contreforts du Haut Atlas",
      ar: "قرب مراكش، سفوح الأطلس الكبير",
    },
    tagline: {
      en: "A stone desert close to Marrakech",
      fr: "Un désert de pierres aux portes de Marrakech",
      ar: "صحراء حجرية على مقربة من مراكش",
    },
    description: {
      en: "Just outside Marrakech, the Agafay is a rocky desert of rolling hills and ochre plateaus, with the High Atlas on the horizon — the atmosphere of the desert without the long drive to the Sahara.",
      fr: "Aux portes de Marrakech, l'Agafay est un désert de pierres aux collines ondulées et aux plateaux ocre, avec le Haut Atlas à l'horizon : l'ambiance du désert sans le long trajet vers le Sahara.",
      ar: "على مقربة من مراكش، أكفاي صحراء صخرية من التلال المتموجة والهضاب المغرة، يلوح الأطلس الكبير في أفقها؛ أجواء الصحراء دون رحلة طويلة إلى الصحراء الكبرى.",
    },
    highlights: {
      en: ["Sunset over the ochre hills", "Desert camps and dinners under the stars", "Camel and quad rides", "Views of the High Atlas"],
      fr: ["Coucher de soleil sur les collines ocre", "Camps et dîners sous les étoiles", "Balades à dromadaire et en quad", "Vue sur le Haut Atlas"],
      ar: ["الغروب فوق التلال المغرة", "مخيمات وعشاء تحت النجوم", "جولات على الجمال والدراجات الرباعية", "إطلالة على الأطلس الكبير"],
    },
    image: photo("/images/destinations/agafay.jpg", {
      en: "Rolling stone hills of the Agafay desert",
      fr: "Les collines pierreuses du désert d'Agafay",
      ar: "تلال صحراء أكفاي الحجرية",
    }),
  },
];
