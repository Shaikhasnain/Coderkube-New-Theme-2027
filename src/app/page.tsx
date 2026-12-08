import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TopTicker } from "@/components/layout/TopTicker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress, type StoryChapter } from "@/components/ui/ScrollProgress";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TechEcosystemSection } from "@/components/sections/TechEcosystemSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ChapterBridge } from "@/components/ui/ChapterBridge";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

const HOME_CHAPTERS: StoryChapter[] = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "Who we are" },
  { id: "work", label: "Our work" },
  { id: "services", label: "Services" },
  { id: "how-we-work", label: "Process" },
  { id: "achievements", label: "Milestones" },
  { id: "testimonials", label: "Voices" },
  { id: "ecosystem", label: "Tech ecosystem" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Start project" },
];

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress chapters={HOME_CHAPTERS} />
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
        <TechEcosystemSection />
        <ReviewsSection />
        <ChapterBridge leftLabel="Client proof" rightLabel="Good to know" />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
