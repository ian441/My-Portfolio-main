import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { Aurora, GridBackdrop } from "@/components/shared/aurora";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
      <Aurora />
      <GridBackdrop />
      <Container>
        <div className="flex max-w-3xl flex-col gap-5">
          {eyebrow ? (
            <Reveal>
              <Badge variant="primary" className="uppercase tracking-wider">
                {eyebrow}
              </Badge>
            </Reveal>
          ) : null}
          <Reveal delay={1}>
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </Reveal>
          {description ? (
            <Reveal delay={2}>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            </Reveal>
          ) : null}
          {children ? <Reveal delay={3}>{children}</Reveal> : null}
        </div>
      </Container>
    </section>
  );
}
