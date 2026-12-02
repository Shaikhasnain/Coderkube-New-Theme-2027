import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TopTicker } from "@/components/layout/TopTicker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { MarqueeBandsSection } from "@/components/sections/MarqueeBandsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <TopTicker />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ServicesSection />
        <HowWeWorkSection />
        <AchievementsSection />
        <TestimonialsSection />
        <MarqueeBandsSection />
        <ReviewsSection />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
