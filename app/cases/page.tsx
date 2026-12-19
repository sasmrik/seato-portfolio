import type { Metadata } from "next";
import { CasesCatalogView } from "@/components/pages/CasesCatalogView";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Кейсы / Portfolio",
  description:
    "Реальные сайты, запущенные с нуля под ключ: malinka-prazdnik.ru, галинатортик.рф, kolibri-achinsk.ru. Разборы архитектуры, сроков и отзывов.",
};

export default function CasesPage() {
  return (
    <>
      <CasesCatalogView />
      <CtaSection />
    </>
  );
}
