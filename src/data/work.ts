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

export type PortfolioCategory =
  | "Mobile App"
  | "E-Commerce"
  | "Web Platform"
  | "WordPress"
  | "UI/UX Design";

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  year: string;
  highlight: string;
  description: string;
  challenge: string;
  solution: string;
  metrics: string[];
  tags: string[];
  color: string;
  accent: string;
  visualVariant: "phone" | "laptop" | "editorial" | "commerce";
  headline: string;
}

export interface PortfolioSnapshot {
  id: string;
  title: string;
  tag: string;
  bg: string;
  fg: string;
  stat: string;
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
    href: "/portfolio",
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
    href: "/portfolio",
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
    href: "/portfolio",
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
    href: "/portfolio",
    previewType: "laptop",
    previewLabel: "PEEQ",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "lynk",
    index: "01",
    title: "Lynk",
    client: "Lynk Mobility",
    category: "Mobile App",
    year: "2025",
    highlight: "Real-time dispatch",
    description:
      "An all-in-one mobile ecosystem helping taxi drivers accept rides seamlessly, track daily earnings, and settle instant payouts.",
    challenge:
      "Legacy driver dispatch suffered from battery drain, dropped WebSocket updates in dense areas, and slow fare reconciliation.",
    solution:
      "Engineered lightweight cross-platform native apps backed by event-driven Node JS dispatch queues and instant Stripe payouts.",
    metrics: ["40% faster ride dispatch", "99.95% uptime SLA", "4.8★ driver rating"],
    tags: ["Android/iOS", "Node JS", "React JS", "WordPress"],
    color: "#f5b400",
    accent: "#0d1030",
    visualVariant: "phone",
    headline: "One app.\nThousands of rides.",
  },
  {
    id: "acai-amsterdam",
    index: "02",
    title: "Acai Amsterdam",
    client: "Acai Amsterdam",
    category: "E-Commerce",
    year: "2025",
    highlight: "Nationwide delivery",
    description:
      "A high-converting Dutch superfruits and supplements storefront with subscription bundles and chilled delivery scheduling.",
    challenge:
      "Needed fast mobile browsing with complex chilled-delivery zip-code windows and recurring subscription tiers.",
    solution:
      "Built a custom Shopify headless-ready theme with postcode delivery validation, bundle builders, and streamlined 2-step checkout.",
    metrics: ["+62% subscription retention", "0.9s LCP load", "+38% conversion lift"],
    tags: ["Shopify", "Liquid", "UI/UX Design"],
    color: "#1a1a22",
    accent: "#8f9bff",
    visualVariant: "commerce",
    headline: "Pure Amazonian\nSuperfruits.",
  },
  {
    id: "heu",
    index: "03",
    title: "Heu",
    client: "Heu Rewards",
    category: "Mobile App",
    year: "2024",
    highlight: "Geo-fenced alerts",
    description:
      "Smart rewards wallet unifying credit cards, retail memberships, and real-time merchant offers triggered near partner locations.",
    challenge:
      "Aggregating diverse card perks while keeping geofenced push alerts responsive without draining battery.",
    solution:
      "Designed an intuitive card-deck wallet interface powered by a lean PHP API engine and low-power geofence indexing.",
    metrics: ["120K+ active wallets", "3.2x offer redemption", "Sub-200ms API"],
    tags: ["Android/iOS", "PHP", "UI/UX Design"],
    color: "#1c3bff",
    accent: "#ffffff",
    visualVariant: "phone",
    headline: "Discover exclusive\ndeals nearby.",
  },
  {
    id: "peeq",
    index: "04",
    title: "PEEQ",
    client: "PEEQ Leadership",
    category: "Web Platform",
    year: "2025",
    highlight: "Interactive LMS",
    description:
      "A Laravel learning and coaching suite empowering executive teams to practice emotional intelligence through live cohorts.",
    challenge:
      "Static PDF coaching courses lacked engagement and made mentor feedback across global cohorts difficult to track.",
    solution:
      "Built custom Laravel workspaces with interactive reflection cards, progress analytics, and companion iOS/Android check-ins.",
    metrics: ["86% cohort completion", "25+ enterprise teams", "Laravel + React"],
    tags: ["PHP", "Laravel", "UI/UX Design", "Android/iOS"],
    color: "#3a2a6b",
    accent: "#b4bcff",
    visualVariant: "laptop",
    headline: "Emotional IQ\nat Enterprise Scale.",
  },
  {
    id: "konnectfully",
    index: "05",
    title: "KonnectFully",
    client: "KonnectFully",
    category: "Web Platform",
    year: "2024",
    highlight: "B2B SaaS portal",
    description:
      "Multi-role collaboration platform streamlining client onboarding, project workspaces, and automated billing milestones.",
    challenge:
      "Scattered spreadsheets and email threads delayed agency handoffs and obscured recurring project retainers.",
    solution:
      "Architected a unified Next JS + Node portal featuring role-based dashboards, document approvals, and live audit trails.",
    metrics: ["5x faster onboarding", "Single portal hub", "WCAG AA compliant"],
    tags: ["Next JS", "React JS", "Node JS"],
    color: "#0a8f7a",
    accent: "#ffffff",
    visualVariant: "laptop",
    headline: "Connected client\nworkspaces.",
  },
  {
    id: "diamond-emporium",
    index: "06",
    title: "Diamond Emporium",
    client: "Diamond Emporium AU",
    category: "E-Commerce",
    year: "2024",
    highlight: "Custom ring builder",
    description:
      "Luxury bespoke jewellery catalog featuring live stone filtering, 360° previews, and private showroom booking.",
    challenge:
      "Rendering thousands of GIA-certified stone combinations without slowing mobile catalog filtering.",
    solution:
      "Built an indexed search layer paired with clean editorial product galleries and instant appointment scheduling.",
    metrics: ["98/100 mobile speed", "+44% showroom leads", "Luxury UX"],
    tags: ["WordPress", "WooCommerce", "UI/UX Design"],
    color: "#2a3cff",
    accent: "#e2e5ff",
    visualVariant: "commerce",
    headline: "Bespoke craft.\nRefined commerce.",
  },
  {
    id: "doran-estates",
    index: "07",
    title: "Doran Estates",
    client: "Doran Property Group",
    category: "WordPress",
    year: "2024",
    highlight: "MLS listing sync",
    description:
      "High-speed regional property showcase built on custom Gutenberg blocks with automated MLS property sync and map search.",
    challenge:
      "Outdated legacy theme suffered slow LCP scores and required developer intervention for every landing page tweak.",
    solution:
      "Migrated zero-downtime to a bespoke modular block theme, keeping all historic SEO URLs intact while tripling speed.",
    metrics: ["94 PageSpeed score", "Zero traffic drop", "Self-serve blocks"],
    tags: ["WordPress", "PHP", "SEO"],
    color: "#d9822b",
    accent: "#0d1030",
    visualVariant: "editorial",
    headline: "Editorial property\ndiscovery.",
  },
  {
    id: "fortress-learning",
    index: "08",
    title: "Fortress Learning",
    client: "Fortress Australia",
    category: "UI/UX Design",
    year: "2025",
    highlight: "Design system",
    description:
      "Complete design system overhaul and student enrollment funnel engineered to make vocational qualifications effortless to navigate.",
    challenge:
      "Dense regulatory course text confused prospective learners and caused high enrollment form abandonment.",
    solution:
      "Re-architected information hierarchy into guided qualification pathways, interactive fee calculators, and clean components.",
    metrics: ["+52% enrollment clicks", "48 modular blocks", "Clear course finder"],
    tags: ["UI/UX Design", "Figma", "WordPress"],
    color: "#5b2aff",
    accent: "#e2e5ff",
    visualVariant: "editorial",
    headline: "Clarity-first\neducation flows.",
  },
];

export const PORTFOLIO_CATEGORIES: {
  id: "All" | PortfolioCategory;
  label: string;
}[] = [
  { id: "All", label: "All" },
  { id: "Mobile App", label: "Mobile App" },
  { id: "E-Commerce", label: "E-Commerce" },
  { id: "Web Platform", label: "Web Platform" },
  { id: "WordPress", label: "WordPress" },
  { id: "UI/UX Design", label: "UI/UX Design" },
];

export const PORTFOLIO_SNAPSHOTS: PortfolioSnapshot[] = [
  {
    id: "snap-1",
    title: "Component Token Systems",
    tag: "Design UI",
    bg: "#0a0c1e",
    fg: "#eceeff",
    stat: "48 tokens",
  },
  {
    id: "snap-2",
    title: "Mobile Gesture Flows",
    tag: "iOS & Android",
    bg: "#2a3cff",
    fg: "#ffffff",
    stat: "60fps",
  },
  {
    id: "snap-3",
    title: "Checkout Conversion UX",
    tag: "E-Commerce",
    bg: "#e2e5ff",
    fg: "#0d1030",
    stat: "+38% lift",
  },
  {
    id: "snap-4",
    title: "Block Theme Speed",
    tag: "WordPress",
    bg: "#0a8f7a",
    fg: "#ffffff",
    stat: "94 CWV",
  },
];
