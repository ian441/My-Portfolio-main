import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Target,
  Eye,
  Compass,
  ShieldCheck,
  Globe2,
  Brain,
  Gauge,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Counter } from "@/components/shared/counter";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — A Data-Driven, Business-Focused BI & Automation Studio",
  description:
    "Learn about our mission, vision and approach. We're a strategic, data-driven team helping global companies succeed with Power BI, business intelligence and AI automation.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Brain,
    title: "Strategic, not just technical",
    copy: "We start with your business goals and work backwards to the data and systems that achieve them.",
  },
  {
    icon: Gauge,
    title: "Data-driven by default",
    copy: "Every recommendation is grounded in evidence. We measure impact and optimize relentlessly.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & secure",
    copy: "Production-grade engineering, governance and security built into everything we deliver.",
  },
  {
    icon: Globe2,
    title: "Global & remote-first",
    copy: "We collaborate seamlessly across timezones with clients on six continents.",
  },
];

const expertise = [
  "Power BI & Microsoft Fabric",
  "DAX & data modeling",
  "Azure, BigQuery & Snowflake",
  "Python & SQL analytics",
  "AI & LLM automation",
  "Make.com & Zapier",
  "Stripe & billing systems",
  "Next.js & TypeScript",
  "REST & GraphQL APIs",
  "CRM & marketing ops",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ])}
      />

      <PageHeader
        eyebrow="About us"
        title={
          <>
            We turn data into{" "}
            <span className="text-gradient">decisions, and operations into automation</span>
          </>
        }
        description="We're a business intelligence and AI automation studio built for companies that want to move faster, decide smarter and scale without the busywork."
      >
        <Button asChild variant="gradient" size="lg">
          <Link href="/contact">
            Work with us <ArrowRight className="size-4" />
          </Link>
        </Button>
      </PageHeader>

      {/* Mission / Vision / Philosophy */}
      <section className="py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Target,
                label: "Mission",
                title: "Make every business decision data-driven",
                copy: "To give ambitious companies the dashboards, automation and analytics they need to make confident decisions and grow with clarity.",
              },
              {
                icon: Eye,
                label: "Vision",
                title: "A world where data works for everyone",
                copy: "We envision organizations where insight is instant, operations are automated, and teams spend their time on what truly matters.",
              },
              {
                icon: Compass,
                label: "Philosophy",
                title: "Outcomes over output",
                copy: "We don't ship dashboards for the sake of it. We solve real business problems and measure success by the value we create.",
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                    <item.icon className="size-6" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats band */}
      <section className="border-y border-border bg-card/30 py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i} className="text-center">
                <Counter
                  value={s.value}
                  className="block font-display text-3xl font-bold tracking-tight text-gradient sm:text-4xl"
                />
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why trust us + expertise */}
      <section className="py-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Why clients trust us"
                title="A partner that thinks like an owner"
                description="We combine deep technical expertise with genuine business understanding — so you get more than a vendor, you get a strategic partner invested in your results."
                className="items-start text-left"
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {values.map((v, i) => (
                  <Reveal key={v.title} delay={i}>
                    <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <v.icon className="size-5" />
                      </span>
                      <h4 className="font-semibold tracking-tight">{v.title}</h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {v.copy}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={1}>
              <div className="sticky top-28 flex flex-col gap-6 rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-accent/10 p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                  <Sparkles className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  Technical &amp; business intelligence expertise
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Our toolkit spans the entire modern data and automation stack —
                  so we can recommend and build the right solution, not just the
                  one we know.
                </p>
                <div className="flex flex-wrap gap-2">
                  {expertise.map((e) => (
                    <span
                      key={e}
                      className="rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs font-medium"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
