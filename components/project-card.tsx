import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProjectMark } from "@/components/project-mark";
import type { PortfolioEntry } from "@/content/content";

export function ProjectCard({ project }: { project: PortfolioEntry }) {
  return (
    <Card
      className="gap-4 border-border bg-card shadow-none transition-colors hover:bg-muted/50"
      id={`project-${project.slug}`}
    >
      <CardHeader className="gap-3">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-9 place-items-center rounded-full border border-border bg-background">
            <ProjectMark
              slug={project.slug}
              className="size-4 text-muted-foreground"
            />
          </span>
          {project.platform ? (
            <Badge variant="secondary" className="text-[10px]">
              {project.platform}
            </Badge>
          ) : null}
        </div>
        <CardTitle className="text-base tracking-[-0.03em]">
          {project.title}
        </CardTitle>
        <CardDescription className="text-sm leading-6">
          {project.description}
        </CardDescription>
      </CardHeader>
      {project.tags?.length ? (
        <CardContent className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge
              variant="outline"
              className="text-[10px] font-normal text-muted-foreground"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </CardContent>
      ) : null}
    </Card>
  );
}
