import type { Metadata } from "next";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Процесс работы / Process",
  description:
    "Четыре прозрачных этапа разработки: бриф и задача, архитектура и дизайн, сборка и анимации, запуск, SEO и передача.",
};

export default function ProcessPage() {
  return (
    <>
      <ProcessSection />
      <CtaSection />
    </>
  );
}
