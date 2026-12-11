"use client";

import { LegalDoc, type Sec } from "@/components/LegalDoc";

const SECS: Sec[] = [
  { h: ["Какие данные мы берём", "What data we collect"], p: [
    ["Для брони: имя, телефон, e-mail (по желанию), даты, число гостей.", "For a booking: name, phone, e-mail (optional), dates, number of guests."],
    ["Для помощи в беде: координаты — только когда вы сами нажали SOS.", "For emergencies: your location — only when you press SOS yourself."],
    ["По желанию: страна, чтобы показать ваше посольство, и были ли вы в Кыргызстане раньше.", "Optional: your country, to show your embassy, and whether you've been to Kyrgyzstan before."],
  ]},
  { h: ["Зачем", "Why"], p: [
    ["Чтобы хозяин принял бронь и мог связаться с вами.", "So the host can accept the booking and contact you."],
    ["Чтобы куратор помог, если что-то случилось в пути.", "So the curator can help if something happens on the road."],
    ["Мы не продаём данные и не используем их для рекламы.", "We don't sell data or use it for advertising."],
  ]},
  { h: ["Кто видит", "Who sees it"], p: [
    ["Хозяин вашего места — имя, телефон, даты и число гостей.", "The host of your place — name, phone, dates and number of guests."],
    ["Куратор — данные брони и сигнал SOS с координатами.", "The curator — booking details and the SOS signal with your location."],
    ["Больше никто.", "Nobody else."],
  ]},
  { h: ["Где хранятся", "Where it is stored"], p: [
    ["В прототипе — только на вашем устройстве, в памяти браузера.", "In the prototype — only on your device, in the browser."],
    ["После запуска — в защищённой базе данных, доступ только по ролям (турист, хозяин, куратор, админ).", "After launch — in a protected database with role-based access (guest, host, curator, admin)."],
  ]},
  { h: ["Основание", "Legal basis"], p: [
    ["Ваше согласие, которое вы даёте, отправляя бронь.", "Your consent, given when you send a booking."],
    ["Закон Кыргызской Республики «Об информации персонального характера».", "The Law of the Kyrgyz Republic «On Personal Information»."],
  ]},
  { h: ["Ваши права", "Your rights"], p: [
    ["Узнать, какие данные о вас есть, исправить их или удалить.", "Know what data we have about you, correct it or delete it."],
    ["Удалить бронь можно в «Моих бронях», выйти из аккаунта — в кабинете.", "You can delete a booking in «My bookings» and sign out in your account."],
    ["Отозвать согласие — сказать или написать своему куратору.", "To withdraw consent, tell or write to your curator."],
  ]},
];

export function PrivacyClient() {
  return <LegalDoc eyebrow={["Для туристов и хозяев", "For guests and hosts"]} title={["Персональные данные", "Personal data"]} sub={["Какие данные мы берём, зачем, кто их видит и как их удалить.", "What data we take, why, who sees it and how to delete it."]} secs={SECS} />;
}
