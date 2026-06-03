import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { CaseStudy } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function CaseStudyCard({
  study,
  className,
}: {
  study: CaseStudy;
  className?: string;
}) {
  return (
    <Link
      href={`/portfolio#${study.slug}`}
      className={cn(
        "group card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card",
        className
      )}
    >
      <div className={cn("relative h-40 overflow-hidden bg-gradient-to-br", study.accent)}>
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge className="border-white/20 bg-white/15 text-white backdrop-blur">
            {study.category}
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="flex flex-wrap gap-2">
            {study.results.slice(0, 2).map((r) => (
              <span
                key={r.label}
                className="rounded-lg bg-black/30 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur"
              >
                {r.value} {r.label}
              </span>
            ))}
          </div>
          <ArrowUpRight className="size-5 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{study.client}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3" /> {study.region}
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {study.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {study.summary}
        </p>
      </div>
    </Link>
  );
}
