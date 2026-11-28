import { HeroBanner } from "@/components/hero-banner";
import { ThemeToggle } from "@/components/theme-toggle";
import { TypewriterText } from "@/components/typewriter-text";
import { InlineChip } from "@/components/inline-chip";
import { FeaturedDeck } from "@/components/featured-deck";
import { ContentAccordion } from "@/components/content-accordion";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/content/content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-[580px] space-y-8 px-4 py-10"
    >
      <div>
        <HeroBanner />
        <div className="-mt-10 flex items-end justify-between px-1">
          <Avatar
            aria-label="Sasanka Akash"
            role="img"
            className="size-25 border-[3px] border-background bg-card-inner"
          >
            <AvatarImage
              src="/logos/profile.png"
              alt=""
              className="object-cover"
            />
            <AvatarFallback className="text-lg font-semibold tracking-[-0.1em]">
              SA
            </AvatarFallback>
          </Avatar>
          <div className="pb-2">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <h1 className="flex flex-wrap items-baseline gap-x-4 text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl">
        <span className="shrink-0">sasanka is</span>
        <TypewriterText />
      </h1>

      <p className="text-base leading-7 text-muted-foreground">
        I&apos;m an independent builder working on{" "}
        <InlineChip entry={projects[0]} /> (via{" "}
        <InlineChip entry={projects[1]} />
        ), but you might know me from <InlineChip entry={projects[2]} /> or{" "}
        <InlineChip entry={projects[3]} />. I live in{" "}
        <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-foreground">
          <span className="text-sm leading-none">🌴</span>Sri Lanka
        </span>
        . My goal is to build thoughtful software and explain AI in a simple,
        practical way.
      </p>

      <FeaturedDeck />
      {/* <FeaturedDeck category="Projects" /> */}

      <ContentAccordion />

      <SiteFooter />
    </main>
  );
}
