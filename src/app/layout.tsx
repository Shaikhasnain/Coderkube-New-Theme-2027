import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { LiveChatWidget } from "@/components/ui/LiveChatWidget";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { ProjectInquiryModal } from "@/components/ui/ProjectInquiryModal";
import { NavigationLoaderProvider } from "@/components/providers/NavigationLoaderProvider";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CoderKube Technologies – Redesign (Hero, About, Work)",
  description:
    "User-focused UI/UX, scalable WordPress, PHP, JavaScript, and mobile app development by CoderKube Technologies.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('ck-theme');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
      if (meta) meta.setAttribute('content', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[#2a3cff] selection:text-white">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-[90] rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          Skip to main content
        </a>
        <NavigationLoaderProvider>
          {children}
          <LiveChatWidget />
          <ProjectInquiryModal />
          <CookieConsent />
        </NavigationLoaderProvider>
      </body>
    </html>
  );
}

