import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export function PageShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main-content" className="mx-auto max-w-[640px] space-y-8 px-4 py-10">
      <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
        ← home
      </Link>
      <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
      <div className="space-y-6">{children}</div>
      <SiteFooter />
    </main>
  );
}
