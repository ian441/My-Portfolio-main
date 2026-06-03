import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { services } from "@/lib/data";

export function ServicesOverview() {
  const featured = services.slice(0, 6);
  return (
    <section id="services" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Full-stack data, automation & engineering"
          description="One partner for your dashboards, automations, integrations and web presence — engineered to drive measurable business outcomes."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <RevealItem key={s.slug} className="h-full">
              <ServiceCard service={s} className="h-full" />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/services">
              Explore all 12 services <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
