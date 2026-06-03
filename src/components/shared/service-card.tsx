import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/data";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className={cn(
        "group card-hover relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6",
        className
      )}
    >
      <div className="absolute right-4 top-4 text-muted-foreground/40 transition-colors group-hover:text-primary">
        <ArrowUpRight className="size-5" />
      </div>
      <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
        <Icon name={service.icon} className="size-6" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold tracking-tight">{service.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.tagline}
        </p>
      </div>
    </Link>
  );
}
