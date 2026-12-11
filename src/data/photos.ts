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
  // Фото, присланные командой (декабрь 2026)
  "kn-arslanbob-place-1": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-2": { w: 387, h: 516, widths: [387], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-3": { w: 588, h: 384, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-4": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-place-5": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-1": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-2": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-burana-3": { w: 583, h: 343, widths: [583], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-1": { w: 588, h: 438, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-2": { w: 400, h: 500, widths: [400], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-3": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sulaiman-4": { w: 335, h: 597, widths: [335], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-1": { w: 516, h: 387, widths: [516], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-2": { w: 588, h: 390, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-3": { w: 387, h: 516, widths: [387], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-place-4": { w: 553, h: 361, widths: [553], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-1": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-2": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-3": { w: 588, h: 339, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-story-4": { w: 498, h: 615, widths: [498], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-1": { w: 494, h: 620, widths: [494], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-2": { w: 281, h: 179, widths: [281], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-3": { w: 588, h: 339, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-karakol-archa-4": { w: 475, h: 421, widths: [475], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-1": { w: 1080, h: 707, widths: [640, 1080], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-2": { w: 1080, h: 807, widths: [640, 1080], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-3": { w: 811, h: 1080, widths: [640, 811], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-4": { w: 810, h: 1080, widths: [640, 810], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-opera-5": { w: 607, h: 1080, widths: [607], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-dastorkon-1": { w: 430, h: 465, widths: [430], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-dastorkon-2": { w: 259, h: 194, widths: [259], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-1": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-2": { w: 549, h: 364, widths: [549], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-3": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-4": { w: 280, h: 280, widths: [280], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-5": { w: 586, h: 341, widths: [586], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-6": { w: 549, h: 364, widths: [549], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-issyk-kul-7": { w: 588, h: 291, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-1": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-2": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-3": { w: 587, h: 521, widths: [587], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-son-kul-4": { w: 588, h: 330, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-1": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-2": { w: 447, h: 447, widths: [447], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-3": { w: 588, h: 447, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-arslanbob-story-4": { w: 588, h: 405, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-1": { w: 555, h: 360, widths: [555], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-2": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-3": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-4": { w: 588, h: 330, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-jety-oguz-story-5": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-1": { w: 588, h: 408, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-2": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-3": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-sonkul-aseke-4": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-1": { w: 588, h: 282, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-2": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-3": { w: 328, h: 320, widths: [328], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tamga-4": { w: 387, h: 516, widths: [387], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-1": { w: 588, h: 339, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-2": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-3": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-tash-rabat-place-4": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-1": { w: 447, h: 447, widths: [447], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-2": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-3": { w: 547, h: 365, widths: [547], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-4": { w: 378, h: 529, widths: [378], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-5": { w: 225, h: 225, widths: [225], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-6": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-ala-archa-7": { w: 588, h: 441, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-1": { w: 535, h: 573, widths: [535], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-2": { w: 399, h: 501, widths: [399], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-chon-kemin-3": { w: 447, h: 447, widths: [447], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-1": { w: 588, h: 393, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-2": { w: 501, h: 611, widths: [501], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-3": { w: 335, h: 597, widths: [335], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
  "kn-boz-uy-4": { w: 588, h: 516, widths: [588], author: "Команда Конока", license: "Предоставлено командой", source: "Конок", page: "" },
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
  "Бешбармак": "beshbarmak-w",
  "Лагман": "lagman-w",
  "Манты": "manty-w",
  "Кумыс": "kumys-w",
  "Плов": "plov-w",
  "Чай с горными травами": "tea-w",
};

/** Снимок для рассказа (ключ — slug рассказа). */
export const STORY_PHOTO: Record<string, string> = {
  "opera": "kn-opera-1",
  beshbarmak: "beshbarmak-w",
  lagman: "lagman-w",
  manty: "manty-w",
  kumys: "kumys-w",
  plov: "plov-w",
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
  manas: "museum-w",
  "kok-boru": "jetyoguz-horses-w",
  shyrdak: "shyrdak-w",
  "ak-kalpak": "felt-rugs-w",
  "tushoo-kesuu": "tashrabat-family-w",
  nooruz: "tea-w",
};

/** Снимок для обычая со страницы истории. */
export const CUSTOM_PHOTO: Record<string, string> = {
  yurt: "kn-boz-uy-1",
  felt: "felt-rugs-w",
  table: "kn-dastorkon-1",
  kokboru: "jailoo-w",
};

/** Снимок для эпохи на ленте времени. */
export const ERA_PHOTO: Record<string, string> = {
  petro: "petroglyph-w",
  silk: "tashrabat-w",
  karakhanid: "burana-w",
  nomad: "jailoo-w",
  russia: "karakol-cathedral-w",
  soviet: "bishkek-w",
  today: "museum-w",
};

/** Снимок для впечатления (порядок как в t.home.experiences). */
export const EXPERIENCE_PHOTO: string[] = ["shyrdak-w", "beshbarmak-w", "jetyoguz-horses-w", "sunset-w"];

/** Галереи: все снимки места или рассказа (ключ места — slug, рассказа — "story:slug"). */
export const GALLERY: Record<string, string[]> = {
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
  "story:son-kul": ["kn-son-kul-1", "kn-son-kul-2", "kn-son-kul-3", "kn-son-kul-4"],
  "story:arslanbob": ["kn-arslanbob-story-1", "kn-arslanbob-story-2", "kn-arslanbob-story-3", "kn-arslanbob-story-4"],
  "story:jety-oguz": ["kn-jety-oguz-story-1", "kn-jety-oguz-story-2", "kn-jety-oguz-story-3", "kn-jety-oguz-story-4", "kn-jety-oguz-story-5"],
  "story:ala-archa": ["kn-ala-archa-1", "kn-ala-archa-2", "kn-ala-archa-3", "kn-ala-archa-4", "kn-ala-archa-5", "kn-ala-archa-6", "kn-ala-archa-7"],
  "story:konok-dastorkon": ["kn-dastorkon-1", "kn-dastorkon-2"],
  "story:boz-uy": ["kn-boz-uy-1", "kn-boz-uy-2", "kn-boz-uy-3", "kn-boz-uy-4"],
  "story:opera": ["kn-opera-1", "kn-opera-2", "kn-opera-3", "kn-opera-4", "kn-opera-5"],
};
