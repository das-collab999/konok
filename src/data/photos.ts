// Фотографии с Викисклада (Wikimedia Commons).
//
// Этот файл создаётся скриптом после скачивания снимков: он знает размер
// каждого кадра, автора и лицензию. Если фотографии нет, сайт показывает
// рисунок — поэтому карточки не ломаются.

export type PhotoMeta = {
  /** ширина самого большого варианта */
  w: number;
  h: number;
  /** какие ширины лежат в public/photos */
  widths: number[];
  author: string;
  license: string;
  /** откуда снимок: Wikimedia Commons или Openverse */
  source: string;
  page: string;
};

export const PHOTOS: Record<string, PhotoMeta> = {
  // Кок-бору, Нооруз и история: фото прислала команда (декабрь 2026)
  "kn-custom-kokboru-1": { w: 1600, h: 1067, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-custom-nooruz-1": { w: 1600, h: 1067, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-petro-1": { w: 1050, h: 788, widths: [640,  1050], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-silk-1": { w: 1600, h: 1067, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-burana-1": { w: 1200, h: 1600, widths: [640,  1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-nomad-1": { w: 1200, h: 672, widths: [640,  1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-russia-1": { w: 1600, h: 1067, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-soviet-1": { w: 1200, h: 900, widths: [640,  1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-hist-today-1": { w: 1600, h: 900, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  // Впечатления: фото прислала команда (номера машин размыты, лицо ребёнка не показано)
  "kn-exp-transfer-1": { w: 1200, h: 800, widths: [640, 1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-exp-felt-1": { w: 1200, h: 1243, widths: [640, 1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-exp-horse-1": { w: 1200, h: 800, widths: [640, 1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-exp-cooking-1": { w: 1200, h: 2139, widths: [640, 1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-exp-sunset-1": { w: 640, h: 427, widths: [640], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  // Обычаи: фото прислала команда (декабрь 2026), улучшены Real-ESRGAN
  "kn-custom-shyrdak-1": { w: 1600, h: 1600, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-custom-ak-kalpak-1": { w: 1600, h: 1419, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-custom-manas-1": { w: 1600, h: 1985, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-custom-tushoo-1": { w: 1600, h: 1065, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  // Еда: фото прислала команда (декабрь 2026), улучшены Real-ESRGAN
  "kn-food-shorpo-1": { w: 1600, h: 1264, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-maksym-1": { w: 1600, h: 1066, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-manty-1": { w: 1600, h: 1051, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-kuurdak-1": { w: 1600, h: 1200, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-boorsok-1": { w: 944, h: 1256, widths: [640,  944], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-kaimak-1": { w: 1600, h: 1066, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-kurut-1": { w: 736, h: 1308, widths: [640,  736], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-talkan-1": { w: 1600, h: 1062, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-beshbarmak-1": { w: 1600, h: 1147, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-lagman-1": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-plov-1": { w: 1600, h: 899, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-kumys-1": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-food-tea-1": { w: 1600, h: 1067, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  // Фото, присланные командой (декабрь 2026); улучшены нейросетью Real-ESRGAN
  "kn-arslanbob-place-1": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-2": { w: 1548, h: 1896, widths: [640, 1200, 1548], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-3": { w: 1600, h: 1045, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-4": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-5": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-1": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-2": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-3": { w: 1600, h: 941, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-1": { w: 1600, h: 1192, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-2": { w: 1600, h: 2000, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-3": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-4": { w: 1340, h: 2388, widths: [640, 1200, 1340], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-1": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-2": { w: 1600, h: 1061, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-3": { w: 1548, h: 2064, widths: [640, 1200, 1548], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-4": { w: 1600, h: 937, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-1": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-2": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-3": { w: 1600, h: 922, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-4": { w: 1600, h: 1976, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-1": { w: 1600, h: 2008, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-2": { w: 1124, h: 716, widths: [640, 1124], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-3": { w: 1600, h: 922, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-4": { w: 1600, h: 1418, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-1": { w: 1600, h: 1047, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-2": { w: 1600, h: 1196, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-3": { w: 1600, h: 2131, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-4": { w: 1600, h: 2133, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-5": { w: 1600, h: 2847, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-dastorkon-1": { w: 1600, h: 1730, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-dastorkon-2": { w: 1036, h: 776, widths: [640, 1036], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-1": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-2": { w: 1600, h: 1061, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-3": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-4": { w: 1120, h: 1120, widths: [640, 1120], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-5": { w: 1600, h: 931, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-6": { w: 1600, h: 1061, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-7": { w: 1600, h: 792, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-1": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-2": { w: 1600, h: 854, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-3": { w: 1600, h: 1420, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-4": { w: 1600, h: 898, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-1": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-2": { w: 1600, h: 1600, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-3": { w: 1600, h: 1216, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-4": { w: 1600, h: 1102, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-1": { w: 1600, h: 1038, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-2": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-3": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-4": { w: 1600, h: 898, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-5": { w: 1600, h: 992, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-1": { w: 1600, h: 1042, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-2": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-3": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-4": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-1": { w: 1600, h: 767, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-2": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-3": { w: 1312, h: 1280, widths: [640, 1200, 1312], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-4": { w: 1548, h: 2064, widths: [640, 1200, 1548], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-1": { w: 1600, h: 922, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-2": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-3": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-4": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-1": { w: 1600, h: 1600, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-2": { w: 1600, h: 1031, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-3": { w: 1600, h: 1068, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-4": { w: 1512, h: 2116, widths: [640, 1200, 1512], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-5": { w: 900, h: 900, widths: [640, 900], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-6": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-7": { w: 1600, h: 1200, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-1": { w: 1600, h: 1714, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-2": { w: 1596, h: 2004, widths: [640, 1200, 1596], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-3": { w: 1600, h: 1600, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-1": { w: 1600, h: 1069, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-2": { w: 1600, h: 1951, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-3": { w: 1340, h: 2388, widths: [640, 1200, 1340], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-4": { w: 1600, h: 1404, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-kel-suu-2": { w: 1600, h: 1067, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-kel-suu-3": { w: 1600, h: 1793, widths: [640,  1200,  1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-kel-suu-4": { w: 1200, h: 2139, widths: [640,  1200], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-kel-suu-1": { w: 1600, h: 898, widths: [640, 1200, 1600], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "alaarcha-w": { w: 600, h: 400, widths: [320, 600], author: "Gael Varoquaux", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/66885349@N03/15248931769" },
  "arslanbob": { w: 1200, h: 900, widths: [640, 1200], author: "Phopsiri Pianphatikul", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/KCp4W1qvztc" },
  "arslanbob-w": { w: 600, h: 400, widths: [320, 600], author: "surrealpenguin", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/85254122@N00/4427088233" },
  "beshbarmak-w": { w: 600, h: 400, widths: [320, 600], author: "upyernoz", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/48600082269@N01/5605950413" },
  "bishkek-w": { w: 600, h: 400, widths: [320, 600], author: "Francisco Anzola", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/10345599@N03/48892076451" },
  "burana-w": { w: 600, h: 400, widths: [320, 600], author: "Ninara", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/37583176@N00/30791687288" },
  "chonkemin": { w: 1200, h: 900, widths: [640, 1200], author: "Vladimir Ivanov", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/xT2N4z9VcsQ" },
  "felt-rugs-w": { w: 600, h: 400, widths: [320, 600], author: "kalpaktravel", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/147403441@N04/48215539647" },
  "hero": { w: 1200, h: 1500, widths: [640, 1200], author: "Nizar F", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/O9idohz-1JE" },
  "issykkul-south": { w: 1200, h: 900, widths: [640, 1200], author: "Sammy Wong", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/6gxH7PM7-QM" },
  "issykkul-w": { w: 1200, h: 800, widths: [640, 1200], author: "Mike Dudin", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/2QOzZDO_1oo" },
  "jailoo-w": { w: 1200, h: 800, widths: [640, 1200], author: "Amir Asake", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/1y6xSXuiVHU" },
  "jetyoguz-horses-w": { w: 600, h: 400, widths: [320, 600], author: "MrHicks46", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/14868775@N07/9281673341" },
  "jetyoguz-w": { w: 600, h: 400, widths: [320, 600], author: "Alex Nesher", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/61460802@N03/6082398395" },
  "jetyoguz-yurt": { w: 1200, h: 900, widths: [640, 1200], author: "Isakov Eldiiar", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/rcKwFrhhkiU" },
  "karakol": { w: 600, h: 450, widths: [320, 600], author: "Dan Lundberg", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/9508280@N07/16070753670" },
  "karakol-cathedral-w": { w: 600, h: 400, widths: [320, 600], author: "Dan Lundberg", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/9508280@N07/15638220853" },
  "kumys-w": { w: 600, h: 400, widths: [320, 600], author: "Ninara", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/37583176@N00/43861331234" },
  "lagman-w": { w: 600, h: 400, widths: [320, 600], author: "amanderson2", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/49399018@N00/44310736140" },
  "manty-w": { w: 600, h: 400, widths: [320, 600], author: "amanderson2", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/49399018@N00/11364910594" },
  "museum-w": { w: 600, h: 400, widths: [320, 600], author: "alexjbutler", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/126089590@N02/14954786367" },
  "plov-w": { w: 600, h: 400, widths: [320, 600], author: "Collab Media", license: "Unsplash License", source: "Unsplash", page: "https://unsplash.com/photos/zmm--Wl0mrU" },
  "tea-w": { w: 600, h: 400, widths: [320, 600], author: "Lisa Hobbs", license: "Unsplash License", source: "Unsplash", page: "https://unsplash.com/photos/mRaNok_Ld6s" },
  "petroglyph-w": { w: 600, h: 400, widths: [320, 600], author: "Mr. Theklan", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/99843959@N00/19746549634" },
  "shyrdak-w": { w: 600, h: 400, widths: [320, 600], author: "surrealpenguin", license: "CC BY-SA 2.0", source: "Openverse", page: "https://www.flickr.com/photos/85254122@N00/4427854878" },
  "sonkul": { w: 1200, h: 900, widths: [640, 1200], author: "sayan Nath", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/9cour2VEtdk" },
  "sonkul-night-w": { w: 1200, h: 800, widths: [640, 1200], author: "Benjamin Goetzinger", license: "CC BY-SA 4.0", source: "Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File%3AMilky_way%2C_Lake_Son_Kol%2C_Kyrgyzstan.jpg" },
  "sonkul-w": { w: 1200, h: 800, widths: [640, 1200], author: "Thomas Evans", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/8L34p-UbFoc" },
  "sulaiman-w": { w: 600, h: 400, widths: [320, 600], author: "xiquinhosilva", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/7138083@N04/54509639686" },
  "sunset-w": { w: 1200, h: 800, widths: [640, 1200], author: "Rinat T", license: "Unsplash License", source: "Openverse", page: "https://unsplash.com/photos/L8LxYIqoXRA" },
  "tashrabat": { w: 600, h: 450, widths: [320, 600], author: "Gusjer", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/20244534@N00/4356418217" },
  "tashrabat-family-w": { w: 640, h: 427, widths: [640], author: "George6996", license: "CC BY-SA 4.0", source: "Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File%3AKyrgyz_rural_family_at_Tash_Rabat_Caravanserai%2C_TianShan_Mountains.jpg" },
  "tashrabat-w": { w: 600, h: 400, widths: [320, 600], author: "Gusjer", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/20244534@N00/4357166300" },
  "yurt-inside-w": { w: 600, h: 400, widths: [320, 600], author: "mmmavocado", license: "CC BY 2.0", source: "Openverse", page: "https://www.flickr.com/photos/10239508@N07/4224445892" },
};

/** Какой снимок показывать для места (ключ — slug места). */
export const PLACE_PHOTO: Record<string, string> = {
  "sonkul-aseke": "kn-sonkul-aseke-1",
  "tash-rabat": "kn-tash-rabat-place-1",
  "jety-oguz": "kn-jety-oguz-place-1",
  "tamga": "kn-tamga-1",
  "karakol-archa": "kn-karakol-archa-1",
  "chon-kemin": "kn-chon-kemin-1",
  "arslanbob": "kn-arslanbob-place-1",
};

/** Снимок для блюда или напитка (ключ — русское название). */
export const MEAL_PHOTO: Record<string, string> = {
  "Бешбармак": "kn-food-beshbarmak-1",
  "Лагман": "kn-food-lagman-1",
  "Манты": "kn-food-manty-1",
  "Куурдак": "kn-food-kuurdak-1",
  "Боорсок": "kn-food-boorsok-1",
  "Каймак с мёдом": "kn-food-kaimak-1",
  "Курут": "kn-food-kurut-1",
  "Талкан": "kn-food-talkan-1",
  "Шорпо": "kn-food-shorpo-1",
  "Максым и чалап": "kn-food-maksym-1",
  "Кумыс": "kn-food-kumys-1",
  "Плов": "kn-food-plov-1",
  "Чай с горными травами": "kn-food-tea-1",
};

/** Снимок для рассказа (ключ — slug рассказа). */
export const STORY_PHOTO: Record<string, string> = {
  "kel-suu": "kn-kel-suu-1",
  "opera": "kn-opera-1",
  beshbarmak: "kn-food-beshbarmak-1",
  lagman: "kn-food-lagman-1",
  manty: "kn-food-manty-1",
  boorsok: "kn-food-boorsok-1",
  kumys: "kn-food-kumys-1",
  plov: "kn-food-plov-1",
  burana: "kn-burana-1",
  "tash-rabat": "kn-tash-rabat-story-1",
  "son-kul": "kn-son-kul-1",
  "issyk-kul": "kn-issyk-kul-1",
  "jety-oguz": "kn-jety-oguz-story-1",
  arslanbob: "kn-arslanbob-story-1",
  "ala-archa": "kn-ala-archa-1",
  sulaiman: "kn-sulaiman-1",
  // Быт и традиции: пока временные снимки, позже — свои фото (список в README).
  "boz-uy": "kn-boz-uy-1",
  "konok-dastorkon": "kn-dastorkon-1",
  manas: "kn-custom-manas-1",
  "kok-boru": "kn-custom-kokboru-1",
  shyrdak: "kn-custom-shyrdak-1",
  "ak-kalpak": "kn-custom-ak-kalpak-1",
  "tushoo-kesuu": "kn-custom-tushoo-1",
  nooruz: "kn-custom-nooruz-1",
};

/** Снимок для обычая со страницы истории. */
export const CUSTOM_PHOTO: Record<string, string> = {
  yurt: "kn-boz-uy-1",
  felt: "kn-custom-shyrdak-1",
  table: "kn-dastorkon-1",
  kokboru: "kn-custom-kokboru-1",
};

/** Снимок для эпохи на ленте времени. */
export const ERA_PHOTO: Record<string, string> = {
  petro: "kn-hist-petro-1",
  silk: "kn-hist-silk-1",
  karakhanid: "kn-hist-burana-1",
  manas: "kn-custom-manas-1",
  nomad: "kn-hist-nomad-1",
  russia: "kn-hist-russia-1",
  soviet: "kn-hist-soviet-1",
  today: "kn-hist-today-1",
};

/** Снимок для впечатления (порядок как в t.home.experiences). */
/** Фото к способам добраться (путеводитель → «Дорога»). */
export const TRANSPORT_PHOTO: Record<string, string> = {
  "Трансфер от Конок": "kn-exp-transfer-1",
  "Верхом": "kn-exp-horse-1",
};
export const EXPERIENCE_PHOTO: string[] = ["kn-exp-felt-1", "kn-exp-cooking-1", "kn-exp-horse-1", "kn-custom-kokboru-1"];

/** Галереи: все снимки места или рассказа (ключ места — slug, рассказа — "story:slug"). */
export const GALLERY: Record<string, string[]> = {
  "story:kel-suu": ["kn-kel-suu-1", "kn-kel-suu-2", "kn-kel-suu-3", "kn-kel-suu-4"],
  "sonkul-aseke": ["kn-sonkul-aseke-1", "kn-sonkul-aseke-2", "kn-sonkul-aseke-3", "kn-sonkul-aseke-4"],
  "tash-rabat": ["kn-tash-rabat-place-1", "kn-tash-rabat-place-2", "kn-tash-rabat-place-3", "kn-tash-rabat-place-4"],
  "jety-oguz": ["kn-jety-oguz-place-1", "kn-jety-oguz-place-2", "kn-jety-oguz-place-3", "kn-jety-oguz-place-4"],
  "tamga": ["kn-tamga-1", "kn-tamga-2", "kn-tamga-3", "kn-tamga-4"],
  "karakol-archa": ["kn-karakol-archa-1", "kn-karakol-archa-2", "kn-karakol-archa-3", "kn-karakol-archa-4"],
  "chon-kemin": ["kn-chon-kemin-1", "kn-chon-kemin-2", "kn-chon-kemin-3"],
  "arslanbob": ["kn-arslanbob-place-1", "kn-arslanbob-place-2", "kn-arslanbob-place-3", "kn-arslanbob-place-4", "kn-arslanbob-place-5"],
  "story:burana": ["kn-burana-1", "kn-burana-2", "kn-burana-3"],
  "story:sulaiman": ["kn-sulaiman-1", "kn-sulaiman-2", "kn-sulaiman-3", "kn-sulaiman-4"],
  "story:tash-rabat": ["kn-tash-rabat-story-1", "kn-tash-rabat-story-2", "kn-tash-rabat-story-3", "kn-tash-rabat-story-4"],
  "story:issyk-kul": ["kn-issyk-kul-1", "kn-issyk-kul-2", "kn-issyk-kul-3", "kn-issyk-kul-4", "kn-issyk-kul-5", "kn-issyk-kul-6", "kn-issyk-kul-7"],
  "story:son-kul": ["kn-son-kul-1", "kn-son-kul-2", "kn-son-kul-3", "kn-son-kul-4", "kn-exp-sunset-1"],
  "story:arslanbob": ["kn-arslanbob-story-1", "kn-arslanbob-story-2", "kn-arslanbob-story-3", "kn-arslanbob-story-4"],
  "story:jety-oguz": ["kn-jety-oguz-story-1", "kn-jety-oguz-story-2", "kn-jety-oguz-story-3", "kn-jety-oguz-story-4", "kn-jety-oguz-story-5"],
  "story:ala-archa": ["kn-ala-archa-1", "kn-ala-archa-2", "kn-ala-archa-3", "kn-ala-archa-4", "kn-ala-archa-5", "kn-ala-archa-6", "kn-ala-archa-7"],
  "story:konok-dastorkon": ["kn-dastorkon-1", "kn-dastorkon-2"],
  "story:boz-uy": ["kn-boz-uy-1", "kn-boz-uy-2", "kn-boz-uy-3", "kn-boz-uy-4"],
  "story:opera": ["kn-opera-1", "kn-opera-2", "kn-opera-3", "kn-opera-4", "kn-opera-5"],
};
