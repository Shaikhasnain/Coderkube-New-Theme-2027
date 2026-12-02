import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TopTicker } from "@/components/layout/TopTicker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AboutPageContent } from "@/components/sections/AboutPageContent";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "About Us | CoderKube Technologies – Web & Mobile App Development",
  description:
    "Learn about CoderKube Technologies—over 10 years of experience, 4,000+ completed projects, and 75+ skilled professionals headquartered in Surat, Gujarat.",
};

export default function AboutUsPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <TopTicker />
      <Navbar />
      <main id="main-content">
        <AboutPageContent />
        <ClosingCtaSection showHeadline={false} />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
