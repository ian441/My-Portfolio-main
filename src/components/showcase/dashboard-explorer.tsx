"use client";

import { AnimatePresence, motion } from "framer-motion";
import { dashboards } from "@/lib/data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Icon } from "@/components/icons";
import * as React from "react";
import { DashboardCard } from "./dashboard-card";

export function DashboardExplorer() {
  const [active, setActive] = React.useState(dashboards[0].id);
  const current = dashboards.find((d) => d.id === active) ?? dashboards[0];

  return (
    <div className="flex flex-col items-center gap-8">
      <Tabs value={active} onValueChange={setActive} className="w-full max-w-2xl">
        <TabsList className="w-full justify-center">
          {dashboards.map((d) => (
            <TabsTrigger key={d.id} value={d.id}>
              <Icon name={d.icon} className="size-4" />
              <span className="hidden sm:inline">{d.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-center text-sm text-muted-foreground">
              {current.description}
            </p>
            <DashboardCard dashboard={current} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
