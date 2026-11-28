import {
  Bot,
  CloudRain,
  FileCheck2,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  orvyng: Sparkles,
  "deep-agent": Bot,
  "sl-disaster-predictor": CloudRain,
  exportready: FileCheck2,
};

export function ProjectMark({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Icon = icons[slug] ?? Wrench;
  return <Icon aria-hidden="true" className={className} />;
}
