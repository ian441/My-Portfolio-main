import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="border-y border-border bg-card/30 py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
          description="We measure success by the outcomes we deliver and the relationships we build."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem key={t.name} className="h-full">
              <figure className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6">
                <Quote className="size-7 text-primary/40" />
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold">{t.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {t.role}, {t.company} · {t.region}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
