import Link from "next/link";
import { ProjectMark } from "@/components/project-mark";
import type { PortfolioEntry } from "@/content/content";

export function InlineChip({ entry }: { entry: PortfolioEntry }) {
  return (
    <Link
      href={`/projects#project-${entry.slug}`}
      className="inline-flex items-center gap-1.5 whitespace-nowrap align-baseline font-semibold text-foreground decoration-muted-foreground/50 underline-offset-4 transition-colors hover:underline"
    >
      <ProjectMark slug={entry.slug} className="size-4 shrink-0" />
      {entry.title}
    </Link>
  );
}
