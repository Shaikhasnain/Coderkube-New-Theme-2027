export interface HeroSlide {
  word: string;
  lead: string;
  accent: string;
  accentSecondary: string;
}

export interface HeroExpertise {
  id: "web-dev" | "app-dev" | "ui-ux" | "cms-builds";
  index: string;
  badge: string;
  title: string;
  summary: string;
  watermark: string;
  pills: string[];
  solidColor: string;
  accent: string;
  accentSecondary: string;
}

export interface ProofPlatform {
  name: string;
  rating: string;
  label: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    word: "designs",
    lead: "User-focused UI/UX that improves usability and leaves a lasting impression.",
    accent: "#2a3cff",
    accentSecondary: "#6f7cff",
  },
  {
    word: "websites",
    lead: "Fast, scalable WordPress, PHP and JavaScript builds that turn visitors into customers.",
    accent: "#0a8f7a",
    accentSecondary: "#2ec4a6",
  },
  {
    word: "apps",
    lead: "Android and iOS apps people open every day, from first sketch to store launch.",
    accent: "#6c2aff",
    accentSecondary: "#a155ff",
  },
];

export const HERO_EXPERTISE: HeroExpertise[] = [
  {
    id: "web-dev",
    index: "01",
    badge: "Engineering",
    title: "Web development",
    summary: "Fast, scalable architectures engineered to convert.",
    watermark: "WEB",
    pills: ["WordPress", "PHP", "React JS"],
    solidColor: "#2a3cff",
    accent: "#2a3cff",
    accentSecondary: "#8f9bff",
  },
  {
    id: "app-dev",
    index: "02",
    badge: "Mobile",
    title: "App development",
    summary: "Fluid iOS and Android products built for daily use.",
    watermark: "APP",
    pills: ["Android", "iOS", "React Native"],
    solidColor: "#6c2aff",
    accent: "#6c2aff",
    accentSecondary: "#b197ff",
  },
  {
    id: "ui-ux",
    index: "03",
    badge: "Product",
    title: "UI/UX design",
    summary: "Human-centered interfaces and modular design systems.",
    watermark: "UI/UX",
    pills: ["Figma", "Design Systems", "Prototyping"],
    solidColor: "#0a8f7a",
    accent: "#0a8f7a",
    accentSecondary: "#6fe0c5",
  },
  {
    id: "cms-builds",
    index: "04",
    badge: "Platforms",
    title: "CMS builds",
    summary: "Visual-first storefronts and effortless editorial control.",
    watermark: "CMS",
    pills: ["Webflow", "Shopify", "Custom CMS"],
    solidColor: "#d96b27",
    accent: "#d96b27",
    accentSecondary: "#ffd08a",
  },
];

export const PROOF_PLATFORMS: ProofPlatform[] = [
  { name: "Clutch", rating: "★★★★★", label: "5 star" },
  { name: "Upwork", rating: "★★★★★", label: "5 star" },
  { name: "PeoplePerHour", rating: "★★★★★", label: "5 star" },
  { name: "SelectedFirms", rating: "★★★★★", label: "5 star" },
];
