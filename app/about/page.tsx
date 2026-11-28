import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell title="About">
      <p className="leading-7 text-muted-foreground">
        I&apos;m Sasanka Akash, an AI &amp; full-stack engineer from Sri Lanka.
        I build web apps, AI agents, and a few hardware projects on the side.
        I like turning real problems into simple, useful software.
      </p>
    </PageShell>
  );
}
