// ============================================================
//  Edit everything about your portfolio here.
// ============================================================

export const profile = {
  name: "SHALINI.S",
  role: "SEO Analyst",
  tagline: "I turn search data into rankings, traffic, and revenue.",
  blurb:
    "SEO analyst specializing in technical audits, keyword strategy, and content optimization. I help brands climb the SERPs with data-backed decisions — not guesswork.",
  location: "Chennai, India",
  email: "hello@yourname.com",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/yourname" },
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "Twitter / X", href: "https://x.com/yourname" },
  ],
};

// Headline numbers shown in the hero / stats strip
export const stats = [
  { value: "+312%", label: "Avg. organic traffic lift" },
  { value: "1.2K+", label: "Keywords ranked page 1" },
  { value: "40+", label: "Sites audited" },
  { value: "6 yrs", label: "In search marketing" },
];

export const services = [
  {
    id: "01",
    title: "Technical SEO Audits",
    desc: "Crawlability, indexation, Core Web Vitals, schema, and site architecture — found, prioritized, and fixed.",
    points: ["Crawl & log analysis", "Core Web Vitals", "Structured data", "Index hygiene"],
  },
  {
    id: "02",
    title: "Keyword & Content Strategy",
    desc: "Topic clusters and search-intent mapping that target the queries your buyers actually use.",
    points: ["Intent mapping", "Topic clusters", "SERP gap analysis", "Content briefs"],
  },
  {
    id: "03",
    title: "On-Page Optimization",
    desc: "Titles, metadata, internal linking, and content tuning that move rankings without rewrites.",
    points: ["Meta & titles", "Internal linking", "E-E-A-T signals", "Cannibalization fixes"],
  },
  {
    id: "04",
    title: "Analytics & Reporting",
    desc: "GA4, Search Console, and Looker dashboards that tie organic effort to business outcomes.",
    points: ["GA4 / GSC", "Looker Studio", "Attribution", "Forecasting"],
  },
];

export const tools = [
  "Ahrefs", "Semrush", "Google Search Console", "GA4",
  "Screaming Frog", "Looker Studio", "Surfer SEO", "Sitebulb",
  "Python (pandas)", "SQL", "BigQuery", "Schema.org",
];

// Case studies / portfolio projects
export const projects = [
  {
    title: "SaaS Blog — Organic Overhaul",
    sector: "B2B SaaS",
    summary:
      "Rebuilt a topic-cluster architecture and fixed 200+ cannibalization issues across the blog.",
    metrics: [
      { k: "Organic traffic", v: "+318%" },
      { k: "Page-1 keywords", v: "47 → 410" },
      { k: "Timeframe", v: "8 months" },
    ],
    accent: "var(--accent)",
  },
  {
    title: "E-commerce — Technical Recovery",
    sector: "Retail",
    summary:
      "Recovered from a crawl-budget collapse: faceted-nav cleanup, log analysis, and CWV fixes.",
    metrics: [
      { k: "Indexed pages", v: "+92%" },
      { k: "Revenue (organic)", v: "+$540K/yr" },
      { k: "LCP", v: "4.1s → 1.6s" },
    ],
    accent: "var(--accent-2)",
  },
  {
    title: "Local Service Brand — SERP Domination",
    sector: "Local",
    summary:
      "Won the local pack across 14 cities with GBP optimization and location-page strategy.",
    metrics: [
      { k: "Map-pack rank", v: "Top 3" },
      { k: "Call volume", v: "+260%" },
      { k: "Cities ranked", v: "14" },
    ],
    accent: "var(--accent)",
  },
];

// Small process timeline
export const process = [
  { step: "Audit", desc: "Crawl, benchmark, and find the gaps holding the site back." },
  { step: "Strategy", desc: "Map keywords to intent and build a prioritized roadmap." },
  { step: "Execute", desc: "Ship technical fixes, content, and on-page changes." },
  { step: "Measure", desc: "Track rankings and traffic; double down on what works." },
];
