export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const TICKER_TEXT =
  "10+ years of excellence in design, development & digital innovation";

export const NAV_LINKS: NavLink[] = [
  { label: "Company", href: "/about-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case studies", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Blogs", href: "/#reviews" },
  { label: "Career", href: "/#faq" },
  { label: "Contact us", href: "/#contact" },
];

export interface GlobalClientItem {
  name: string;
  sector: string;
  outcome: string;
  href?: string;
}

export const CLIENT_LOGOS = [
  "KonnectFully",
  "Diamond Emporium",
  "Doran Estates",
  "Fortress Learning",
  "Girl & Environment",
  "Lindelli",
];

export const GLOBAL_CLIENTS: GlobalClientItem[] = [
  {
    name: "KonnectFully",
    sector: "B2B SaaS",
    outcome: "5x faster onboarding",
    href: "/portfolio",
  },
  {
    name: "Diamond Emporium",
    sector: "Luxury Retail",
    outcome: "+44% showroom leads",
    href: "/portfolio",
  },
  {
    name: "Doran Estates",
    sector: "Real Estate",
    outcome: "94 PageSpeed score",
    href: "/portfolio",
  },
  {
    name: "Fortress Learning",
    sector: "EdTech",
    outcome: "+52% enrollment clicks",
    href: "/portfolio",
  },
  {
    name: "Lynk Mobility",
    sector: "Mobility App",
    outcome: "40% faster ride dispatch",
    href: "/portfolio",
  },
  {
    name: "Acai Amsterdam",
    sector: "E-Commerce",
    outcome: "+38% conversion lift",
    href: "/portfolio",
  },
  {
    name: "Heu Rewards",
    sector: "Fintech Wallet",
    outcome: "120K+ active wallets",
    href: "/portfolio",
  },
  {
    name: "PEEQ Leadership",
    sector: "Coaching SaaS",
    outcome: "86% cohort completion",
    href: "/portfolio",
  },
  {
    name: "Girl & Environment",
    sector: "Non-Profit",
    outcome: "Digital impact platform",
  },
  {
    name: "Lindelli",
    sector: "Brand & Web",
    outcome: "Bespoke storefront UX",
  },
  {
    name: "Centurion Firearms",
    sector: "E-Commerce",
    outcome: "5.0★ Clutch partner",
  },
  {
    name: "MythWeb Designs",
    sector: "Agency Pod",
    outcome: "5.0★ long-term partner",
  },
  {
    name: "Northstar Commerce",
    sector: "Product Pod",
    outcome: "Zero-surprise launches",
  },
];

export const OFFICE_ADDRESS = {
  company: "CoderKube Technologies",
  lines: [
    "404, Green Atria, Above Limited Green Hospital,",
    "Anand Mahal Road, Adajan, Surat, Gujarat 395009",
  ],
  directionsHref: "#contact",
  australiaHref: "#contact",
};

export const FOOTER_QUICK_LINKS: FooterLink[] = [
  { label: "About us", href: "/about-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blogs", href: "/#reviews" },
  { label: "Career", href: "/#faq" },
  { label: "Contact us", href: "/#contact" },
];

export const FOOTER_PRODUCT_LINKS: FooterLink[] = [
  { label: "WordPress", href: "/#services" },
  { label: "Behance", href: "/#work" },
  { label: "Dribbble", href: "/#work" },
];

export const FOOTER_SOCIAL_LINKS: FooterLink[] = [
  { label: "Facebook", href: "/#contact" },
  { label: "Instagram", href: "/#contact" },
  { label: "LinkedIn", href: "/#contact" },
  { label: "X", href: "/#contact" },
  { label: "WhatsApp", href: "/#contact" },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Sitemap", href: "/" },
  { label: "Terms and conditions", href: "/#contact" },
  { label: "Privacy policy", href: "/#contact" },
];

export interface LiveChatChannel {
  id: "whatsapp" | "teams" | "linkedin";
  label: string;
  href: string;
  accent: string;
}

export const LIVE_CHAT_CHANNELS: LiveChatChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/919999999999?text=Hi%20CoderKube%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    accent: "#25D366",
  },
  {
    id: "teams",
    label: "Microsoft Teams",
    href: "https://teams.microsoft.com/l/chat/0/0?users=hello@coderkube.com",
    accent: "#5B5FC7",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/coderkube-technologies/",
    accent: "#0A66C2",
  },
];

