"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  publishedEntries,
  toFeedItem,
  type ContentCategory,
} from "@/content/content";

type FeedItem = ReturnType<typeof toFeedItem>;

const sections: { category: ContentCategory; emoji: string; allHref: string; allLabel: string }[] = [
  { category: "Writing", emoji: "📝", allHref: "/posts", allLabel: "all posts" },
  { category: "Talks", emoji: "🎤", allHref: "/talks", allLabel: "all talks" },
  { category: "Projects", emoji: "🛠️", allHref: "/projects", allLabel: "all projects" },
  { category: "Courses", emoji: "🎓", allHref: "/courses", allLabel: "all courses" },
];

function parse(date?: string) {
  if (!date) return undefined;
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function fullDate(date?: string) {
  const d = parse(date);
  return d
    ? d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    : date;
}

function monthYear(date?: string) {
  const d = parse(date);
  return d
    ? d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
    : date;
}

function year(date?: string) {
  const d = parse(date);
  return d ? String(d.getUTCFullYear()) : date;
}

function metaFor(item: FeedItem) {
  switch (item.category) {
    case "Writing":
      return fullDate(item.date) ?? "";
    case "Talks":
      return [item.event, monthYear(item.date)].filter(Boolean).join(" · ");
    case "Courses":
      return [item.provider, year(item.date)].filter(Boolean).join(" · ");
    case "Projects":
      return item.platform ?? "";
  }
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function isXLink(url?: string) {
  return !!url && /^https?:\/\/(www\.)?(x|twitter)\.com\//.test(url);
}

export function ContentAccordion() {
  const [open, setOpen] = useState<string[]>([]);

  const hoverProps = (value: string) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setOpen((prev) => (prev.includes(value) ? prev : [...prev, value]));
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setOpen((prev) => prev.filter((v) => v !== value));
    },
  });

  return (
    <Accordion type="multiple" value={open} onValueChange={setOpen} className="space-y-2">
      {sections.map(({ category, emoji, allHref, allLabel }) => {
        const value = category.toLowerCase();
        const items = publishedEntries
          .filter((e) => e.category === category)
          .map(toFeedItem)
          .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

        return (
          <AccordionItem key={category} value={value} {...hoverProps(value)}>
            <AccordionTrigger>
              <span className="flex items-center gap-1.5">
                <span className="text-[13px] leading-none">{emoji}</span>
                {category}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              {items.length === 0 ? (
                <p className="text-muted-foreground">Nothing here yet.</p>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.slug} className="flex items-baseline justify-between gap-4">
                      <Link
                        href={item.href}
                        {...(item.externalUrl ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="inline-flex min-w-0 items-center gap-1.5 text-foreground/90 underline-offset-4 hover:text-foreground hover:underline"
                      >
                        <span className="truncate">{item.title}</span>
                        {isXLink(item.externalUrl) ? (
                          <XIcon className="size-2.5 shrink-0 text-muted-foreground" />
                        ) : null}
                      </Link>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {metaFor(item)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={allHref}
                className="mt-3 inline-block text-xs text-muted-foreground hover:text-foreground"
              >
                {allLabel}
              </Link>
            </AccordionContent>
          </AccordionItem>
        );
      })}

      <AccordionItem value="beyond-work" {...hoverProps("beyond-work")}>
        <AccordionTrigger>
          <span className="flex items-center gap-1.5">
            <span className="text-[13px] leading-none">🪴</span>
            Beyond work
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <p className="leading-5 text-muted-foreground">
            When I&apos;m not coding, you&apos;ll find me tinkering with ESP32
            hardware, exploring new ideas, and learning something new.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}