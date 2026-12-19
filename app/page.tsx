import { HeroSection } from "@/components/home/HeroSection";
import { GalleryOverview } from "@/components/home/GalleryOverview";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GalleryOverview />
      <CtaSection />
    </>
  );
}
