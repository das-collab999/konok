import { PrivacyClient } from "./PrivacyClient";

export const metadata = {
  title: "Персональные данные — Конок",
  description: "Какие данные собирает Конок, зачем, кому передаёт и как их удалить.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
