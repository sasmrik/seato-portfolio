import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Контакты и расчёт / Contact",
  description:
    "Интерактивный конфигуратор стоимости сайта, бота или Roblox-проекта. Прямые контакты: Telegram @MKY82, VK, WhatsApp и email.",
};

export default function ContactPage() {
  return <ContactView />;
}
