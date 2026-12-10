import { TripClient } from "./TripClient";

export const metadata = {
  title: "Спланировать поездку по Кыргызстану — Конок",
  description:
    "Готовые маршруты на 3, 7 и 10 дней, калькулятор бюджета, список вещей с галочками и всё про деньги, сим-карты и экстренные номера.",
};

export default function TripPage() {
  return <TripClient />;
}
