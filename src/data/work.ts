export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
  href: string;
  previewType: "phone" | "laptop";
  previewLabel: string;
  previewHeadline?: string;
}

export const WORK_PROJECTS: ProjectItem[] = [
  {
    id: "lynk",
    category: "Taxi driver app",
    title: "Lynk",
    description:
      "An all-in-one app for taxi drivers to unlock earning opportunities and manage their day, with secure transactions and premium support.",
    tags: ["Android/iOS", "Node JS", "React JS", "WordPress"],
    color: "#f5b400",
    href: "#contact",
    previewType: "phone",
    previewLabel: "Lynk",
    previewHeadline: "One app.\nThousands of passengers.",
  },
  {
    id: "acai-amsterdam",
    category: "E-commerce store",
    title: "Acai Amsterdam",
    description:
      "A health food store for premium superfruits and supplements, with direct ordering and delivery across the Netherlands.",
    tags: ["Shopify"],
    color: "#1a1a22",
    href: "#contact",
    previewType: "laptop",
    previewLabel: "Acai",
  },
  {
    id: "heu",
    category: "Rewards app",
    title: "Heu",
    description:
      "A smart discount app that helps users manage credit cards, loyalty cards and exclusive deals, with location-based alerts.",
    tags: ["Android/iOS", "PHP", "UI/UX Design"],
    color: "#1c3bff",
    href: "#contact",
    previewType: "phone",
    previewLabel: "Heu",
    previewHeadline: "Discover exclusive deals here",
  },
  {
    id: "peeq",
    category: "Coaching platform",
    title: "PEEQ",
    description:
      "A Laravel-based platform where professionals build emotional intelligence, with interactive coaching tools and a like-minded community.",
    tags: ["Android/iOS", "PHP", "UI/UX Design"],
    color: "#3a2a6b",
    href: "#contact",
    previewType: "laptop",
    previewLabel: "PEEQ",
  },
];

