"use client";

import { LegalDoc, type Sec } from "@/components/LegalDoc";

const SECS: Sec[] = [
  { h: ["Общие положения", "General provisions"], p: [
    ["Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сервиса «Конок» (далее — Сервис).", "This Policy sets out how the Konok service (the Service) processes and protects users' personal data."],
    ["Политика разработана в соответствии с Законом Кыргызской Республики «Об информации персонального характера».", "The Policy is based on the Law of the Kyrgyz Republic «On Personal Information»."],
    ["Используя Сервис и отправляя заявку на бронирование, Пользователь даёт согласие на обработку своих персональных данных на условиях настоящей Политики.", "By using the Service and sending a booking request, the User consents to the processing of personal data under this Policy."],
  ]},
  { h: ["Состав персональных данных", "Data collected"], p: [
    ["Для бронирования: имя, номер телефона, адрес электронной почты (по желанию), даты поездки, число гостей.", "For bookings: name, phone number, e-mail (optional), travel dates, number of guests."],
    ["Для помощи в экстренной ситуации: сведения о местоположении — только при нажатии Пользователем кнопки SOS.", "For emergencies: location data — only when the User presses the SOS button."],
    ["По желанию Пользователя: страна гражданства (для показа контактов посольства) и сведения о том, посещал ли он Кыргызстан ранее.", "Optionally: country of citizenship (to show embassy contacts) and whether the User has visited Kyrgyzstan before."],
  ]},
  { h: ["Цели обработки", "Purposes"], p: [
    ["Оформление и исполнение брони, связь Хозяина с Пользователем.", "Making and fulfilling bookings; enabling the Host to contact the User."],
    ["Оказание помощи Пользователю в экстренной ситуации.", "Assisting the User in an emergency."],
    ["Сервис не продаёт персональные данные и не использует их в рекламных целях.", "The Service does not sell personal data or use it for advertising."],
  ]},
  { h: ["Передача третьим лицам", "Disclosure"], p: [
    ["Хозяину места передаются имя, номер телефона, даты поездки и число гостей.", "The Host receives the name, phone number, travel dates and number of guests."],
    ["Куратору доступны сведения о брони и сигнал SOS с местоположением. Сигнал SOS с местоположением также передаётся Хозяину места, где остановился Пользователь, — для оказания помощи.", "The Curator has access to booking details and the SOS signal with location. The SOS signal with location is also shared with the Host of the place where the User is staying, so they can help."],
    ["Иным лицам персональные данные передаются только в случаях, предусмотренных законодательством Кыргызской Республики.", "Data is disclosed to others only where required by the laws of the Kyrgyz Republic."],
  ]},
  { h: ["Хранение и защита", "Storage and protection"], p: [
    ["В период пилотного запуска данные хранятся только на устройстве Пользователя.", "During the pilot launch, data is stored only on the User's device."],
    ["После запуска данные хранятся в защищённой базе данных; доступ разграничен по ролям (Пользователь, Хозяин, Куратор, Администратор); передача данных защищена протоколом HTTPS.", "After launch, data is stored in a protected database with role-based access (User, Host, Curator, Administrator); transmission is protected by HTTPS."],
    ["Данные хранятся в течение срока, необходимого для исполнения брони и разрешения возможных споров, но не более 3 (трёх) лет, либо до отзыва согласия.", "Data is kept for as long as needed to fulfil the booking and resolve possible disputes, but no longer than 3 (three) years, or until consent is withdrawn."],
  ]},
  { h: ["Права Пользователя", "User rights"], p: [
    ["Пользователь вправе получить сведения о своих персональных данных, потребовать их уточнения или удаления.", "The User may request information about their personal data and ask for it to be corrected or deleted."],
    ["Пользователь вправе отозвать согласие, обратившись к Куратору. Бронь можно удалить в разделе «Мои брони».", "The User may withdraw consent by contacting the Curator. A booking can be deleted in «My bookings»."],
  ]},
  { h: ["Заключительные положения", "Final provisions"], p: [
    ["Сервис вправе изменять настоящую Политику. Новая редакция действует с момента публикации на сайте.", "The Service may amend this Policy. The new version applies from publication on the website."],
  ]},
];

export function PrivacyClient() {
  return <LegalDoc kind={["Политика", "Policy"]} title={["Обработка персональных данных", "Processing of personal data"]} secs={SECS} />;
}
