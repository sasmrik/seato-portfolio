import type { Metadata } from "next";
import { LegalView } from "@/components/pages/LegalView";

export const metadata: Metadata = {
  title: "Политика конфиденциальности (152-ФЗ / GDPR)",
  description:
    "Порядок обработки и защиты персональных данных в соответствии с 152-ФЗ РФ и принципами GDPR.",
};

export default function PrivacyPage() {
  return <LegalView doc="privacy" />;
}
