import type { Metadata } from "next";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { CtaSection } from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "Отзывы клиентов / Reviews",
  description:
    "Подтверждённые отзывы владельцев бизнеса после запуска сайтов под ключ (Малинка, Галина Тортик) и ссылка на сообщество ВКонтакте.",
};

export default function ReviewsPage() {
  return (
    <>
      <ReviewsSection />
      <CtaSection />
    </>
  );
}
