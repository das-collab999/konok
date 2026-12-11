"use client";

import { LegalDoc, type Sec } from "@/components/LegalDoc";

const SECS: Sec[] = [
  { h: ["Кто есть кто", "Who is who"], p: [
    ["Конок — площадка, которая соединяет туриста и хозяина жилья. Договор проживания заключается между туристом и хозяином.", "Konok is a platform that connects the guest and the host. The stay agreement is between the guest and the host."],
    ["Конок отвечает за то, чтобы описание места было проверено куратором и чтобы бронь дошла до хозяина.", "Konok makes sure a curator has checked the listing and that the booking reaches the host."],
  ]},
  { h: ["Как работает бронь", "How booking works"], p: [
    ["Турист отправляет заявку: место, дата заезда, ночи, гости, дополнительные услуги.", "The guest sends a request: place, check-in date, nights, guests, extras."],
    ["Хозяин подтверждает её кнопкой «Кабыл алам» или отказывает кнопкой «Жок».", "The host accepts with «Кабыл алам» or declines with «Жок»."],
    ["Бронь действует, когда в «Моих бронях» стоит статус «Подтверждена».", "The booking is valid once «My bookings» shows «Confirmed»."],
    ["Если хозяин не ответил за 2 часа, куратор звонит ему сам и сообщает туристу результат.", "If the host doesn't answer within 2 hours, the curator calls them and tells the guest."],
  ]},
  { h: ["Цена и оплата", "Price and payment"], p: [
    ["Цена на сайте — итоговая: за человека за ночь, плюс выбранные услуги. Скрытых доплат нет.", "The price on the site is final: per person per night plus chosen extras. No hidden fees."],
    ["Комиссия Конока — 12% от брони, остальное получает семья.", "Konok's fee is 12% of the booking; the rest goes to the family."],
    ["В прототипе оплата демонстрационная: деньги не списываются.", "In the prototype, payment is a demo: no money is charged."],
  ]},
  { h: ["Отмена туристом", "Cancellation by the guest"], p: [
    ["Больше чем за 7 дней до заезда — бесплатно, деньги возвращаются полностью.", "More than 7 days before check-in — free, full refund."],
    ["От 7 до 2 дней — возвращается 50%.", "7 to 2 days before — 50% refund."],
    ["Меньше чем за 48 часов или неявка — оплачивается первая ночь, остальное возвращается.", "Less than 48 hours or no-show — the first night is charged, the rest is refunded."],
  ]},
  { h: ["Отмена хозяином и погода", "Cancellation by the host and weather"], p: [
    ["Если отменил хозяин — турист получает все деньги, а куратор помогает найти другое место.", "If the host cancels, the guest gets a full refund and the curator helps find another place."],
    ["Если дорогу закрыли из-за погоды или по решению властей — бесплатный перенос дат или полный возврат.", "If the road is closed due to weather or by the authorities — free date change or full refund."],
  ]},
  { h: ["Если место не такое, как в описании", "If the place doesn't match the listing"], p: [
    ["Сообщите куратору в течение 24 часов после заезда — с фото.", "Tell the curator within 24 hours of check-in, with photos."],
    ["Куратор проверит и вернёт деньги за неиспользованные ночи или предложит другое место.", "The curator checks and refunds unused nights or offers another place."],
  ]},
  { h: ["Безопасность", "Safety"], p: [
    ["Кнопка SOS передаёт координаты куратору, но не вызывает экстренные службы сама. В опасности звоните 112.", "The SOS button sends your location to the curator but does not call emergency services by itself. In danger, call 112."],
    ["Мы советуем оформить туристическую страховку на всю поездку.", "We recommend travel insurance for the whole trip."],
    ["Хозяин отвечает за безопасность жилья: печь, газ, электричество, лошади.", "The host is responsible for the safety of the stay: stove, gas, electricity, horses."],
  ]},
  { h: ["Споры", "Disputes"], p: [
    ["Сначала спор решает куратор. Если не получилось — по законодательству Кыргызской Республики.", "The curator tries to settle a dispute first. Otherwise, under the laws of the Kyrgyz Republic."],
  ]},
];

export function RulesClient() {
  return <LegalDoc eyebrow={["Для туристов и хозяев", "For guests and hosts"]} title={["Правила бронирования и отмены", "Booking and cancellation rules"]} sub={["Коротко и понятно: как бронировать, как отменить и что делать, если что-то пошло не так.", "Short and clear: how to book, how to cancel and what to do if something goes wrong."]} secs={SECS} />;
}
