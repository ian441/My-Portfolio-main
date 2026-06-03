export const siteConfig = {
  name: "Lumen Analytics",
  shortName: "Lumen",
  // Tagline shown in places like the logo lockup
  role: "AI Automation & Business Intelligence",
  description:
    "Lumen Analytics is a global business intelligence and AI automation studio. We build Power BI dashboards, data analytics platforms, Make.com automations, Stripe integrations, and high-converting web experiences for ambitious companies in the USA, UK, Canada, UAE, Europe and Australia.",
  // Used for metadataBase, sitemap and canonical URLs. Override with NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://lumenanalytics.io",
  ogImage: "/opengraph-image",
  locale: "en_US",
  contact: {
    email: "hello@lumenanalytics.io",
    phone: "+1 (555) 014-2200",
    whatsapp: "15550142200",
    whatsappDisplay: "+1 (555) 014-2200",
    calendly: "https://calendly.com/lumenanalytics/intro-call",
    location: "Remote · Serving clients worldwide",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/lumenanalytics",
    twitter: "https://twitter.com/lumenanalytics",
    github: "https://github.com/lumenanalytics",
    upwork: "https://www.upwork.com/agencies/lumenanalytics",
  },
  keywords: [
    "Power BI developer",
    "Power BI consultant",
    "business intelligence expert",
    "dashboard developer",
    "data analytics consultant",
    "AI automation expert",
    "Make.com developer",
    "Stripe integration specialist",
    "automation consultant",
    "KPI dashboard development",
    "data visualization agency",
  ],
} as const;

export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Power BI", href: "/showcase" },
  { title: "Case Studies", href: "/portfolio" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export const footerNav = {
  services: [
    { title: "Power BI Dashboards", href: "/services#power-bi" },
    { title: "Business Intelligence", href: "/services#bi" },
    { title: "AI Automation", href: "/services#ai-automation" },
    { title: "Make.com Automation", href: "/services#make" },
    { title: "Stripe Integrations", href: "/services#stripe" },
    { title: "Web Development", href: "/services#web" },
  ],
  company: [
    { title: "About", href: "/about" },
    { title: "Case Studies", href: "/portfolio" },
    { title: "Power BI Showcase", href: "/showcase" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  regions: [
    { title: "Power BI for USA Businesses", href: "/services#regions" },
    { title: "BI for UK Startups", href: "/services#regions" },
    { title: "Analytics for Canada", href: "/services#regions" },
    { title: "Automation for UAE", href: "/services#regions" },
  ],
};
