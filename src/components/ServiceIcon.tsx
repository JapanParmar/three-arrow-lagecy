import {
  Activity,
  Briefcase,
  Building2,
  Car,
  Clock,
  Compass,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Layers,
  PieChart,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import type { FinancialService } from "@/data/services";

const iconMap = {
  TrendingUp,
  Landmark,
  Activity,
  PieChart,
  Rocket,
  Briefcase,
  Layers,
  ShieldCheck,
  Building2,
  Sparkles,
  Compass,
  Target,
  HeartHandshake,
  Clock,
  GraduationCap,
  HeartPulse,
  Car,
} as const;

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: FinancialService["iconName"];
  className?: string;
}) {
  const Icon = iconMap[name] || TrendingUp;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
