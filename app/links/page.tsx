import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Links" };

export default function LinksPage() {
  const links = [
    { label: "GitHub", href: site.socials.github },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "X", href: site.socials.x },
    { label: "Email", href: `mailto:${site.email}` },
  ];
  return (
    <PageShell title="Links">
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:underline"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
