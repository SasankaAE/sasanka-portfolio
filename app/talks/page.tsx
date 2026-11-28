import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { publishedEntries } from "@/content/content";

export const metadata: Metadata = { title: "Talks" };

export default function TalksPage() {
  const talks = publishedEntries.filter((e) => e.category === "Talks");
  return (
    <PageShell title="Talks">
      {talks.length === 0 ? (
        <p className="text-muted-foreground">No talks yet.</p>
      ) : (
        <ul className="space-y-4">
          {talks.map((t) => (
            <li key={t.slug} id={`talk-${t.slug}`}>
              <p className="font-semibold">{t.title}</p>
              <p className="text-sm text-muted-foreground">
                {[t.event, t.date].filter(Boolean).join(" · ")}
              </p>
              <p className="text-sm text-muted-foreground">{t.description}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
