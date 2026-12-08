import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { TopTicker } from "@/components/layout/TopTicker";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PortfolioPageContent } from "@/components/sections/PortfolioPageContent";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Portfolio | CoderKube Technologies – Selected Client Builds",
  description:
    "Explore CoderKube Technologies' portfolio across mobile apps, custom web platforms, Shopify/WooCommerce stores, and WordPress websites.",
};

export default function PortfolioPage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <TopTicker />
      <Navbar />
      <main id="main-content">
        <PortfolioPageContent />
        <ClosingCtaSection showHeadline={false} />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}

