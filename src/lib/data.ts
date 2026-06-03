export type IconName =
  | "barChart"
  | "brain"
  | "lineChart"
  | "gauge"
  | "workflow"
  | "zap"
  | "creditCard"
  | "code"
  | "rocket"
  | "users"
  | "plug"
  | "gitMerge"
  | "database"
  | "shieldCheck"
  | "sparkles"
  | "target"
  | "trendingUp"
  | "clock"
  | "eye"
  | "layers";

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  tagline: string;
  summary: string;
  problems: string[];
  outcomes: string[];
  process: string[];
  tech: string[];
};

export const services: Service[] = [
  {
    slug: "power-bi",
    icon: "barChart",
    title: "Power BI Dashboard Development",
    tagline: "Executive-ready dashboards that turn raw data into decisions.",
    summary:
      "Custom Power BI dashboards engineered for performance, clarity and self-service analytics — from data modeling to row-level security and automated refresh.",
    problems: [
      "Scattered spreadsheets and reports nobody trusts",
      "Leadership lacks a single source of truth",
      "Manual reporting eats hours every week",
    ],
    outcomes: [
      "One governed source of truth across the business",
      "Decisions made in minutes, not days",
      "Up to 90% less time spent on manual reporting",
    ],
    process: [
      "Data audit & KPI workshop",
      "Star-schema data modeling in Power BI",
      "DAX measures & interactive report design",
      "Row-level security, refresh & rollout",
    ],
    tech: ["Power BI", "DAX", "Power Query", "Azure SQL", "Dataflows"],
  },
  {
    slug: "bi",
    icon: "lineChart",
    title: "Business Intelligence Solutions",
    tagline: "End-to-end BI strategy, architecture and governance.",
    summary:
      "We design the full analytics stack — ingestion, warehousing, modeling and semantic layers — so your data is reliable, scalable and ready for decisions.",
    problems: [
      "No unified data warehouse or modeling layer",
      "Conflicting metrics across teams",
      "Analytics that can't scale with the business",
    ],
    outcomes: [
      "A modern, scalable BI architecture",
      "Consistent, certified metrics company-wide",
      "Analytics that scale from startup to enterprise",
    ],
    process: [
      "BI maturity & data source assessment",
      "Warehouse & semantic model design",
      "Pipeline + governance implementation",
      "Enablement & documentation",
    ],
    tech: ["Azure", "BigQuery", "Snowflake", "dbt", "Power BI"],
  },
  {
    slug: "analytics",
    icon: "database",
    title: "Data Analytics & Reporting",
    tagline: "Reporting systems that answer the questions that matter.",
    summary:
      "Automated, accurate reporting pipelines with the analysis layer on top — cohort, funnel, retention and revenue analytics delivered where your team works.",
    problems: [
      "Reports are stale, manual and error-prone",
      "No clear view of what's driving growth",
      "Data lives in tools that don't talk to each other",
    ],
    outcomes: [
      "Always-fresh automated reporting",
      "Clear drivers behind revenue and churn",
      "Unified analytics across every source",
    ],
    process: [
      "Define questions & metrics",
      "Connect & model the data",
      "Build automated reporting",
      "Insight review cadence",
    ],
    tech: ["Python", "SQL", "Power BI", "Looker Studio", "Fabric"],
  },
  {
    slug: "kpi",
    icon: "gauge",
    title: "KPI Monitoring Systems",
    tagline: "Real-time KPI tracking with alerts before things break.",
    summary:
      "Live KPI command centers with targets, thresholds and automated alerting so teams act on signals the moment they appear.",
    problems: [
      "KPIs reviewed too late to act",
      "No alerting when metrics go off track",
      "Targets disconnected from daily work",
    ],
    outcomes: [
      "Real-time visibility into every KPI",
      "Proactive alerts via email, Slack or Teams",
      "Targets tied directly to operations",
    ],
    process: [
      "KPI tree & target definition",
      "Real-time data connections",
      "Threshold & alert configuration",
      "Rollout to teams",
    ],
    tech: ["Power BI", "Make.com", "Slack", "Teams", "Azure"],
  },
  {
    slug: "ai-automation",
    icon: "brain",
    title: "AI Automation Systems",
    tagline: "AI-powered workflows that work while you sleep.",
    summary:
      "We embed AI into your operations — document processing, lead qualification, content generation and intelligent routing — to remove repetitive work at scale.",
    problems: [
      "Teams buried in repetitive manual tasks",
      "Slow, inconsistent manual processes",
      "AI experiments that never reach production",
    ],
    outcomes: [
      "Repetitive work fully automated",
      "Faster, consistent, 24/7 operations",
      "Production-grade AI with guardrails",
    ],
    process: [
      "Process & opportunity mapping",
      "AI solution design",
      "Build, test & guardrail",
      "Deploy & monitor",
    ],
    tech: ["OpenAI", "LangChain", "Python", "Make.com", "Vector DBs"],
  },
  {
    slug: "make",
    icon: "workflow",
    title: "Make.com Automation",
    tagline: "No-code automation that connects your entire stack.",
    summary:
      "Robust Make.com scenarios that sync data, automate workflows and integrate the tools you already use — with error handling and monitoring built in.",
    problems: [
      "Disconnected tools and double data entry",
      "Fragile, undocumented automations",
      "Manual handoffs between systems",
    ],
    outcomes: [
      "Tools synced in real time",
      "Reliable automations with error handling",
      "Hours of manual handoffs eliminated",
    ],
    process: [
      "Workflow & integration mapping",
      "Scenario design in Make.com",
      "Error handling & monitoring",
      "Documentation & handover",
    ],
    tech: ["Make.com", "Zapier", "Webhooks", "REST APIs", "Airtable"],
  },
  {
    slug: "stripe",
    icon: "creditCard",
    title: "Stripe Integrations",
    tagline: "Payments, subscriptions and billing done right.",
    summary:
      "Secure Stripe integrations for checkout, subscriptions, usage-based billing and revenue reporting — fully reconciled with your analytics.",
    problems: [
      "Manual invoicing and billing errors",
      "No visibility into MRR and churn",
      "Complex subscription logic",
    ],
    outcomes: [
      "Automated, accurate billing",
      "Live MRR, churn and LTV reporting",
      "Subscription logic that just works",
    ],
    process: [
      "Billing model design",
      "Stripe + webhook implementation",
      "Revenue reporting integration",
      "Testing & go-live",
    ],
    tech: ["Stripe", "Next.js", "Webhooks", "Node.js", "Power BI"],
  },
  {
    slug: "web",
    icon: "code",
    title: "Web Development",
    tagline: "Fast, modern web apps and marketing sites.",
    summary:
      "High-performance websites and web apps built with Next.js and TypeScript — SEO-ready, accessible and engineered to convert.",
    problems: [
      "Slow, dated websites that don't convert",
      "Poor SEO and mobile experience",
      "Hard-to-maintain codebases",
    ],
    outcomes: [
      "Blazing-fast, modern web presence",
      "Strong SEO and mobile UX",
      "Clean, maintainable architecture",
    ],
    process: [
      "Discovery & UX design",
      "Component-driven build",
      "SEO & performance pass",
      "Launch & support",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Vercel", "ShadCN"],
  },
  {
    slug: "landing",
    icon: "rocket",
    title: "Landing Pages",
    tagline: "High-converting landing pages for campaigns that scale.",
    summary:
      "Conversion-focused landing pages with strong messaging, social proof and analytics — built to turn ad spend into qualified pipeline.",
    problems: [
      "Low conversion on paid traffic",
      "Weak messaging and social proof",
      "No experimentation framework",
    ],
    outcomes: [
      "Higher conversion on every campaign",
      "Sharper messaging and trust signals",
      "Built-in analytics & A/B testing",
    ],
    process: [
      "Offer & message strategy",
      "Wireframe & copy",
      "Build & instrument analytics",
      "Test & optimize",
    ],
    tech: ["Next.js", "Tailwind", "Vercel", "GA4", "PostHog"],
  },
  {
    slug: "crm",
    icon: "users",
    title: "CRM Systems & Integrations",
    tagline: "A CRM that reflects reality and drives action.",
    summary:
      "We configure and integrate your CRM with your data and automations so sales and success teams work from accurate, real-time information.",
    problems: [
      "Dirty, out-of-date CRM data",
      "No link between CRM and analytics",
      "Reps wasting time on admin",
    ],
    outcomes: [
      "Clean, automated CRM data",
      "CRM connected to BI and billing",
      "More selling, less admin",
    ],
    process: [
      "CRM audit & data model",
      "Integration & automation",
      "Pipeline reporting",
      "Team enablement",
    ],
    tech: ["HubSpot", "Salesforce", "Pipedrive", "Make.com", "Power BI"],
  },
  {
    slug: "api",
    icon: "plug",
    title: "API Integrations",
    tagline: "Connect any system with secure, resilient APIs.",
    summary:
      "Custom API integrations and middleware that move data reliably between platforms — with authentication, retries and observability.",
    problems: [
      "Systems that can't share data",
      "Brittle, undocumented integrations",
      "No visibility when integrations fail",
    ],
    outcomes: [
      "Reliable data flow between systems",
      "Documented, resilient integrations",
      "Full observability and alerting",
    ],
    process: [
      "Integration architecture",
      "Secure API implementation",
      "Retry & monitoring layer",
      "Documentation",
    ],
    tech: ["REST", "GraphQL", "Node.js", "Python", "Webhooks"],
  },
  {
    slug: "workflow",
    icon: "gitMerge",
    title: "Business Workflow Automation",
    tagline: "Streamlined operations from end to end.",
    summary:
      "We map, redesign and automate core business workflows — approvals, onboarding, reporting and ops — to reduce cost and increase throughput.",
    problems: [
      "Slow, manual operational processes",
      "Inconsistent execution across teams",
      "Bottlenecks that limit growth",
    ],
    outcomes: [
      "Faster, automated operations",
      "Consistent, documented processes",
      "Scalable, bottleneck-free workflows",
    ],
    process: [
      "Process mapping",
      "Automation design",
      "Implementation & testing",
      "Continuous improvement",
    ],
    tech: ["Make.com", "Power Automate", "APIs", "Python", "Airtable"],
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: IconName;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover & Audit",
    description:
      "We start with a deep dive into your data, tools and goals — mapping where value is hiding and where time is being lost.",
    icon: "eye",
  },
  {
    step: "02",
    title: "Design & Architect",
    description:
      "We design the data model, dashboards or automation architecture, aligned to the KPIs and outcomes that move your business.",
    icon: "layers",
  },
  {
    step: "03",
    title: "Build & Integrate",
    description:
      "We build production-grade dashboards, automations and integrations — tested, secure and documented from day one.",
    icon: "code",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "We roll out, train your team and provide ongoing optimization so your systems keep delivering as you grow.",
    icon: "trendingUp",
  },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "120+", label: "Dashboards & automations shipped" },
  { value: "32", label: "Countries served" },
  { value: "90%", label: "Avg. reduction in manual reporting" },
  { value: "$28M+", label: "Revenue influenced by our analytics" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  region: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Lumen rebuilt our entire reporting stack in Power BI. What used to take our finance team three days now updates in real time. Game changing.",
    name: "Sarah Whitfield",
    role: "CFO",
    company: "Northwind Retail",
    region: "United Kingdom",
  },
  {
    quote:
      "Their AI automation removed 40+ hours of manual work per week across our operations. The ROI was obvious within the first month.",
    name: "Daniel Reyes",
    role: "COO",
    company: "Vantage Logistics",
    region: "United States",
  },
  {
    quote:
      "We finally have one source of truth. The executive dashboard is now the first thing our leadership opens every morning.",
    name: "Aisha Al-Mansoori",
    role: "Head of Strategy",
    company: "Gulf Capital Partners",
    region: "UAE",
  },
  {
    quote:
      "The Stripe and CRM integration gave us live MRR and churn for the first time. Our board meetings run on Lumen's dashboards now.",
    name: "Marcus Lindberg",
    role: "Founder & CEO",
    company: "Flowstate SaaS",
    region: "Canada",
  },
  {
    quote:
      "Professional, fast and deeply technical. They understood our business as well as our data. Easily our best agency partner.",
    name: "Elena Rossi",
    role: "VP Operations",
    company: "Mediterra Foods",
    region: "Europe",
  },
  {
    quote:
      "From Make.com automations to the analytics layer, everything just works. Reliable, documented and built to scale.",
    name: "James Carter",
    role: "Director of Revenue",
    company: "Brightpath Group",
    region: "Australia",
  },
];

export const clients: string[] = [
  "Northwind",
  "Vantage",
  "Gulf Capital",
  "Flowstate",
  "Mediterra",
  "Brightpath",
  "Helios",
  "Quanta",
];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  category: "BI Dashboards" | "Automation" | "Web Development" | "AI Systems" | "Reporting";
  region: string;
  summary: string;
  painPoints: string[];
  solution: string[];
  tech: string[];
  results: { value: string; label: string }[];
  accent: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "retail-executive-dashboard",
    title: "Real-time executive dashboard for a multi-brand retailer",
    client: "Northwind Retail",
    category: "BI Dashboards",
    region: "United Kingdom",
    summary:
      "Unified 6 data sources into a single governed Power BI model with executive, finance and store-level reporting.",
    painPoints: [
      "Finance spent 3 days each month consolidating reports",
      "No real-time view of sales across 40+ stores",
      "Conflicting numbers between departments",
    ],
    solution: [
      "Star-schema data model unifying POS, ERP and e-commerce",
      "Executive, finance and operations dashboards with RLS",
      "Automated hourly refresh and Teams alerting",
    ],
    tech: ["Power BI", "Azure SQL", "Power Query", "DAX"],
    results: [
      { value: "−92%", label: "Reporting time" },
      { value: "+18%", label: "Inventory turnover" },
      { value: "1", label: "Source of truth" },
    ],
    accent: "from-indigo-500 to-violet-500",
  },
  {
    slug: "logistics-ai-automation",
    title: "AI document processing for a logistics operator",
    client: "Vantage Logistics",
    category: "AI Systems",
    region: "United States",
    summary:
      "Automated invoice and bill-of-lading processing with AI extraction, cutting 40+ hours of manual entry per week.",
    painPoints: [
      "Manual data entry from thousands of documents",
      "High error rates and delayed billing",
      "No structured data for analytics",
    ],
    solution: [
      "AI extraction pipeline for invoices and BOLs",
      "Human-in-the-loop review with confidence scoring",
      "Structured data piped into the analytics warehouse",
    ],
    tech: ["OpenAI", "Python", "Make.com", "Azure"],
    results: [
      { value: "40h", label: "Saved per week" },
      { value: "99.2%", label: "Extraction accuracy" },
      { value: "−65%", label: "Billing delay" },
    ],
    accent: "from-cyan-500 to-blue-500",
  },
  {
    slug: "saas-revenue-analytics",
    title: "Stripe + CRM revenue analytics for a B2B SaaS",
    client: "Flowstate SaaS",
    category: "Reporting",
    region: "Canada",
    summary:
      "Connected Stripe, HubSpot and product usage into a live revenue dashboard with MRR, churn and LTV.",
    painPoints: [
      "No real-time view of MRR or churn",
      "Revenue data scattered across tools",
      "Board reporting built manually each quarter",
    ],
    solution: [
      "Stripe + HubSpot + product data pipeline",
      "Live MRR, churn, expansion and LTV dashboard",
      "Automated board-ready reporting",
    ],
    tech: ["Stripe", "HubSpot", "Power BI", "Node.js"],
    results: [
      { value: "Live", label: "MRR & churn" },
      { value: "−100%", label: "Manual board prep" },
      { value: "+12%", label: "Net revenue retention" },
    ],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    slug: "make-workflow-automation",
    title: "End-to-end client onboarding automation",
    client: "Brightpath Group",
    category: "Automation",
    region: "Australia",
    summary:
      "Replaced a manual onboarding process with a Make.com workflow connecting CRM, contracts, billing and Slack.",
    painPoints: [
      "Onboarding took 5+ days with manual handoffs",
      "Steps were missed and clients fell through cracks",
      "No visibility into onboarding status",
    ],
    solution: [
      "Make.com scenario orchestrating 9 systems",
      "Automated contracts, billing and task creation",
      "Real-time onboarding status dashboard",
    ],
    tech: ["Make.com", "HubSpot", "Stripe", "Slack"],
    results: [
      { value: "5d → 1d", label: "Onboarding time" },
      { value: "0", label: "Missed steps" },
      { value: "+100%", label: "Status visibility" },
    ],
    accent: "from-amber-500 to-orange-500",
  },
  {
    slug: "fintech-marketing-site",
    title: "High-converting marketing site for a fintech",
    client: "Helios Pay",
    category: "Web Development",
    region: "United States",
    summary:
      "Designed and built a fast, SEO-optimized Next.js marketing site that doubled demo requests.",
    painPoints: [
      "Slow, dated website with poor SEO",
      "Low conversion on paid traffic",
      "Hard to update content",
    ],
    solution: [
      "Next.js + Tailwind rebuild with CMS",
      "Conversion-focused landing pages",
      "Technical SEO and Core Web Vitals pass",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    results: [
      { value: "2.1x", label: "Demo requests" },
      { value: "98", label: "Lighthouse score" },
      { value: "−70%", label: "Load time" },
    ],
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    slug: "executive-kpi-command-center",
    title: "KPI command center for a private equity firm",
    client: "Gulf Capital Partners",
    category: "BI Dashboards",
    region: "UAE",
    summary:
      "Built a portfolio-wide KPI monitoring system aggregating performance across 14 portfolio companies.",
    painPoints: [
      "Portfolio data arrived in inconsistent formats",
      "No standardized KPIs across companies",
      "Quarterly reporting was slow and manual",
    ],
    solution: [
      "Standardized KPI framework across the portfolio",
      "Automated data collection and validation",
      "Executive command center with drill-down",
    ],
    tech: ["Power BI", "Azure", "Power Query", "DAX"],
    results: [
      { value: "14", label: "Companies unified" },
      { value: "−80%", label: "Reporting effort" },
      { value: "Real-time", label: "Portfolio view" },
    ],
    accent: "from-violet-500 to-purple-500",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What industries and regions do you work with?",
    answer:
      "We work with companies worldwide — primarily in the USA, UK, Canada, UAE, Europe and Australia — across SaaS, finance, retail, logistics, healthcare and professional services. Our process is fully remote and timezone-friendly.",
  },
  {
    question: "How long does a typical Power BI dashboard project take?",
    answer:
      "Most dashboard projects ship in 2–4 weeks depending on data complexity. We start with a focused discovery and KPI workshop, then deliver in iterative milestones so you see value quickly.",
  },
  {
    question: "Do you offer ongoing support and maintenance?",
    answer:
      "Yes. We offer retainer and support packages covering monitoring, enhancements, new dashboards and automation maintenance so your systems keep performing as your business evolves.",
  },
  {
    question: "How do you handle data security and confidentiality?",
    answer:
      "We follow least-privilege access, sign NDAs, use row-level security and secure credentials, and can work within your cloud environment. Data governance and security are built into every engagement.",
  },
  {
    question: "Can you work with our existing tools and data stack?",
    answer:
      "Almost certainly. We integrate with Power BI, Azure, Snowflake, BigQuery, Stripe, HubSpot, Salesforce, Make.com, and hundreds of other tools via APIs and connectors.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free intro call or send us a message. We'll discuss your goals, recommend an approach, and provide a clear scope and quote — usually within 48 hours.",
  },
];

export type DashboardType = {
  id: string;
  label: string;
  icon: IconName;
  title: string;
  description: string;
  kpis: { label: string; value: string; delta: string; trend: "up" | "down" }[];
  bars: number[];
  donut: { label: string; value: number; color: string }[];
};

export const dashboards: DashboardType[] = [
  {
    id: "sales",
    label: "Sales Analytics",
    icon: "trendingUp",
    title: "Sales Performance",
    description: "Track revenue, pipeline and conversion across regions in real time.",
    kpis: [
      { label: "Revenue", value: "$4.82M", delta: "+18.4%", trend: "up" },
      { label: "Pipeline", value: "$11.3M", delta: "+9.1%", trend: "up" },
      { label: "Win Rate", value: "34.6%", delta: "+3.2%", trend: "up" },
      { label: "Avg Deal", value: "$28.4K", delta: "-2.1%", trend: "down" },
    ],
    bars: [42, 55, 48, 67, 60, 78, 72, 85, 80, 92, 88, 96],
    donut: [
      { label: "Americas", value: 46, color: "var(--color-primary)" },
      { label: "EMEA", value: 32, color: "var(--color-accent)" },
      { label: "APAC", value: 22, color: "hsl(280 80% 65%)" },
    ],
  },
  {
    id: "finance",
    label: "Financial",
    icon: "barChart",
    title: "Financial Overview",
    description: "Monitor margin, cash flow and budget variance with drill-down.",
    kpis: [
      { label: "Gross Margin", value: "62.4%", delta: "+4.0%", trend: "up" },
      { label: "MRR", value: "$612K", delta: "+11.7%", trend: "up" },
      { label: "Burn", value: "$184K", delta: "-6.5%", trend: "down" },
      { label: "Runway", value: "27 mo", delta: "+3 mo", trend: "up" },
    ],
    bars: [60, 64, 58, 70, 66, 72, 75, 71, 78, 82, 80, 86],
    donut: [
      { label: "Subscriptions", value: 58, color: "var(--color-primary)" },
      { label: "Services", value: 27, color: "var(--color-accent)" },
      { label: "Other", value: 15, color: "hsl(150 65% 50%)" },
    ],
  },
  {
    id: "hr",
    label: "HR Analytics",
    icon: "users",
    title: "People & Talent",
    description: "Understand headcount, retention and engagement at a glance.",
    kpis: [
      { label: "Headcount", value: "248", delta: "+12", trend: "up" },
      { label: "Retention", value: "94.2%", delta: "+1.8%", trend: "up" },
      { label: "eNPS", value: "61", delta: "+7", trend: "up" },
      { label: "Time to Hire", value: "21d", delta: "-4d", trend: "down" },
    ],
    bars: [30, 35, 38, 36, 42, 45, 48, 52, 50, 55, 58, 60],
    donut: [
      { label: "Engineering", value: 44, color: "var(--color-primary)" },
      { label: "Go-to-market", value: 36, color: "var(--color-accent)" },
      { label: "Operations", value: 20, color: "hsl(35 90% 55%)" },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: "database",
    title: "Inventory & Supply",
    description: "Optimize stock levels, turnover and fulfillment performance.",
    kpis: [
      { label: "Turnover", value: "8.4x", delta: "+0.9x", trend: "up" },
      { label: "Stockouts", value: "1.2%", delta: "-0.6%", trend: "down" },
      { label: "Fill Rate", value: "98.6%", delta: "+1.1%", trend: "up" },
      { label: "Aged Stock", value: "$92K", delta: "-14%", trend: "down" },
    ],
    bars: [70, 65, 72, 68, 75, 71, 78, 74, 80, 77, 83, 85],
    donut: [
      { label: "In stock", value: 72, color: "hsl(150 65% 50%)" },
      { label: "Low", value: 19, color: "var(--color-accent)" },
      { label: "Out", value: 9, color: "hsl(0 72% 60%)" },
    ],
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Power BI" | "Automation" | "Analytics" | "Strategy";
  date: string;
  readingTime: number;
  author: string;
  content: { heading: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-businesses-need-power-bi-dashboards",
    title: "Why Businesses Need Power BI Dashboards in 2025",
    excerpt:
      "Spreadsheets don't scale. Here's how Power BI dashboards give leadership a real-time, trustworthy view of the business.",
    category: "Power BI",
    date: "2025-01-14",
    readingTime: 6,
    author: "Lumen Analytics",
    content: [
      {
        heading: "The cost of decisions made in the dark",
        body: "Most companies are sitting on more data than ever, yet leadership still makes critical decisions based on stale spreadsheets and gut feel. A well-built Power BI dashboard turns scattered data into a single, real-time source of truth — so every decision is grounded in current reality rather than last month's export.",
      },
      {
        heading: "From reporting to decision-making",
        body: "The goal of a dashboard isn't to display data; it's to drive action. Great dashboards are designed around the decisions a team needs to make, surfacing the few metrics that matter and making it obvious when something needs attention.",
      },
      {
        heading: "What a great Power BI implementation looks like",
        body: "Behind every clean dashboard is a solid data model, well-written DAX measures, row-level security and automated refresh. That foundation is what makes a dashboard fast, trustworthy and maintainable as the business grows.",
      },
    ],
  },
  {
    slug: "how-ai-automation-saves-businesses-time",
    title: "How AI Automation Saves Businesses Time and Money",
    excerpt:
      "AI automation isn't hype — it's the fastest way to remove repetitive work. Here's where it delivers the highest ROI.",
    category: "Automation",
    date: "2025-02-02",
    readingTime: 7,
    author: "Lumen Analytics",
    content: [
      {
        heading: "Start with the repetitive work",
        body: "The best AI automation opportunities are the tasks your team does over and over: data entry, document processing, lead qualification, routing and reporting. These are high-volume, rule-heavy and perfect for AI-assisted automation.",
      },
      {
        heading: "Human-in-the-loop, not human-replaced",
        body: "The most reliable AI systems keep humans in the loop for edge cases and low-confidence decisions. This delivers the speed of automation with the safety of human judgment where it matters.",
      },
      {
        heading: "Measuring ROI",
        body: "Track hours saved, error rates and cycle time before and after. Most of our clients see automation pay for itself within the first month — and the structured data it produces becomes a foundation for analytics.",
      },
    ],
  },
  {
    slug: "best-kpi-dashboards-for-executives",
    title: "The Best KPI Dashboards for Executives",
    excerpt:
      "Executives don't need more charts — they need the right ones. A guide to designing KPI dashboards leaders actually use.",
    category: "Strategy",
    date: "2025-02-20",
    readingTime: 5,
    author: "Lumen Analytics",
    content: [
      {
        heading: "Less is more",
        body: "An executive dashboard should answer 'how are we doing?' in seconds. That means a focused set of KPIs with clear targets, trends and exceptions — not a wall of every metric you can measure.",
      },
      {
        heading: "Context beats numbers",
        body: "A number without context is noise. Every KPI should show its target, its trend and whether it's on or off track, so leaders can act immediately.",
      },
      {
        heading: "Design for the decision",
        body: "Structure the dashboard around the decisions leadership makes each week. Group KPIs by outcome — growth, efficiency, risk — and enable drill-down for when they need detail.",
      },
    ],
  },
  {
    slug: "how-to-build-automated-reporting-systems",
    title: "How to Build Automated Reporting Systems",
    excerpt:
      "Manual reporting is a tax on your team. Here's a blueprint for reporting that updates itself accurately and on time.",
    category: "Analytics",
    date: "2025-03-08",
    readingTime: 8,
    author: "Lumen Analytics",
    content: [
      {
        heading: "Map the reports you actually need",
        body: "Before automating, audit which reports drive decisions and which are habit. Automating a useless report just produces useless data faster.",
      },
      {
        heading: "Build a reliable pipeline",
        body: "Automated reporting depends on a dependable data pipeline: connected sources, a clean model, scheduled refresh and validation checks that flag anomalies before they reach stakeholders.",
      },
      {
        heading: "Deliver where people work",
        body: "Push reports to email, Slack, Teams or a live dashboard. The best report is the one people actually see — meet your team where they already are.",
      },
    ],
  },
  {
    slug: "power-bi-vs-tableau",
    title: "Power BI vs Tableau: Which Is Right for Your Business?",
    excerpt:
      "Both are excellent BI tools. The right choice depends on your stack, budget and team. Here's an honest comparison.",
    category: "Power BI",
    date: "2025-03-25",
    readingTime: 6,
    author: "Lumen Analytics",
    content: [
      {
        heading: "Ecosystem and cost",
        body: "Power BI is hard to beat on price and integration if you're in the Microsoft ecosystem — Azure, Microsoft 365 and Fabric all connect seamlessly. Tableau shines on advanced visualization and is platform-agnostic.",
      },
      {
        heading: "Learning curve and adoption",
        body: "Power BI tends to be quicker for finance and operations teams already familiar with Excel. Tableau is favored by dedicated analysts who want fine-grained visual control.",
      },
      {
        heading: "Our recommendation",
        body: "For most mid-market companies, especially those on Microsoft, Power BI delivers the best value and fastest time to insight. We work with both and recommend based on your specific stack and goals.",
      },
    ],
  },
  {
    slug: "how-to-automate-business-reporting",
    title: "How to Automate Business Reporting with Make.com",
    excerpt:
      "A practical guide to connecting your tools and automating reporting workflows without writing a line of code.",
    category: "Automation",
    date: "2025-04-10",
    readingTime: 7,
    author: "Lumen Analytics",
    content: [
      {
        heading: "Why Make.com",
        body: "Make.com lets you visually connect hundreds of apps and orchestrate complex workflows — including reporting — without custom code. It's powerful, affordable and fast to deploy.",
      },
      {
        heading: "A reporting automation blueprint",
        body: "Pull data from your sources on a schedule, transform it, generate a report or update a dashboard, then deliver it to stakeholders. Add error handling so failures alert you instead of failing silently.",
      },
      {
        heading: "Make it resilient",
        body: "Production automations need error handling, retries and monitoring. We build every scenario with these guardrails so your reporting is reliable, not fragile.",
      },
    ],
  },
];
