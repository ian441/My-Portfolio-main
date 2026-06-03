import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Filter, BarChart3, Activity, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { DashboardExplorer } from "@/components/showcase/dashboard-explorer";
import { DashboardCard } from "@/components/showcase/dashboard-card";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { dashboards } from "@/lib/data";

export const metadata: Metadata = {
  title: "Power BI Showcase — Interactive Dashboard Examples",
  description:
    "Explore interactive Power BI dashboard examples: sales analytics, financial reporting, HR analytics, inventory and executive command centers with KPIs, charts and real-time visuals.",
  alternates: { canonical: "/showcase" },
};

const features = [
  {
    icon: SlidersHorizontal,
    title: "Interactive filters",
    copy: "Slice by region, time, product or team with instant, drill-down responsiveness.",
  },
  {
    icon: BarChart3,
    title: "Rich visuals",
    copy: "KPI cards, trends, breakdowns and comparisons designed for clarity at a glance.",
  },
  {
    icon: Activity,
    title: "Real-time data",
    copy: "Automated refresh keeps every metric current — no manual exports, ever.",
  },
  {
    icon: Filter,
    title: "Row-level security",
    copy: "Each user sees exactly the data they should — secure by design.",
  },
];

export default function ShowcasePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Power BI Showcase", url: "/showcase" },
        ])}
      />

      <PageHeader
        eyebrow="Power BI Showcase"
        title={
          <>
            Interactive dashboards,{" "}
            <span className="text-gradient">built to drive decisions</span>
          </>
        }
        description="A live look at the kind of executive-grade Power BI dashboards we design — from sales and finance to HR and inventory analytics."
      >
        <Button asChild variant="gradient" size="lg">
          <Link href="/contact">
            Request a custom demo <ArrowRight className="size-4" />
          </Link>
        </Button>
      </PageHeader>

      {/* Interactive explorer */}
      <section className="py-12">
        <Container>
          <DashboardExplorer />
        </Container>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card/30 py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="font-semibold tracking-tight">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {f.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery of all dashboards */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Dashboard gallery"
            title="Reporting for every part of the business"
            description="Executive reports, financial dashboards, HR analytics, inventory tracking and more — each tailored to the decisions your teams make."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {dashboards.map((d, i) => (
              <Reveal key={d.id} delay={i % 2}>
                <div className="flex flex-col gap-3">
                  <DashboardCard dashboard={d} />
                  <p className="px-1 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{d.title}.</span>{" "}
                    {d.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
