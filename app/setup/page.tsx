import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "Setup" };

export default function SetupPage() {
  return (
    <PageShell title="Setup">
      <p className="leading-7 text-muted-foreground">
        My hardware and software stack goes here. TODO: add your editor,
        machine, and favorite tools.
      </p>
    </PageShell>
  );
}
