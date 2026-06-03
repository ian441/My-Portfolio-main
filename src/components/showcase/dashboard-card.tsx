"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { DashboardType } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BarChart, DonutChart } from "./charts";

export function DashboardCard({
  dashboard,
  className,
}: {
  dashboard: DashboardType;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/5",
        className
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-destructive/70" />
          <span className="size-3 rounded-full bg-warning/70" />
          <span className="size-3 rounded-full bg-success/70" />
        </div>
        <p className="text-xs font-medium text-muted-foreground">
          {dashboard.title} · Power BI
        </p>
        <div className="flex items-center gap-1">
          <span className="size-2 animate-pulse rounded-full bg-success" />
          <span className="text-[10px] text-muted-foreground">Live</span>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* KPI row */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {dashboard.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-border bg-background/50 p-3"
            >
              <p className="truncate text-[11px] text-muted-foreground">
                {kpi.label}
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight">{kpi.value}</p>
              <p
                className={cn(
                  "mt-0.5 flex items-center gap-0.5 text-[11px] font-medium",
                  kpi.trend === "up" ? "text-success" : "text-destructive"
                )}
              >
                {kpi.trend === "up" ? (
                  <ArrowUpRight className="size-3" />
                ) : (
                  <ArrowDownRight className="size-3" />
                )}
                {kpi.delta}
              </p>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background/50 p-4 sm:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">
                Monthly trend
              </p>
              <p className="text-[11px] text-muted-foreground">Last 12 months</p>
            </div>
            <BarChart data={dashboard.bars} className="h-28" />
          </div>

          <div className="rounded-xl border border-border bg-background/50 p-4">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Breakdown
            </p>
            <div className="flex items-center gap-3">
              <DonutChart data={dashboard.donut} className="size-20 shrink-0" />
              <ul className="flex-1 space-y-1.5">
                {dashboard.donut.map((d) => (
                  <li key={d.label} className="flex items-center gap-2 text-[11px]">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: d.color }}
                    />
                    <span className="flex-1 truncate text-muted-foreground">
                      {d.label}
                    </span>
                    <span className="font-medium">{d.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
