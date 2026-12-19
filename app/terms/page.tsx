import type { Metadata } from "next";
import { LegalView } from "@/components/pages/LegalView";

export const metadata: Metadata = {
  title: "Условия использования и оферта (ст. 437 ГК РФ)",
  description:
    "Условия использования сайта и уведомление о том, что цены с префиксом «от» не являются публичной офертой.",
};

export default function TermsPage() {
  return <LegalView doc="terms" />;
}
