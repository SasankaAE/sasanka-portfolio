import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-[640px] space-y-4 px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <Link href="/" className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
        Back home
      </Link>
    </main>
  );
}
