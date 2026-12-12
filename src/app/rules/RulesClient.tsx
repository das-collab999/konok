"use client";

import { LegalDoc, type Sec } from "@/components/LegalDoc";

const SECS: Sec[] = [
  { h: ["Общие положения", "General provisions"], p: [
    ["Настоящий документ является публичной офертой сервиса «Конок» (далее — Сервис) и определяет условия бронирования размещения через сайт Сервиса.", "This document is a public offer of the Konok service (the Service) and sets out the terms of booking accommodation through the Service's website."],
    ["Акцептом оферты является отправка заявки на бронирование с отметкой о согласии с настоящими условиями. С момента акцепта Пользователь считается заключившим договор с Сервисом.", "Sending a booking request with the consent box ticked constitutes acceptance of this offer. From that moment the User is deemed to have entered into an agreement with the Service."],
    ["Отношения сторон регулируются законодательством Кыргызской Республики.", "Relations between the parties are governed by the laws of the Kyrgyz Republic."],
  ]},
  { h: ["Термины", "Definitions"], p: [
    ["Пользователь (Турист) — физическое лицо, направляющее заявку на бронирование.", "User (Guest) — an individual who sends a booking request."],
    ["Хозяин — физическое лицо или индивидуальный предприниматель, предоставляющий размещение (юрта, гостевой дом).", "Host — an individual or sole proprietor providing accommodation (yurt, guesthouse)."],
    ["Куратор — представитель Сервиса, сопровождающий Хозяина и Пользователя.", "Curator — a representative of the Service who supports the Host and the User."],
    ["Бронь — заявка Пользователя, подтверждённая Хозяином.", "Booking — a User's request confirmed by the Host."],
  ]},
  { h: ["Предмет", "Subject"], p: [
    ["Сервис предоставляет Пользователю сведения о местах размещения и возможность направить Хозяину заявку на бронирование.", "The Service provides the User with information about accommodation and the ability to send a booking request to the Host."],
    ["Договор проживания заключается между Пользователем и Хозяином. Сервис не является стороной договора проживания и выступает информационным посредником.", "The accommodation agreement is concluded between the User and the Host. The Service is not a party to it and acts as an information intermediary."],
  ]},
  { h: ["Порядок бронирования", "Booking procedure"], p: [
    ["Пользователь выбирает место, дату заезда, количество ночей и гостей, дополнительные услуги и направляет заявку.", "The User selects the place, check-in date, number of nights and guests, extra services, and sends the request."],
    ["Хозяин подтверждает или отклоняет заявку. Если Хозяин не ответил в течение 2 (двух) часов, Куратор связывается с ним и сообщает Пользователю результат.", "The Host accepts or declines the request. If the Host does not respond within 2 (two) hours, the Curator contacts the Host and informs the User of the outcome."],
    ["Бронь считается подтверждённой с момента присвоения ей статуса «Подтверждена» в разделе «Мои брони».", "A booking is confirmed once it receives the status «Confirmed» in «My bookings»."],
  ]},
  { h: ["Стоимость и оплата", "Price and payment"], p: [
    ["Стоимость указывается на странице места и включает проживание и выбранные дополнительные услуги. Платежи, не указанные на странице, не взимаются.", "The price is shown on the place page and includes accommodation and selected extras. No payments not shown on the page are charged."],
    ["Вознаграждение Сервиса составляет 12% стоимости брони; 88% стоимости получает Хозяин.", "The Service's fee is 12% of the booking value; the Host receives 88%."],
    ["В период пилотного запуска оплата работает в демонстрационном режиме: денежные средства не списываются.", "During the pilot launch, payment works in demo mode: no funds are charged."],
  ]},
  { h: ["Отмена и возврат", "Cancellation and refunds"], p: [
    ["При отмене Пользователем более чем за 7 (семь) календарных дней до заезда возвращается 100% стоимости.", "If the User cancels more than 7 (seven) calendar days before check-in, 100% is refunded."],
    ["При отмене за 7–2 суток до заезда возвращается 50% стоимости.", "If cancelled 7 to 2 days before check-in, 50% is refunded."],
    ["При отмене менее чем за 48 часов или неявке удерживается стоимость первой ночи, остаток возвращается.", "If cancelled less than 48 hours before check-in, or in case of no-show, the first night is charged and the rest is refunded."],
    ["При отмене Хозяином, а также при закрытии дороги из-за погоды или по решению государственных органов возвращается 100% стоимости либо даты переносятся без доплаты.", "If the Host cancels, or the road is closed due to weather or by order of the authorities, 100% is refunded or the dates are moved at no extra cost."],
    ["Возврат производится тем же способом, которым была произведена оплата, в срок до 10 (десяти) рабочих дней.", "Refunds are made by the original payment method within 10 (ten) business days."],
  ]},
  { h: ["Несоответствие описанию", "Mismatch with the listing"], p: [
    ["Пользователь вправе сообщить Куратору о несоответствии места описанию в течение 24 часов после заезда, приложив фотографии.", "The User may report to the Curator that the place does not match the listing within 24 hours of check-in, with photos attached."],
    ["По результатам проверки Сервис возвращает стоимость неиспользованных ночей или предлагает другое размещение.", "After checking, the Service refunds unused nights or offers alternative accommodation."],
  ]},
  { h: ["Ответственность сторон", "Liability"], p: [
    ["Хозяин отвечает за безопасность размещения, в том числе печного отопления, газового и электрического оборудования, а также животных, используемых для прогулок.", "The Host is responsible for the safety of the accommodation, including stove heating, gas and electrical equipment, and animals used for rides."],
    ["Хозяин также отвечает за безопасность прогулок, конных поездок и экскурсий, которые он организует сам или с участием своего проводника.", "The Host is also responsible for the safety of walks, horse rides and excursions that the Host organises or that are led by the Host's guide."],
    ["Пользователь самостоятельно отвечает за свою безопасность при самостоятельных прогулках и походах вне места размещения, а также за соблюдение рекомендаций Хозяина и Куратора. Перед выходом Пользователю рекомендуется сообщить Хозяину маршрут и время возвращения.", "The User is responsible for their own safety on independent walks and hikes outside the accommodation and for following the advice of the Host and the Curator. Before leaving, the User is advised to tell the Host the route and expected return time."],
    ["Пользователь обязан заранее сообщить Хозяину (в заявке или в чате) об аллергиях, особенностях питания и состояния здоровья. Хозяин обязан по запросу сообщить состав блюд и не подавать Пользователю продукты, о непереносимости которых тот сообщил.", "The User must inform the Host in advance (in the request or in the chat) of any allergies, dietary needs or health conditions. On request the Host must disclose the ingredients of meals and must not serve the User foods the User has said they cannot tolerate."],
    ["Сервис отвечает за достоверность сведений, проверенных Куратором, и за передачу заявки Хозяину.", "The Service is responsible for the accuracy of information checked by the Curator and for delivering the request to the Host."],
    ["Функция SOS передаёт сведения о местоположении Куратору и Хозяину и не является вызовом экстренных служб. В экстренной ситуации Пользователь звонит по номеру 112.", "The SOS function sends location data to the Curator and the Host and is not a call to emergency services. In an emergency the User calls 112."],
    ["Сервис рекомендует Пользователю оформить полис туристического страхования на весь период поездки.", "The Service recommends that the User buy travel insurance for the whole trip."],
  ]},
  { h: ["Персональные данные", "Personal data"], p: [
    ["Персональные данные обрабатываются в соответствии с Политикой обработки персональных данных Сервиса и Законом Кыргызской Республики «Об информации персонального характера».", "Personal data is processed in accordance with the Service's Personal Data Policy and the Law of the Kyrgyz Republic «On Personal Information»."],
  ]},
  { h: ["Разрешение споров", "Disputes"], p: [
    ["Споры разрешаются путём переговоров при участии Куратора.", "Disputes are settled through negotiation with the Curator's participation."],
    ["Если согласие не достигнуто, спор разрешается в судебном порядке в соответствии с законодательством Кыргызской Республики.", "If no agreement is reached, the dispute is resolved in court under the laws of the Kyrgyz Republic."],
  ]},
  { h: ["Заключительные положения", "Final provisions"], p: [
    ["Сервис вправе изменять условия оферты. Новая редакция действует с момента публикации на сайте и не распространяется на брони, подтверждённые ранее.", "The Service may amend this offer. The new version applies from publication on the website and does not affect previously confirmed bookings."],
    ["По всем вопросам Пользователь обращается к Куратору, указанному в его брони.", "For all questions, the User contacts the Curator named in the booking."],
  ]},
];

export function RulesClient() {
  return <LegalDoc kind={["Публичная оферта", "Public offer"]} title={["Правила бронирования и отмены", "Booking and cancellation terms"]} secs={SECS} />;
}
