import {
  BarChart3,
  Brain,
  LineChart,
  Gauge,
  Workflow,
  Zap,
  CreditCard,
  Code2,
  Rocket,
  Users,
  Plug,
  GitMerge,
  Database,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Clock,
  Eye,
  Layers,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/data";

export const iconMap: Record<IconName, LucideIcon> = {
  barChart: BarChart3,
  brain: Brain,
  lineChart: LineChart,
  gauge: Gauge,
  workflow: Workflow,
  zap: Zap,
  creditCard: CreditCard,
  code: Code2,
  rocket: Rocket,
  users: Users,
  plug: Plug,
  gitMerge: GitMerge,
  database: Database,
  shieldCheck: ShieldCheck,
  sparkles: Sparkles,
  target: Target,
  trendingUp: TrendingUp,
  clock: Clock,
  eye: Eye,
  layers: Layers,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Cmp = iconMap[name];
  return <Cmp className={className} aria-hidden="true" />;
}
