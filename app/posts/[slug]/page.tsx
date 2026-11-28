import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { publishedEntries } from "@/content/content";

const posts = publishedEntries.filter((e) => e.category === "Writing");

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <PageShell title={post.title}>
      {post.date ? (
        <p className="text-sm text-muted-foreground">{post.date}</p>
      ) : null}
      {(post.body ?? [post.description]).map((para, i) => (
        <p key={i} className="leading-7 text-muted-foreground">
          {para}
        </p>
      ))}
    </PageShell>
  );
}
