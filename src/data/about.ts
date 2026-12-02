import type { WorkflowStep } from "@/data/process";
import type { AchievementStat } from "@/data/testimonials";

export interface WhyChoosePillar {
  index: string;
  icon:
    | "users"
    | "layers"
    | "sparkles"
    | "clock"
    | "award"
    | "trending"
    | "shield"
    | "wallet"
    | "lifebuoy";
  title: string;
  description: string;
  accent: string;
}

export interface TimelineMilestone {
  year: string;
  description: string;
}

export const ABOUT_HERO = {
  eyebrow: "Company",
  topLine: "About",
  bottomLine: "us",
  lead: "CoderKube Technologies, headquartered in Surat, Gujarat, is a distinguished IT services company with over 10 years of proven expertise in delivering top-tier solutions to global clients.",
  capabilities: [
    "Web design",
    "Web development",
    "Android app development",
    "iPhone app development",
    "Cloud services",
    "Digital marketing",
    "SEO",
    "Quality assurance",
    "Support & maintenance",
  ],
};

export const ABOUT_STATS: AchievementStat[] = [
  {
    index: "01",
    tag: "Delivery",
    target: 4000,
    suffix: "+",
    label: "Projects completed",
    detail: "Across startups & enterprises",
    accent: "#2a3cff",
  },
  {
    index: "02",
    tag: "Trust",
    target: 2500,
    suffix: "+",
    label: "Satisfied clients",
    detail: "Worldwide partnerships",
    accent: "#d96b27",
  },
  {
    index: "03",
    tag: "Team",
    target: 75,
    suffix: "+",
    label: "Skilled professionals",
    detail: "Design, engineering & QA",
    accent: "#0a8f7a",
  },
  {
    index: "04",
    tag: "Heritage",
    target: 10,
    suffix: "+",
    label: "Years of expertise",
    detail: "Established in Surat since 2015",
    accent: "#6c2aff",
  },
];

export const ABOUT_SECOND_STORY = {
  eyebrow: "Our approach",
  statement:
    "We use the latest technologies and frameworks, work closely with clients to understand their unique needs, and tailor every solution. Our support and maintenance keep websites and apps up to date and performing at their best.",
};

export const ABOUT_MILESTONES: TimelineMilestone[] = [
  {
    year: "2015",
    description: "Founded in Surat with a focus on clean digital craft.",
  },
  {
    year: "2019",
    description: "Top Developer Award from Clutch, a top B2B portal in IT development.",
  },
  {
    year: "Today",
    description: "4,000+ projects delivered for 2,500+ clients by a team of 75+.",
  },
];

export const VISION_AND_MISSION = [
  {
    key: "vision",
    index: "01",
    label: "Our Vision",
    statement:
      "To be a globally recognized leader in IT services, renowned for delivering innovative and high-quality solutions that drive business success in a rapidly evolving digital world.",
    accent: "#6f7cff",
  },
  {
    key: "mission",
    index: "02",
    label: "Our Mission",
    statement:
      "To provide best-in-class IT services by utilizing advanced technologies, working closely with clients to develop tailored solutions, and offering exceptional support and maintenance to keep digital assets performing.",
    accent: "#0a8f7a",
  },
] as const;

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    index: "01",
    icon: "users",
    title: "Client-Centric Approach",
    description:
      "Your vision is our priority. We invest time upfront to understand your business, goals, and audience with transparent communication throughout.",
    accent: "#2a3cff",
  },
  {
    index: "02",
    icon: "layers",
    title: "Comprehensive In-House Expertise",
    description:
      "True end-to-end delivery under one roof—from UI/UX design and engineering to deployment, QA, and ongoing digital marketing.",
    accent: "#5b2aff",
  },
  {
    index: "03",
    icon: "sparkles",
    title: "Commitment to Quality & Innovation",
    description:
      "Solutions crafted to be visually compelling, scalable, and secure using modern architectures and engineering best practices.",
    accent: "#0a8f7a",
  },
  {
    index: "04",
    icon: "clock",
    title: "Reliability and Timely Delivery",
    description:
      "Disciplined project methodologies ensure clean builds arrive on schedule and within budget without compromising craft.",
    accent: "#d9822b",
  },
  {
    index: "05",
    icon: "award",
    title: "Passionate and Skilled Team",
    description:
      "Over 75 designers, engineers, QA specialists, and strategists dedicated to helping your product stand out.",
    accent: "#2a3cff",
  },
  {
    index: "06",
    icon: "trending",
    title: "Results-Driven Digital Marketing",
    description:
      "Data-led SEO, PPC, social, and content campaigns designed to amplify visibility, qualified traffic, and conversions.",
    accent: "#5b2aff",
  },
  {
    index: "07",
    icon: "shield",
    title: "Proven Track Record",
    description:
      "More than 4,000+ shipped builds and over 10 years of proven delivery across startups, agencies, and enterprises.",
    accent: "#0a8f7a",
  },
  {
    index: "08",
    icon: "wallet",
    title: "Affordable & Cost-Effective",
    description:
      "Enterprise quality at transparent pricing focused on delivering lasting return on your technology investment.",
    accent: "#d9822b",
  },
  {
    index: "09",
    icon: "lifebuoy",
    title: "Dedicated Support & Maintenance",
    description:
      "Our partnership continues long after launch—keeping your digital products fast, secure, updated, and growing.",
    accent: "#2a3cff",
  },
];

export const COMPANY_BROCHURE = {
  eyebrow: "Brochure",
  title:
    "A reputed web and mobile application development company with over 10 years of industry experience, headquartered in Surat, Gujarat, India.",
  ctaLabel: "Download brochure",
};

export const ABOUT_WAY_WE_WORK: WorkflowStep[] = [
  {
    id: "client-first",
    index: "01",
    eyebrow: "Principle 01",
    title: "Client-First Approach",
    description:
      "From the first conversation to final launch, your business goals shape every design and engineering choice we make.",
    accent: "#2a3cff",
  },
  {
    id: "agile-collab",
    index: "02",
    eyebrow: "Principle 02",
    title: "Agile & Collaborative Process",
    description:
      "Rapid sprint cycles and continuous feedback keep you informed at every milestone without bottlenecks.",
    accent: "#5b2aff",
  },
  {
    id: "tech-innovation",
    index: "03",
    eyebrow: "Principle 03",
    title: "Tech-Driven Innovation",
    description:
      "From modern web platforms to native mobile apps and UI/UX systems, we choose smart stacks built to last.",
    accent: "#0a8f7a",
  },
  {
    id: "quality-standard",
    index: "04",
    eyebrow: "Principle 04",
    title: "Quality Without Compromise",
    description:
      "Multiple rounds of QA testing, performance checks, and peer reviews because reliability is never optional.",
    accent: "#d9822b",
  },
  {
    id: "long-term",
    index: "05",
    eyebrow: "Principle 05",
    title: "Long-Term Partnerships",
    description:
      "Ongoing maintenance, security care, and technical guidance to help your digital assets keep scaling smoothly.",
    accent: "#2a3cff",
  },
];
