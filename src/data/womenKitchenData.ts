import { STILL_URLS } from '../lib/stacksEngine';

export type RecipeCategory = 'all' | 'pancake' | 'pastry' | 'breakfast' | 'drink';

export type LessonAnimScene =
  | 'batter'
  | 'skillet'
  | 'bubbles'
  | 'flip'
  | 'syrup'
  | 'oven'
  | 'slice';

export interface ScaledIngredient {
  baseAmount: number;
  unit: string;
  name: string;
}

export interface RecipeLessonStep {
  id: string;
  num: string;
  title: string;
  heat: string;
  durationSec: number;
  instruction: string;
  tip: string;
  scene: LessonAnimScene;
}

export interface KitchenRecipe {
  id: string;
  category: Exclude<RecipeCategory, 'all'>;
  categoryLabel: string;
  name: string;
  subtitle: string;
  prepTime: string;
  calories: string;
  price: number; // UZS
  thumbUrl: string;
  accentColor: string;
  defaultPortions: number;
  ingredients: ScaledIngredient[];
  lessonSteps: RecipeLessonStep[];
}

export const WOMEN_KITCHEN_RECIPES: KitchenRecipe[] = [
  {
    id: 'buttermilk-pancakes',
    category: 'pancake',
    categoryLabel: 'Pankeyklar',
    name: 'Nargizona Qatiqli Pankeyk',
    subtitle: 'Cho‘yan tovada pishirilgan baland va mayin 3 qavatli klassik pankeyk.',
    prepTime: '18 daq',
    calories: '490 kkal',
    price: 68000,
    thumbUrl: STILL_URLS.honey,
    accentColor: '#F2C13F',
    defaultPortions: 2,
    ingredients: [
      { baseAmount: 180, unit: 'g', name: 'Elangan bug‘doy uni' },
      { baseAmount: 240, unit: 'ml', name: 'Iliq qatiq (kefir)' },
      { baseAmount: 1, unit: 'dona', name: 'Tuxum' },
      { baseAmount: 30, unit: 'g', name: 'Eritilgan sariyog‘' },
      { baseAmount: 25, unit: 'g', name: 'Shakar' },
      { baseAmount: 1, unit: 'ch.q.', name: 'Qabartma (razrixlitel)' },
    ],
    lessonSteps: [
      {
        id: 'batter',
        num: '01',
        title: 'QATIQLI MAYIN XAMIR',
        heat: 'Xona harorati · 3 daq',
        durationSec: 6,
        instruction:
          'Elangan un, shakar va qabartmani aralashtiring. Ustidan qatiq, tuxum va iliq sariyog‘ni quyib, venchik bilan yengil aylantiring.',
        tip: 'Xamirni haddan ortiq aralashtirmang — mayda qumoqchalar qolsa pankeyk yanada baland va g‘ovak pishadi.',
        scene: 'batter',
      },
      {
        id: 'skillet',
        num: '02',
        title: 'CHO‘YAN TOVANI QIZDIRISH',
        heat: '165 °C · O‘rtacha past olov',
        durationSec: 5,
        instruction:
          'Cho‘yan tovani bir tekis qizdirib, sariyog‘ surting va ortiqchasini salfetka bilan yengil artib oling.',
        tip: 'Olov baland bo‘lsa sirti tez qizarib, ichi xom qoladi — sabr bilan bir tekis issiqlikda pishiring.',
        scene: 'skillet',
      },
      {
        id: 'bubbles',
        num: '03',
        title: 'XAMIR QUYISH VA PUFAKCHALAR',
        heat: '165 °C · 2 daqiqa',
        durationSec: 6,
        instruction:
          'Cho‘mich bilan markazga xamir quying. Yuzasida pufakchalar yorilib, cheti quriguncha tegmang.',
        tip: 'Oltin hoshiya va ochiq pufakchalar ag‘darish vaqti kelganini bildiradi.',
        scene: 'bubbles',
      },
      {
        id: 'flip',
        num: '04',
        title: 'AG‘DARISH VA KO‘TARILISH',
        heat: '165 °C · 90 soniya',
        durationSec: 6,
        instruction:
          'Kurakcha bilan ostidan kirib, bir harakatda 180° ag‘daring. Ikkinchi tomoni ko‘tarilib oltin tusga kirguncha pishiring.',
        tip: 'Pankeyk ustini kurakcha bilan bosmang — ichidagi havo saqlanib qolsin.',
        scene: 'flip',
      },
      {
        id: 'syrup',
        num: '05',
        title: 'SIYROP QUYISH VA DASTURXON',
        heat: 'Issiq tortish',
        durationSec: 7,
        instruction:
          'Uchta issiq pankeyk ustiga sariyog‘ bo‘lagi qo‘yib, asal, vanil, qulupnay yoki shokolad siyropini quying.',
        tip: 'Pastdagi siyrop ranglaridan birini tanlab ko‘ring — jonli oqimini kuzatasiz.',
        scene: 'syrup',
      },
    ],
  },
  {
    id: 'berry-syrniki',
    category: 'pancake',
    categoryLabel: 'Pankeyklar',
    name: 'Qulupnayli Tvorog Serniklari',
    subtitle: 'Ertalabki choy uchun mayin tvorogli kulchalar va yangi qulupnay qiyomi.',
    prepTime: '20 daq',
    calories: '410 kkal',
    price: 56000,
    thumbUrl: STILL_URLS.straw,
    accentColor: '#F4ACBB',
    defaultPortions: 2,
    ingredients: [
      { baseAmount: 300, unit: 'g', name: 'Quruq yog‘li tvorog (9%)' },
      { baseAmount: 45, unit: 'g', name: 'Guruch yoki bug‘doy uni' },
      { baseAmount: 1, unit: 'dona', name: 'Tuxum sarig‘i' },
      { baseAmount: 25, unit: 'g', name: 'Shakar va vanil' },
      { baseAmount: 80, unit: 'g', name: 'Qulupnay pyuresi' },
    ],
    lessonSteps: [
      {
        id: 'syr-mix',
        num: '01',
        title: 'TVOROGNI MAYINLASH',
        heat: 'Xona harorati · 4 daq',
        durationSec: 6,
        instruction:
          'Tvorogni elakdan o‘tkazing yoki sanchqi bilan ezib, tuxum sarig‘i, vanil va un qo‘shing.',
        tip: 'Faqat tuxum sarig‘idan foydalansangiz, serniklar yoyilib ketmaydi va shakli chiroyli chiqadi.',
        scene: 'batter',
      },
      {
        id: 'syr-pan',
        num: '02',
        title: 'SARIYOG‘LI TOVADA QOVURISH',
        heat: '155 °C · Past olov',
        durationSec: 6,
        instruction:
          'Dumaloq shakl berib, unga belab, qizigan sariyog‘li tovada ikkala tomonini oltin rangga keltiring.',
        tip: 'Qopqoqni 2 daqiqa yopib qo‘ysangiz, ichi juda yumshoq va shirali pishadi.',
        scene: 'flip',
      },
      {
        id: 'syr-sauce',
        num: '03',
        title: 'QULUPNAY QIYOMI BILAN TORTISH',
        heat: 'Iliq tortish',
        durationSec: 6,
        instruction:
          'Likopchaga terib, ustidan yangi qulupnay sousi va smetana quying.',
        tip: 'Qulupnay pyuresiga 2 tomchi limon sharbati qo‘shsangiz, rangi yanada yorqin bo‘ladi.',
        scene: 'syrup',
      },
    ],
  },
  {
    id: 'cocoa-brownie-pie',
    category: 'pastry',
    categoryLabel: 'Shirinliklar',
    name: 'Shokoladli Mayin Brauni',
    subtitle: 'Usti yaltiroq yupqa qobiqli, ichi erigan qora shokoladli ayollar shirinligi.',
    prepTime: '35 daq',
    calories: '540 kkal',
    price: 74000,
    thumbUrl: STILL_URLS.cocoa,
    accentColor: '#8D5433',
    defaultPortions: 4,
    ingredients: [
      { baseAmount: 150, unit: 'g', name: 'Qora shokolad (70%)' },
      { baseAmount: 110, unit: 'g', name: 'Sariyog‘' },
      { baseAmount: 2, unit: 'dona', name: 'Tuxum' },
      { baseAmount: 120, unit: 'g', name: 'Shakar' },
      { baseAmount: 65, unit: 'g', name: 'Un va 20 g kakao' },
    ],
    lessonSteps: [
      {
        id: 'br-melt',
        num: '01',
        title: 'SHOKOLAD VA TUXUM KO‘PIRTIRISH',
        heat: 'Suv hammomi · 5 daq',
        durationSec: 6,
        instruction:
          'Shokolad va sariyog‘ni eritib sovuting. Tuxum va shakarni ko‘pik hosil bo‘lguncha ko‘pirtirib qo‘shing.',
        tip: 'Tuxum va shakar yaxshi ko‘pirtirilsa, braunining ustida mashhur yaltiroq qobiq paydo bo‘ladi.',
        scene: 'batter',
      },
      {
        id: 'br-oven',
        num: '02',
        title: '175 °C PECHDA PISHIRISH',
        heat: '175 °C · 22 daqiqa',
        durationSec: 7,
        instruction:
          'Qolipga pergament solib, xamirni quying va 22 daqiqa pishiring — markazi biroz nam qolsin.',
        tip: 'Ortiqcha pishirmang! Cho‘p tiqqanda biroz nam shokolad uvog‘i ilashsa — ayni muddao.',
        scene: 'oven',
      },
      {
        id: 'br-slice',
        num: '03',
        title: 'SOVUTIB KUBIK KESISH',
        heat: 'Xona harorati',
        durationSec: 5,
        instruction:
          'To‘liq sovigach issiq pichoq bilan teng kvadratlarga bo‘lib, ustidan shokolad sousi quying.',
        tip: 'Har kesishdan oldin pichoqni issiq suvga botirib artsangiz, qirralari tekis chiqadi.',
        scene: 'slice',
      },
    ],
  },
  {
    id: 'vanilla-crepe-cake',
    category: 'pastry',
    categoryLabel: 'Shirinliklar',
    name: 'Vanil Kremli Blinchik Tort',
    subtitle: 'Yupqa sutli quymoqlardan yig‘ilgan yengil mascarpone va vanilli tort.',
    prepTime: '40 daq',
    calories: '460 kkal',
    price: 82000,
    thumbUrl: STILL_URLS.vanilla,
    accentColor: '#E9D9C6',
    defaultPortions: 4,
    ingredients: [
      { baseAmount: 350, unit: 'ml', name: 'Iliq sut' },
      { baseAmount: 140, unit: 'g', name: 'Un' },
      { baseAmount: 2, unit: 'dona', name: 'Tuxum' },
      { baseAmount: 250, unit: 'g', name: 'Qaymoq va mascarpone kremi' },
      { baseAmount: 1, unit: 'ch.q.', name: 'Vanil ekstrakti' },
    ],
    lessonSteps: [
      {
        id: 'cr-mix',
        num: '01',
        title: 'SUYUQ BLINCHIK XAMIRI',
        heat: 'Tindiriladi · 10 daq',
        durationSec: 6,
        instruction:
          'Tuxum, sut va unni qumoqsiz silliq holga kelguncha aralashtirib, 10 daqiqa tindiring.',
        tip: 'Xamir tinganda un kleykovinasi ochilib, quymoqlar pishayotganda yirtilmaydi.',
        scene: 'batter',
      },
      {
        id: 'cr-bake',
        num: '02',
        title: 'YUPQA QUVMOQLAR PISHIRISH',
        heat: '170 °C · 40 soniyadan',
        durationSec: 6,
        instruction:
          'Qizigan tovada juda yupqa qilib quymoqlarni har ikki tomonidan oltin rangga keltiring.',
        tip: 'Birinchi quymoqdan keyin tovani qayta yog‘lash shart emas — xamirdagi sariyog‘ yetadi.',
        scene: 'flip',
      },
      {
        id: 'cr-cream',
        num: '03',
        title: 'VANIL KREM SURTISH VA KESISH',
        heat: 'Sovutiladi · 1 soat',
        durationSec: 6,
        instruction:
          'Sovigan quymoqlar orasiga vanilli qaymoq kremi surtib qavatlang va bo‘laklarga kesing.',
        tip: 'Kremni muzdek idishda ko‘pirtirsangiz, tez va zich ko‘tariladi.',
        scene: 'slice',
      },
    ],
  },
  {
    id: 'avocado-poached-toast',
    category: 'breakfast',
    categoryLabel: 'Nonushta & Salat',
    name: 'Avokado & Tvorogli Tost',
    subtitle: 'Qarsildoq non, laymli avokado, pashot tuxum va kunjutli yengil nonushta.',
    prepTime: '12 daq',
    calories: '360 kkal',
    price: 48000,
    thumbUrl: STILL_URLS.three,
    accentColor: '#8A7A5C',
    defaultPortions: 1,
    ingredients: [
      { baseAmount: 2, unit: 'bo‘lak', name: 'Xamirturushli tartin noni' },
      { baseAmount: 1, unit: 'dona', name: 'Pishgan yumshoq avokado' },
      { baseAmount: 60, unit: 'g', name: 'Krem-tvorog' },
      { baseAmount: 2, unit: 'dona', name: 'Tuxum' },
      { baseAmount: 1, unit: 'osh q.', name: 'Limon sharbati va zaytun moyi' },
    ],
    lessonSteps: [
      {
        id: 'av-toast',
        num: '01',
        title: 'NONNI TOVADA QARSILDOQ QILISH',
        heat: '160 °C · 2 daq',
        durationSec: 5,
        instruction:
          'Non bo‘laklarini quruq yoki zaytun moyi surtilgan tovada ikki tomonidan qizartiring.',
        tip: 'Qovurilgan non ustiga yarim bo‘lak sarimsoq surtsangiz, hidi betakror chiqadi.',
        scene: 'skillet',
      },
      {
        id: 'av-layer',
        num: '02',
        title: 'AVOKADO VA PASHOT TUXUM',
        heat: 'Issiq tortish',
        durationSec: 6,
        instruction:
          'Non ustiga krem-tvorog, limonli avokado pyuresi va tuxumni joylab, zaytun moyi tomizing.',
        tip: 'Avokado qoraymasligi uchun darhol limon sharbati va dengiz tuzi qo‘shing.',
        scene: 'slice',
      },
    ],
  },
  {
    id: 'pomegranate-tea',
    category: 'drink',
    categoryLabel: 'Choy & Ichimlik',
    name: 'Anor, Rayhon va Asalli Choy',
    subtitle: 'Ayollar davrasi uchun antioksidantlarga boy iliq yoki muzdek mualliflik choyi.',
    prepTime: '7 daq',
    calories: '115 kkal',
    price: 28000,
    thumbUrl: STILL_URLS.hero,
    accentColor: '#B8501A',
    defaultPortions: 2,
    ingredients: [
      { baseAmount: 400, unit: 'ml', name: 'Qaynoq suv yoki gazli suv' },
      { baseAmount: 80, unit: 'ml', name: 'Yangi anor sharbati' },
      { baseAmount: 20, unit: 'g', name: 'Tabiiy tog‘ asali' },
      { baseAmount: 4, unit: 'barg', name: 'Qora rayhon va yalpiz' },
      { baseAmount: 3, unit: 'bo‘lak', name: 'Limon yoki apelsin' },
    ],
    lessonSteps: [
      {
        id: 'tea-prep',
        num: '01',
        title: 'MEVA VA KO‘KATLARNI OCHISH',
        heat: 'Xona harorati',
        durationSec: 5,
        instruction:
          'Rayhon barglarini kaft orasida yengil urib choynakka soling, apelsin va limonni ezib qo‘shing.',
        tip: 'Asalni qaynoq suv biroz (70 °C gacha) soviganda qo‘shsangiz, barcha foydali moddalari saqlanadi.',
        scene: 'batter',
      },
      {
        id: 'tea-pour',
        num: '02',
        title: 'ANOR SHARBATI VA ASAL QUYISH',
        heat: '70 °C · 4 daq damlash',
        durationSec: 6,
        instruction:
          'Anor sharbati va iliq choyni aralashtirib, tiniq finjonlarga quying.',
        tip: 'Yozda muz va gazli suv bilan salqin limonad ko‘rinishida ham tortish mumkin.',
        scene: 'syrup',
      },
    ],
  },
];

export interface MeasureItem {
  id: string;
  ingredient: string;
  tbspGrams: number; // 1 osh qoshiq
  tspGrams: number; // 1 choy qoshiq
  cupGrams: number; // 1 stakan (250 ml)
  unitLabel: string;
}

export const KITCHEN_CONVERTER_ITEMS: MeasureItem[] = [
  { id: 'flour', ingredient: 'Bug‘doy uni', tbspGrams: 15, tspGrams: 5, cupGrams: 160, unitLabel: 'g' },
  { id: 'sugar', ingredient: 'Shakar', tbspGrams: 18, tspGrams: 6, cupGrams: 200, unitLabel: 'g' },
  { id: 'butter', ingredient: 'Sariyog‘ (eritilgan)', tbspGrams: 14, tspGrams: 5, cupGrams: 225, unitLabel: 'g' },
  { id: 'honey', ingredient: 'Asal / Siyrop', tbspGrams: 21, tspGrams: 7, cupGrams: 325, unitLabel: 'g' },
  { id: 'milk', ingredient: 'Qatiq / Sut', tbspGrams: 15, tspGrams: 5, cupGrams: 250, unitLabel: 'ml' },
  { id: 'cocoa', ingredient: 'Kakao kukuni', tbspGrams: 10, tspGrams: 3.5, cupGrams: 110, unitLabel: 'g' },
];

export const WOMEN_KITCHEN_SECRETS = [
  {
    num: '01',
    title: 'XAMIR QUMOQLARI SIRI',
    text: 'Pankeyk va blinchik xamirida un bilan qatiqni birlashtirganda venchikni atigi 10–12 marta aylantiring. Ortiqcha aralashtirish kleykovinani qotirib, kulchani rezina qilib qo‘yadi.',
  },
  {
    num: '02',
    title: 'TOVA HARORATINI TEKSHIRISH',
    text: 'Termometrsiz ham tovani sinash oson: bir tomchi suv seping. Agar tomchi darhol bug‘lanmay, marvarid kabi sirpanib yursa — tova pankeyk uchun ayni 165 °C ga yetgan.',
  },
  {
    num: '03',
    title: 'TABIIY SIROPLAR BALANSI',
    text: 'Asal yoki qulupnay qiyomiga bir chimdim dengiz tuzi va 3 tomchi limon sharbati qo‘shing — shirinlik haddan oshmaydi va meva ta’mi ikki barobar ochiladi.',
  },
  {
    num: '04',
    title: 'TINDISH VAQTI MUHIM',
    text: 'Tuxum, sut va un qo‘shilgan har qanday xamirni pishirishdan oldin kamida 10 daqiqa tindiring. Un suyuqlikni shimib, pishganda ipakdek mayin chiqadi.',
  },
];

export const WEEK_DAYS = [
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
  'Yakshanba',
] as const;
