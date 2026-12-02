export interface WorkflowStep {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
}

export const HOW_WE_WORK_STEPS: WorkflowStep[] = [
  {
    id: "discovery",
    index: "01",
    eyebrow: "Discovery",
    title: "We figure out exactly what you need.",
    description:
      "Brief-led alignment for fast launches or deep strategy for bespoke builds. Either way, we don't start designing until we understand your business, audience, and goals.",
    accent: "#2a3cff",
  },
  {
    id: "exploration",
    index: "02",
    eyebrow: "Exploration",
    title: "We move fast. With more options.",
    description:
      "Mood-boards, copy directions, and layout concepts. Modern tooling lets us explore directions in days, not weeks—giving you sharper clarity from the start.",
    accent: "#5b2aff",
  },
  {
    id: "refinement",
    index: "03",
    eyebrow: "Refinement",
    title: "Designers take it from concept to great.",
    description:
      "Early concepts become refined visual craft. Our designers shape every interaction around your brand identity, accessibility, and user conversion.",
    accent: "#0a8f7a",
  },
  {
    id: "build",
    index: "04",
    eyebrow: "Build",
    title: "Engineered on a modern stack.",
    description:
      "Next.js, React, WordPress, PHP/Laravel, or mobile builds. Production-grade code, sub-second loads, responsive across devices, and SEO-ready.",
    accent: "#d9822b",
  },
  {
    id: "launch",
    index: "05",
    eyebrow: "Launch + Support",
    title: "We ship, then we stick around.",
    description:
      "Domain, hosting, QA, and analytics all wired up cleanly. Backed by post-launch monitoring and optional ongoing care whenever your team needs it.",
    accent: "#2a3cff",
  },
];
