import type { Metadata } from "next";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Частые вопросы / FAQ",
  description:
    "Ответы о сроках разработки, ценах «от», правках, домене, Яндекс.Метрике и удалённой работе по всей России и миру.",
};

export default function FaqPage() {
  return (
    <>
      <FaqSection />
      <CtaSection />
    </>
  );
}
