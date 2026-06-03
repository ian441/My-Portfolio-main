import { cn } from "@/lib/utils";

export function Aurora({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute -top-40 left-1/4 size-[34rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-pulse-slow" />
      <div className="absolute -top-20 right-1/4 size-[28rem] translate-x-1/2 rounded-full bg-accent/20 blur-[120px] animate-pulse-slow [animation-delay:1.5s]" />
    </div>
  );
}

export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
        className
      )}
    />
  );
}
