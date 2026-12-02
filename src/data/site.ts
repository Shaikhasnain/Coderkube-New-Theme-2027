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
  { label: "Portfolio", href: "/#work" },
  { label: "Case studies", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Blogs", href: "/#reviews" },
  { label: "Career", href: "/#faq" },
  { label: "Contact us", href: "/#contact" },
];

export const CLIENT_LOGOS = [
  "KonnectFully",
  "Diamond Emporium",
  "Doran Estates",
  "Fortress Learning",
  "Girl & Environment",
  "Lindelli",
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
  { label: "Portfolio", href: "/#work" },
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

