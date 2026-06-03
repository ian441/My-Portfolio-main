import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Target } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Icon } from "@/components/icons";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Power BI, BI, AI Automation & Web Development",
  description:
    "Explore our full range of services: Power BI dashboards, business intelligence, data analytics, KPI systems, AI automation, Make.com, Stripe integrations, web development, CRM and API integrations.",
  alternates: { canonical: "/services" },
};

const regions = [
  {
    flag: "🇺🇸",
    title: "Power BI & Analytics for USA Businesses",
    copy: "Helping US companies modernize reporting, automate operations and scale revenue with enterprise-grade BI and AI automation.",
  },
  {
    flag: "🇬🇧",
    title: "Business Intelligence for UK Startups",
    copy: "From seed to Series B, we build the data foundations UK startups need to make confident, investor-ready decisions.",
  },
  {
    flag: "🇨🇦",
    title: "Data Analytics for Canadian Companies",
    copy: "Reliable dashboards, automation and integrations for Canadian businesses across finance, retail and SaaS.",
  },
  {
    flag: "🇦🇪",
    title: "Automation & Dashboards for UAE Companies",
    copy: "Premium BI command centers and AI automation for ambitious organizations across the UAE and wider GCC.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ])}
      />

      <PageHeader
        eyebrow="Services"
        title={
          <>
            Everything you need to{" "}
            <span className="text-gradient">visualize, automate &amp; scale</span>
          </>
        }
        description="From executive dashboards to AI-powered automation, we deliver the full data and engineering stack — designed around your business outcomes."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gradient" size="lg">
            <Link href="/contact">
              Start a project <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/showcase">See the dashboards</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Quick nav */}
      <Container>
        <div className="flex flex-wrap gap-2 border-y border-border py-6">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              {s.title}
            </Link>
          ))}
        </div>
      </Container>

      {/* Detailed services */}
      <div className="flex flex-col">
        {services.map((service, idx) => (
          <section
            key={service.slug}
            id={service.slug}
            className={`scroll-mt-28 py-20 ${idx % 2 === 1 ? "bg-card/30" : ""}`}
          >
            <Container>
              <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
                <Reveal className="flex flex-col gap-5">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                    <Icon name={service.icon} className="size-7" />
                  </span>
                  <div className="flex flex-col gap-3">
                    <h2 className="font-display text-3xl font-bold tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-lg font-medium text-primary">
                      {service.tagline}
                    </p>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                    <p className="text-sm font-semibold">Technologies we use</p>
                    <div className="flex flex-wrap gap-2">
                      {service.tech.map((t) => (
                        <Badge key={t} variant="outline">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild variant="gradient" className="w-fit">
                    <Link href="/contact">
                      Discuss your {service.title.toLowerCase()} project
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </Reveal>

                <Reveal delay={1} className="grid gap-5 sm:grid-cols-2">
                  <InfoCard
                    icon={<AlertCircle className="size-5 text-warning" />}
                    title="Problems we solve"
                    items={service.problems}
                  />
                  <InfoCard
                    icon={<Target className="size-5 text-success" />}
                    title="Business outcomes"
                    items={service.outcomes}
                  />
                  <div className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
                    <p className="mb-4 text-sm font-semibold">Our process</p>
                    <ol className="grid gap-3 sm:grid-cols-2">
                      {service.process.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                            {i + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              </div>
            </Container>
          </section>
        ))}
      </div>

      {/* Region SEO sections */}
      <section id="regions" className="scroll-mt-28 border-t border-border py-24">
        <Container>
          <SectionHeading
            eyebrow="Global reach"
            title="Trusted by businesses across the world"
            description="We work remotely with clients across every major market, adapting to your timezone, compliance needs and business context."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {regions.map((r, i) => (
              <Reveal key={r.title} delay={i}>
                <div className="card-hover flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
                  <span className="text-3xl">{r.flag}</span>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {r.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Also serving Australia, Germany, Netherlands, Saudi Arabia, Singapore
            and beyond. Based remotely · {siteConfig.contact.location}.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}

function InfoCard({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center gap-2">
        {icon}
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary/70" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
