import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/reveal";
import { Counter } from "@/components/shared/counter";
import { clients, stats } from "@/lib/data";

export function Trust() {
  return (
    <section className="border-y border-border bg-card/30 py-14">
      <Container>
        <Reveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by ambitious teams worldwide
          </p>
        </Reveal>

        {/* Marquee */}
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="whitespace-nowrap text-xl font-semibold tracking-tight text-muted-foreground/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i} className="text-center">
              <Counter
                value={s.value}
                className="block font-display text-3xl font-bold tracking-tight text-gradient sm:text-4xl"
              />
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
