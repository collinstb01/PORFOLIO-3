/**
 * Everything you are likely to change on the portfolio and the /links page.
 * A link set to null is simply not shown.
 */

export type StrategyProject = {
  title: string;
  /** What the business needed, and what you did. */
  summary: string;
  /** Only results the client has confirmed and agreed to share. */
  outcome?: string;
  href?: string;
};

/** Calendar or WhatsApp link for booking a conversation. */
export const bookingUrl: string | null =
  "https://calendly.com/collins-presency/30min";

export const course = {
  intro: "We're building The Scale Room",
  title: "A community for business owners who want to grow and scale",
  description: "With a course, guides and an execution plan.",
  /** The results members want. Shown as small stickers. */
  topics: ["Get more customers", "Ads that sell", "Repeat buyers"],
  status: "Coming in 2027",
  /** The Scale Room signup page. Use the full link: the short one drops the source. */
  signupUrl:
    "https://thescaleroom.presency.co/c/7lywDge78r9aUmD9q0G_QuttGrKal9N8?pc=7lywDge78r9aUmD9q0G_QuttGrKal9N8" as string | null,
};

export const presency = {
  title: "Presency",
  description:
    "Sales, payments, stock and customers in one place for small businesses.",
  href: "https://presency.co",
};

export const schools = {
  title: "Presency Schools",
  description:
    "Helps students study, teachers set tests, and schools collect fees and send results.",
  href: "https://www.presencyschools.com",
};

export const skills = [
  { name: "Every day", items: "TypeScript, JavaScript" },
  { name: "Web and mobile", items: "React, React Native, Flutter" },
  { name: "Backend", items: "Node.js, NestJS, Express.js" },
  { name: "Databases", items: "PostgreSQL, MongoDB, SQL and NoSQL" },
  { name: "Also", items: "Rust, Python, C#, Solidity" },
  {
    name: "Learning now",
    items: "AI engineering: large language models and language processing",
  },
];

export const workingOn = [
  "Taking Presency to more small businesses",
  "Building a community of business owners who want to scale",
  "Testing new ways to help a business grow",
];

export const roles = [
  "Founder at Presency",
  "Software Engineer",
  "Marketing & Sales Strategist",
];

export const areas = [
  {
    title: "Building products",
    description:
      "I take a product from first idea to paying customers. I built Presency and Presency Schools.",
    includes: ["Product development", "Founder-led growth", "Pricing and plans"],
  },
  {
    title: "Software and AI engineering",
    description:
      "I design and build the web apps, mobile apps, backends and AI tools behind them.",
    includes: ["Web and mobile apps", "Backend systems", "AI tools"],
  },
  {
    title: "Marketing and sales strategy",
    description:
      "I plan how a product reaches customers, wins them and keeps them. I do this for Presency every day.",
    includes: [
      "Go-to-market strategy",
      "Positioning",
      "Customer acquisition",
      "Customer retention",
      "Business education",
    ],
  },
];

/** The section stays hidden until there is at least one real project here. */
export const strategyProjects: StrategyProject[] = [];

export const email = "collinstb01@gmail.com";

export const socials = {
  github: "https://github.com/collinstb01",
  linkedin: "https://linkedin.com/in/collins-eguasa-181200239",
  resume: "https://flowcv.com/resume/f311e5i8t1",
  twitter: "https://twitter.com/techsavvy021",
};

/** Adds where the visitor came from, so Presency can record the source. */
export function withSource(href: string, source: string) {
  const url = new URL(href);
  url.searchParams.set("utm_source", source);
  return url.toString();
}
