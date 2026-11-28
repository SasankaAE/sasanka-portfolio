import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { publishedEntries, toFeedItem } from "@/content/content";

export const metadata: Metadata = { title: "Posts" };

export default function PostsPage() {
  const posts = publishedEntries
    .filter((e) => e.category === "Writing")
    .map(toFeedItem)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

  return (
    <PageShell title="Posts">
      {posts.length === 0 ? (
        <p className="text-muted-foreground">No posts yet.</p>
      ) : (
        <ul className="space-y-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className="font-semibold underline-offset-4 hover:underline">
                {p.title}
              </Link>
              <p className="text-sm text-muted-foreground">{p.description}</p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
