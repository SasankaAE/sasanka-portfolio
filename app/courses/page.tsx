import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { publishedEntries } from "@/content/content";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  const courses = publishedEntries.filter((e) => e.category === "Courses");
  return (
    <PageShell title="Courses">
      {courses.length === 0 ? (
        <p className="text-muted-foreground">No courses yet.</p>
      ) : (
        <ul className="space-y-4">
          {courses.map((c) => (
            <li key={c.slug} id={`course-${c.slug}`}>
              <p className="font-semibold">{c.title}</p>
              <p className="text-sm text-muted-foreground">
                {[c.provider, c.date?.slice(0, 4)].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
