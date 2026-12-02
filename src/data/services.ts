export interface ServiceSkillDetail {
  name: string;
  summary: string;
  deliverable: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  timeline: string;
  bestFor: string;
  skills: string[];
  skillDetails: Record<string, { summary: string; deliverable: string }>;
  accent: string;
  ghost: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "wordpress",
    index: "01",
    title: "WordPress development",
    description: "Custom WordPress solutions to power your online presence.",
    timeline: "2 – 6 weeks",
    bestFor: "Marketing sites, publishers & WooCommerce",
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
    skillDetails: {
      "Theme development": {
        summary: "Bespoke, lightweight themes built from scratch around your brand.",
        deliverable: "Clean PHP/block theme + Figma parity",
      },
      "Template websites": {
        summary: "Rapid launch setups tailored cleanly to your visual identity.",
        deliverable: "Launch-ready site in days",
      },
      "E-commerce websites": {
        summary: "High-converting WooCommerce stores with smooth checkout flows.",
        deliverable: "Storefront, payments & tax/shipping setup",
      },
      "Plugin development": {
        summary: "Custom WordPress plugins for workflows off-the-shelf tools miss.",
        deliverable: "Modular, update-safe custom plugin",
      },
      "Custom solutions": {
        summary: "CRM sync, booking engines, portals, and bespoke post architectures.",
        deliverable: "Tailored integrations & admin workflows",
      },
      "Multisite setup": {
        summary: "Centralized multi-brand or multi-region networks under one roof.",
        deliverable: "Mapped domains & role permissions",
      },
      "Gutenberg blocks": {
        summary: "Reusable visual editor blocks so your team publishes without code.",
        deliverable: "Custom block library & style controls",
      },
      "Security & maintenance": {
        summary: "Proactive hardening, automated backups, and safe core/plugin updates.",
        deliverable: "24/7 uptime checks & monthly care",
      },
      "Migration services": {
        summary: "Zero-downtime moves from legacy sites with SEO redirects intact.",
        deliverable: "Full URL redirect map & QA pass",
      },
      "Page builders": {
        summary: "Clean Elementor, Bricks, or ACF-powered layouts anyone can edit.",
        deliverable: "Component templates & editor guide",
      },
      "Site speed optimization": {
        summary: "Core Web Vitals tuning, asset splitting, caching, and database cleanup.",
        deliverable: "90+ PageSpeed & sub-second loads",
      },
    },
    accent: "#2a3cff",
    ghost: "WP",
  },
  {
    id: "php",
    index: "02",
    title: "PHP development",
    description: "Secure, scalable back ends and web applications built on PHP.",
    timeline: "4 – 10 weeks",
    bestFor: "SaaS platforms, portals & API backends",
    skills: [
      "Laravel apps",
      "Custom CMS",
      "REST APIs",
      "Third-party integrations",
      "Legacy upgrades",
    ],
    skillDetails: {
      "Laravel apps": {
        summary: "Structured, testable MVC applications built on modern Laravel.",
        deliverable: "Auth, queues, dashboards & DB schema",
      },
      "Custom CMS": {
        summary: "Purpose-built admin panels designed around your exact operations.",
        deliverable: "Role-based portal & audit logs",
      },
      "REST APIs": {
        summary: "Fast, documented JSON endpoints powering web and mobile clients.",
        deliverable: "Versioned API + OpenAPI docs",
      },
      "Third-party integrations": {
        summary: "Reliable connections to Stripe, CRMs, ERPs, and shipping providers.",
        deliverable: "Webhook handlers & retry queues",
      },
      "Legacy upgrades": {
        summary: "Safe PHP 8+ upgrades, refactoring, and security patching.",
        deliverable: "Modernized codebase & zero data loss",
      },
    },
    accent: "#0a8f7a",
    ghost: "PHP",
  },
  {
    id: "javascript",
    index: "03",
    title: "JS development",
    description:
      "Fast, interactive interfaces and server code in modern JavaScript.",
    timeline: "3 – 8 weeks",
    bestFor: "Interactive web apps & high-speed sites",
    skills: [
      "React JS",
      "Node JS",
      "Next JS",
      "Single-page apps",
      "Real-time features",
    ],
    skillDetails: {
      "React JS": {
        summary: "Reusable component architectures with crisp state and UI responsiveness.",
        deliverable: "Modular TypeScript React UI",
      },
      "Node JS": {
        summary: "Scalable event-driven APIs, microservices, and background workers.",
        deliverable: "High-throughput Node services",
      },
      "Next JS": {
        summary: "SSR & static-first React apps engineered for SEO and speed.",
        deliverable: "App Router build & Core Web Vitals",
      },
      "Single-page apps": {
        summary: "Fluid multi-view dashboards and tools with instant client transitions.",
        deliverable: "Interactive SPA with role-based routes",
      },
      "Real-time features": {
        summary: "Live notifications, collaborative states, and WebSocket feeds.",
        deliverable: "Low-latency live sync layer",
      },
    },
    accent: "#d9822b",
    ghost: "JS",
  },
  {
    id: "mobile",
    index: "04",
    title: "Mobile app development",
    description:
      "Android and iOS apps designed around how people actually use them.",
    timeline: "6 – 12 weeks",
    bestFor: "Consumer apps, marketplaces & on-demand",
    skills: [
      "Android",
      "iOS",
      "Cross-platform",
      "App UI/UX",
      "Store launch & support",
    ],
    skillDetails: {
      Android: {
        summary: "Polished Android builds optimized across devices and screen sizes.",
        deliverable: "Play Store ready APK / AAB",
      },
      iOS: {
        summary: "Fluid iPhone & iPad experiences adhering to Apple HIG standards.",
        deliverable: "TestFlight & App Store submission",
      },
      "Cross-platform": {
        summary: "Shared React Native codebase shipping simultaneously to iOS & Android.",
        deliverable: "Single codebase, native performance",
      },
      "App UI/UX": {
        summary: "Thumb-friendly flows, gesture polish, and offline-first edge states.",
        deliverable: "Interactive mobile Figma prototype",
      },
      "Store launch & support": {
        summary: "Store listing compliance, analytics, crash monitoring, and updates.",
        deliverable: "Approved store release & care plan",
      },
    },
    accent: "#7a2aff",
    ghost: "APP",
  },
  {
    id: "webflow",
    index: "05",
    title: "WebFlow development",
    description:
      "Visual-first websites with clean code and editable content.",
    timeline: "2 – 5 weeks",
    bestFor: "Startups, B2B brands & marketing teams",
    skills: [
      "Custom Webflow builds",
      "CMS setup",
      "Animations",
      "Figma to Webflow",
      "Training & handover",
    ],
    skillDetails: {
      "Custom Webflow builds": {
        summary: "Client-first class systems with clean semantic structure and fast loads.",
        deliverable: "Scalable Webflow site & style guide",
      },
      "CMS setup": {
        summary: "Structured collections for blogs, case studies, jobs, and landing pages.",
        deliverable: "Dynamic CMS templates & filters",
      },
      Animations: {
        summary: "Scroll choreography and micro-interactions tuned for 60fps smoothness.",
        deliverable: "GSAP / Webflow motion system",
      },
      "Figma to Webflow": {
        summary: "Pixel-accurate conversion with responsive breakpoints across devices.",
        deliverable: "Desktop, tablet & mobile parity",
      },
      "Training & handover": {
        summary: "Recorded walkthroughs and clean editor docs so your team ships freely.",
        deliverable: "Loom guide + live handover session",
      },
    },
    accent: "#e0457b",
    ghost: "WF",
  },
];
