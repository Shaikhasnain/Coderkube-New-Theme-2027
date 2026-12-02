export interface AchievementStat {
  index: string;
  tag: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
  accent: string;
}

export interface TestimonialItem {
  excerpt: string;
  quote: string;
  author: string;
  position: string;
  company: string;
  role: string;
  rating: string;
  colorStart: string;
  colorEnd: string;
  initial: string;
}

export interface ClutchReview {
  score: string;
  stars: string;
  quote: string;
  author: string;
  badge: string;
}

export interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export const ABOUT_STATEMENT =
  "At CoderKube, we’re more than just a service provider, we’re your dedicated partner in bringing your digital visions to life. Specializing in web development, app development, and web design, we create state-of-the-art solutions that align with your goals.";

export const ACHIEVEMENT_STATEMENT =
  "We are proud to be featured on one of the top B2B portals in IT development, renowned for our strong client reputation. In 2019, we received the Top Developer Award from Clutch, reflecting our commitment to excellence and client success.";

export const ACHIEVEMENT_STATS: AchievementStat[] = [
  {
    index: "01",
    tag: "Delivery",
    target: 4000,
    suffix: "+",
    label: "Projects done",
    detail: "Web, mobile & e-commerce launches",
    accent: "#2a3cff",
  },
  {
    index: "02",
    tag: "Fuel",
    target: 50,
    suffix: "K+",
    label: "Cups of coffee",
    detail: "Powering late-night sprints since 2015",
    accent: "#d96b27",
  },
  {
    index: "03",
    tag: "Trust",
    target: 2500,
    suffix: "+",
    label: "Satisfied clients",
    detail: "Long-term partners across 25+ countries",
    accent: "#0a8f7a",
  },
  {
    index: "04",
    tag: "Team",
    target: 75,
    suffix: "+",
    label: "Working strength",
    detail: "Designers, engineers & QA specialists",
    accent: "#6c2aff",
  },
];

export const ACHIEVEMENT_HIGHLIGHTS = [
  "Clutch Top Developer 2019",
  "4.9 ★ Verified Rating",
  "Trusted Since 2015",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    excerpt:
      "Polite, friendly, very helpful, and super professional—they handle every IT need without hesitation.",
    quote:
      "I started working with them a few months ago and can say that they are truly fantastic at their job. They are polite, friendly, very helpful and super professional. They are always able to please my IT needs and I can recommend them without hesitation. Thank you again for your great work and looking forward to future projects with you.",
    author: "Manuel Roessler",
    position: "Project Lead",
    company: "Verified Client",
    role: "Project Lead · Verified Client",
    rating: "5.0",
    colorStart: "#2a3cff",
    colorEnd: "#8f9bff",
    initial: "M",
  },
  {
    excerpt:
      "Their customer service and availability are fantastic. We highly recommend working with them.",
    quote:
      "Their customer service and availability are fantastic. We highly recommend working with them.",
    author: "Sarah Mitchell",
    position: "Director",
    company: "Marketing & Advertising Firm",
    role: "Director · Marketing & Advertising Firm",
    rating: "5.0",
    colorStart: "#5b2aff",
    colorEnd: "#ff7ab8",
    initial: "S",
  },
  {
    excerpt:
      "Able to tackle any size of IT problem quickly, reliably, and with complete ease.",
    quote:
      "The company is able to tackle any size of IT problem with ease and quickly.",
    author: "James Carter",
    position: "Owner",
    company: "Centurion Firearms L.L.C",
    role: "Owner · Centurion Firearms L.L.C",
    rating: "5.0",
    colorStart: "#0a8f7a",
    colorEnd: "#2a3cff",
    initial: "J",
  },
  {
    excerpt:
      "Their quick response, timeline discipline, and technical depth on tough issues is impressive.",
    quote:
      "Their quick response, timeline, and knowledge of issues that I have is impressive.",
    author: "David Kim",
    position: "Founder & Owner",
    company: "MythWeb Designs",
    role: "Founder & Owner · MythWeb Designs",
    rating: "5.0",
    colorStart: "#d9822b",
    colorEnd: "#f5a623",
    initial: "D",
  },
  {
    excerpt:
      "They consistently deliver what we ask for, and our product growth keeps accelerating with every sprint.",
    quote:
      "They always do what we ask them to do and the success happens as the partnership progresses.",
    author: "Rachel Green",
    position: "Managing Partner",
    company: "Web Design Company",
    role: "Managing Partner · Web Design Company",
    rating: "4.8",
    colorStart: "#6c2aff",
    colorEnd: "#9b6dff",
    initial: "R",
  },
  {
    excerpt:
      "From Figma handoff to full-stack deployment, communication remained clear and launches shipped right on time.",
    quote:
      "Working alongside CoderKube felt like having an in-house engineering pod—reliable timelines, clean code, and zero surprises at launch.",
    author: "Liam Foster",
    position: "Head of Product",
    company: "Northstar Commerce",
    role: "Head of Product · Northstar Commerce",
    rating: "5.0",
    colorStart: "#2a3cff",
    colorEnd: "#0a8f7a",
    initial: "L",
  },
];

export const MARQUEE_STATEMENT_ITEMS = [
  { text: "Reliable partners", outlined: false },
  { text: "in your digital journey", outlined: true },
  { text: "Transforming ideas", outlined: false },
  { text: "into digital success", outlined: true },
];

export const MARQUEE_TECH_ITEMS = [
  "WordPress",
  "PHP",
  "React JS",
  "Node JS",
  "Android",
  "iOS",
  "Webflow",
  "Shopify",
  "Laravel",
  "UI/UX design",
];

export const CLUTCH_REVIEWS: ClutchReview[] = [
  {
    score: "5.0",
    stars: "★★★★★",
    quote:
      "Their quick response, timeline, and knowledge of issues that I have is impressive.",
    author: "Owner, MythWeb Designs",
    badge: "Verified review",
  },
  {
    score: "5.0",
    stars: "★★★★★",
    quote:
      "The company is able to tackle any sizes I.T problem with ease and quickly.",
    author: "Owner, Centurion Firearms L.L.C",
    badge: "Verified review",
  },
  {
    score: "5.0",
    stars: "★★★★★",
    quote:
      "Their customer service and availability are fantastic. We highly recommend working with them.",
    author: "Director, Marketing & Advertising Firm",
    badge: "Verified review",
  },
  {
    score: "4.0",
    stars: "★★★★☆",
    quote:
      "They always do what we ask them to do and the success happens as the partnership progresses.",
    author: "Owner, Web Design Company",
    badge: "Verified review",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-0",
    index: "01",
    question: "Who do we work with?",
    answer:
      "Startups, agencies and growing businesses that want a development partner who ships. You bring the idea; we handle design, code and launch.",
  },
  {
    id: "faq-1",
    index: "02",
    question: "What is our tech stack?",
    answer:
      "WordPress, PHP, JavaScript (React and Node), Webflow, and Android and iOS apps. We pick what fits your goals, not what is trendy.",
  },
  {
    id: "faq-2",
    index: "03",
    question: "Do we migrate websites?",
    answer:
      "Yes. We move sites from older platforms to WordPress or Webflow while keeping your content, URLs and search rankings intact.",
  },
  {
    id: "faq-3",
    index: "04",
    question: "Do we offer website maintenance?",
    answer:
      "Yes. After launch we handle security updates, backups and speed checks so your site stays fast and safe.",
  },
  {
    id: "faq-4",
    index: "05",
    question: "Do we offer a free consultation?",
    answer:
      "Yes. Tell us about your project and we will book a free call to talk through options and rough timelines.",
  },
];

