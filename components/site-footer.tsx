import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/posts", label: "posts" },
  { href: "/talks", label: "talks" },
  { href: "/about", label: "about" },
  { href: "/setup", label: "setup" },
  { href: "/links", label: "links" },
];

const socials = [
  { href: site.socials.github, label: "github" },
  { href: site.socials.x, label: "x" },
  { href: site.socials.linkedin, label: "linkedin" },
];

const linkClass = "transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="space-y-3 text-sm text-muted-foreground">
      <nav aria-label="Site" className="flex flex-wrap gap-x-5 gap-y-2">
        {nav.map((l) => (
          <Link key={l.href} href={l.href} className={linkClass}>
            {l.label}
          </Link>
        ))}
      </nav>
      <nav aria-label="Social" className="flex flex-wrap gap-x-5 gap-y-2">
        {socials.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
