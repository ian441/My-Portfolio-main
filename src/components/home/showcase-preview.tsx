import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { Aurora } from "@/components/shared/aurora";
import { DashboardExplorer } from "@/components/showcase/dashboard-explorer";

const highlights = [
  "Sales, financial, HR & inventory analytics",
  "Real-time KPI cards with targets & alerts",
  "Interactive filters, drill-down & RLS",
];

export function ShowcasePreview() {
  return (
    <section className="relative overflow-hidden py-24">
      <Aurora />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col items-start gap-5">
            <Badge variant="accent" className="uppercase tracking-wider">
              Power BI Showcase
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Dashboards your leadership will{" "}
              <span className="text-gradient">open every morning</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Explore interactive examples of the executive-grade dashboards we
              build — modeled, designed and engineered for clarity and speed.
            </p>
            <ul className="flex flex-col gap-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-5 shrink-0 text-success" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="gradient" size="lg" className="mt-2">
              <Link href="/showcase">
                Explore the showcase <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>

          <Reveal delay={1}>
            <DashboardExplorer />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
