import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { CaseStudyCard } from "@/components/shared/case-study-card";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { caseStudies } from "@/lib/data";

export function PortfolioPreview() {
  const featured = caseStudies.slice(0, 3);
  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Case studies"
            title="Real results for real businesses"
            description="A selection of dashboards, automations and systems we've delivered for clients around the world."
            className="items-center text-center sm:items-start sm:text-left"
          />
          <Button asChild variant="outline" className="hidden shrink-0 sm:inline-flex">
            <Link href="/portfolio">
              All case studies <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((s) => (
            <RevealItem key={s.slug} className="h-full">
              <CaseStudyCard study={s} className="h-full" />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button asChild variant="outline">
            <Link href="/portfolio">
              All case studies <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
