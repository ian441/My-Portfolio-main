import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { Aurora, GridBackdrop } from "@/components/shared/aurora";
import { DashboardCard } from "@/components/showcase/dashboard-card";
import { dashboards } from "@/lib/data";

const trustPoints = [
  "Power BI & Fabric",
  "AI Automation",
  "Make.com",
  "Stripe",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Aurora />
      <GridBackdrop />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <Reveal>
              <Badge variant="primary" className="gap-2 py-1.5 pl-1.5 pr-3">
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/15">
                  <Sparkles className="size-3 text-primary" />
                </span>
                Premium BI & AI automation studio
              </Badge>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Transforming business data into{" "}
                <span className="text-gradient">smart decisions</span> with Power
                BI &amp; AI automation
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                We help global companies visualize growth, automate operations
                and scale revenue — with executive-grade dashboards, intelligent
                automation and data systems you can trust.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gradient" size="lg">
                  <Link href="/contact">
                    Book a free strategy call <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/portfolio">View case studies</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={4}>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-warning text-warning"
                      />
                    ))}
                  </span>
                  Trusted by teams across 32 countries
                </div>
                <div className="flex flex-wrap gap-2">
                  {trustPoints.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-card/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={2} className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-primary/10 to-accent/10 blur-2xl" />
            <div className="animate-float">
              <DashboardCard dashboard={dashboards[0]} className="glow-ring" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
