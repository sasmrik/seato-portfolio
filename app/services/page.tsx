import type { Metadata } from "next";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Услуги и цены / Services",
  description:
    "Сайты под ключ от 15 000 ₽, редизайн от 10 000 ₽, Telegram/VK боты от 8 000 ₽, Яндекс Карты и локальное SEO от 5 000 ₽, Roblox-проекты от 12 000 ₽.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSection />
      <CtaSection />
    </>
  );
}
