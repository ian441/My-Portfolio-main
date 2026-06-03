import type { Metadata } from "next";
import { MapPin, AlertCircle, Wrench, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Counter } from "@/components/shared/counter";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies — BI, Automation & AI Project Portfolio",
  description:
    "Explore our portfolio of Power BI dashboards, AI automation, web development and reporting projects — with real client pain points, solutions and measurable results.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Case Studies", url: "/portfolio" },
        ])}
      />

      <PageHeader
        eyebrow="Case Studies"
        title={
          <>
            Outcomes we&apos;ve delivered for{" "}
            <span className="text-gradient">clients worldwide</span>
          </>
        }
        description="Every project starts with a business problem and ends with measurable results. Filter by category to explore our work."
      />

      <section className="py-12">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>

      {/* Detailed case studies */}
      <section className="border-t border-border py-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="In depth"
            title="The full story behind the results"
            className="items-start text-left"
          />
          <div className="mt-14 flex flex-col gap-8">
            {caseStudies.map((study, idx) => (
              <Reveal key={study.slug} delay={idx % 2}>
                <article
                  id={study.slug}
                  className="scroll-mt-28 overflow-hidden rounded-3xl border border-border bg-card"
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${study.accent}`} />
                  <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="primary">{study.category}</Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3" /> {study.region}
                        </span>
                        <span className="text-xs font-medium text-foreground">
                          {study.client}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {study.title}
                      </h3>
                      <p className="text-base leading-relaxed text-muted-foreground">
                        {study.summary}
                      </p>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <DetailBlock
                          icon={<AlertCircle className="size-4 text-warning" />}
                          title="Client pain points"
                          items={study.painPoints}
                        />
                        <DetailBlock
                          icon={<Wrench className="size-4 text-primary" />}
                          title="What we built"
                          items={study.solution}
                        />
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {study.tech.map((t) => (
                          <Badge key={t} variant="outline">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background/40 p-6">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <TrendingUp className="size-4 text-success" /> Results
                        achieved
                      </div>
                      <div className="grid gap-4">
                        {study.results.map((r) => (
                          <div
                            key={r.label}
                            className="flex flex-col border-b border-border pb-4 last:border-0 last:pb-0"
                          >
                            <Counter
                              value={r.value}
                              className="font-display text-3xl font-bold tracking-tight text-gradient"
                            />
                            <span className="text-sm text-muted-foreground">
                              {r.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}

function DetailBlock({
  icon,
  title,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        {icon}
        {title}
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm text-muted-foreground"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
