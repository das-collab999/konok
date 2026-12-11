import { RulesClient } from "./RulesClient";

export const metadata = {
  title: "Правила бронирования и отмены — Конок",
  description: "Как работает бронь на Коноке: подтверждение хозяином, оплата, отмена и возврат денег, безопасность в пути.",
};

export default function RulesPage() {
  return <RulesClient />;
}
