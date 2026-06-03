import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site";

export function CtaSection() {
  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-accent/10 px-6 py-16 text-center sm:px-12">
            <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />

            <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Ready to turn your data into a{" "}
              <span className="text-gradient">competitive advantage?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground">
              Book a free strategy call and we&apos;ll show you exactly where
              dashboards and automation can save time and grow revenue in your
              business.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="gradient" size="lg">
                <Link href="/contact">
                  Book a free strategy call <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link
                  href={siteConfig.contact.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarClock className="size-4" /> See availability
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              No obligation · Response within 48 hours · Serving clients worldwide
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
