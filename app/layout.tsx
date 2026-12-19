import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AmbientCursorLight } from "@/components/ui/AmbientCursorLight";
import { QuantumFieldCanvas } from "@/components/ui/QuantumFieldCanvas";
import { CaseInspectorDrawer } from "@/components/widgets/CaseInspectorDrawer";
import { AssistantWidget } from "@/components/widgets/AssistantWidget";
import { CookieBanner } from "@/components/widgets/CookieBanner";
import { getSiteUrl } from "@/data/site";
import { buildStructuredData } from "@/lib/seo";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MKY Digital — Разработка сайтов под ключ, боты, SEO и Roblox",
    template: "%s | MKY Digital",
  },
  description:
    "Full-stack разработчик и digital builder. Сайты под ключ за 7–10 дней (от 15 000 ₽), редизайн, Telegram/VK боты, Яндекс Карты и Roblox-проекты. Работаю по всей России и миру.",
  keywords: [
    "разработка сайтов под ключ",
    "создание сайтов",
    "лендинг под ключ",
    "telegram бот на заказ",
    "vk бот",
    "яндекс карты продвижение",
    "локальное SEO",
    "roblox разработка",
    "full-stack web developer",
    "MKY Digital",
  ],
  alternates: {
    canonical: `${siteUrl}/`,
    languages: {
      "ru-RU": `${siteUrl}/`,
      en: `${siteUrl}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["en_US"],
    url: `${siteUrl}/`,
    siteName: "MKY Digital",
    title: "MKY Digital — Сайты и цифровые продукты под ключ",
    description:
      "Turnkey websites from 7–10 days (from 15 000 ₽), Telegram/VK bots, Yandex Maps SEO, and Roblox experiences. Russia & worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MKY Digital — Сайты и цифровые продукты под ключ",
    description:
      "Turnkey websites in 7–10 days, bots, local SEO, and Roblox experiences. Crisp custom engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { professionalService, serviceItemList, faqPage } = buildStructuredData();

  return (
    <html lang="ru">
      <head>
        {/* Recommended static security meta headers (configure full HTTP headers at CDN/host level) */}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        {/* Valid JSON-LD structured data rendered natively without dangerouslySetInnerHTML */}
        <script type="application/ld+json">
          {JSON.stringify(professionalService)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(serviceItemList)}
        </script>
        <script type="application/ld+json">{JSON.stringify(faqPage)}</script>
      </head>
      <body className="min-h-screen bg-obsidian font-sans text-ink antialiased">
        <AppProvider>
          <QuantumFieldCanvas />
          <AmbientCursorLight />
          <ScrollProgress />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CaseInspectorDrawer />
          <AssistantWidget />
          <CookieBanner />
        </AppProvider>
      </body>
    </html>
  );
}
