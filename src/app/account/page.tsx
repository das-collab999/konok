import { AccountClient } from "./AccountClient";

export const metadata = {
  title: "Личный кабинет — Конок",
  description: "Брони, поддержка, управление местом, кураторы и администрирование Конока.",
};

export default function AccountPage() {
  return <AccountClient />;
}
