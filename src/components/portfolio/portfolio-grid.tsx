"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies, type CaseStudy } from "@/lib/data";
import { CaseStudyCard } from "@/components/shared/case-study-card";
import { cn } from "@/lib/utils";

const categories: (CaseStudy["category"] | "All")[] = [
  "All",
  "BI Dashboards",
  "Automation",
  "Web Development",
  "AI Systems",
  "Reporting",
];

export function PortfolioGrid() {
  const [active, setActive] = React.useState<(typeof categories)[number]>("All");

  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === active);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const isActive = active === cat;
          const count =
            cat === "All"
              ? caseStudies.length
              : caseStudies.filter((c) => c.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/30"
                  : "border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {cat}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs",
                  isActive ? "bg-white/20" : "bg-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((study) => (
            <motion.div
              key={study.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <CaseStudyCard study={study} className="h-full" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
