import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Icon } from "@/components/icons";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <section className="relative overflow-hidden py-24">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A proven process, from data to decisions"
          description="A clear, collaborative engagement model designed to deliver value fast and de-risk every project."
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i} className="relative">
                <div className="flex flex-col gap-4">
                  <div className="relative flex size-14 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-sm">
                    <Icon name={step.icon} className="size-6" />
                    <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-[11px] font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
