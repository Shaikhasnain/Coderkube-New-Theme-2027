export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
  accent: string;
  ghost: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "wordpress",
    index: "01",
    title: "WordPress development",
    description: "Custom WordPress solutions to power your online presence.",
    skills: [
      "Theme development",
      "Template websites",
      "E-commerce websites",
      "Plugin development",
      "Custom solutions",
      "Multisite setup",
      "Gutenberg blocks",
      "Security & maintenance",
      "Migration services",
      "Page builders",
      "Site speed optimization",
    ],
    accent: "#2a3cff",
    ghost: "WP",
  },
  {
    id: "php",
    index: "02",
    title: "PHP development",
    description: "Secure, scalable back ends and web applications built on PHP.",
    skills: [
      "Laravel apps",
      "Custom CMS",
      "REST APIs",
      "Third-party integrations",
      "Legacy upgrades",
    ],
    accent: "#0a8f7a",
    ghost: "PHP",
  },
  {
    id: "javascript",
    index: "03",
    title: "JS development",
    description:
      "Fast, interactive interfaces and server code in modern JavaScript.",
    skills: [
      "React JS",
      "Node JS",
      "Next JS",
      "Single-page apps",
      "Real-time features",
    ],
    accent: "#d9822b",
    ghost: "JS",
  },
  {
    id: "mobile",
    index: "04",
    title: "Mobile app development",
    description:
      "Android and iOS apps designed around how people actually use them.",
    skills: [
      "Android",
      "iOS",
      "Cross-platform",
      "App UI/UX",
      "Store launch & support",
    ],
    accent: "#7a2aff",
    ghost: "APP",
  },
  {
    id: "webflow",
    index: "05",
    title: "WebFlow development",
    description:
      "Visual-first websites with clean code and editable content.",
    skills: [
      "Custom Webflow builds",
      "CMS setup",
      "Animations",
      "Figma to Webflow",
      "Training & handover",
    ],
    accent: "#e0457b",
    ghost: "WF",
  },
];

