"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProjectMark } from "@/components/project-mark";
import {
  publishedEntries,
  toFeedItem,
  type ContentCategory,
} from "@/content/content";

type FeedItem = ReturnType<typeof toFeedItem>;

const SWIPE_DISTANCE = 100;
const SWIPE_VELOCITY = 500;
const VISIBLE = 3;
const CARD_HEIGHT = 136;

const CATEGORY_META: Record<
  ContentCategory,
  { emoji: string; label: string; allHref: string; allLabel: string }
> = {
  Writing: { emoji: "📝", label: "Writing", allHref: "/posts", allLabel: "all posts" },
  Talks: { emoji: "🎤", label: "Talks", allHref: "/talks", allLabel: "all talks" },
  Projects: { emoji: "🛠️", label: "Projects", allHref: "/projects", allLabel: "all projects" },
  Courses: { emoji: "🎓", label: "Courses", allHref: "/courses", allLabel: "all courses" },
};

function formatDate(date?: string) {
  if (!date) return undefined;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getYear(date?: string) {
  if (!date) return undefined;
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? date : String(d.getUTCFullYear());
}

function getMeta(item: FeedItem): string {
  switch (item.category) {
    case "Writing":
      return formatDate(item.date) ?? "";
    case "Talks":
      return [item.event, formatDate(item.date)].filter(Boolean).join(" · ");
    case "Projects":
      return item.platform ?? "";
    case "Courses":
      return [item.provider, getYear(item.date)].filter(Boolean).join(" · ");
  }
}

function DeckCard({
  item,
  position,
  total,
  onNext,
  reduced,
}: {
  item: FeedItem;
  position: number;
  total: number;
  onNext: () => void;
  reduced: boolean;
}) {
  const isTop = position === 0;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 0, 250], reduced ? [0, 0, 0] : [-8, 0, 8]);
  const meta = getMeta(item);
  const { allHref, allLabel } = CATEGORY_META[item.category];
  const isExternal = Boolean(item.externalUrl);

  function handleDragEnd(_: PointerEvent, info: PanInfo) {
    if (
      Math.abs(info.offset.x) > SWIPE_DISTANCE ||
      Math.abs(info.velocity.x) > SWIPE_VELOCITY
    ) {
      onNext();
    }
  }

  return (
    <motion.div
      aria-hidden={!isTop}
      drag={isTop}
      dragSnapToOrigin
      dragElastic={0.7}
      dragMomentum={false}
      onDragEnd={isTop ? handleDragEnd : undefined}
      onTap={
        isTop
          ? (e) => {
              if ((e.target as HTMLElement).closest("a")) return;
              onNext();
            }
          : undefined
      }
      whileDrag={{ scale: 1.02, boxShadow: "0 16px 32px -10px rgba(0,0,0,0.6)" }}
      style={{ x, rotate, zIndex: total - position, height: CARD_HEIGHT }}
      initial={false}
      animate={{
        scale: 1 - position * 0.03,
        y: position * 6,
        opacity: position < VISIBLE ? 1 - position * 0.35 : 0,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className={`absolute inset-x-0 top-0 flex select-none flex-col rounded-xl border border-border bg-card-inner px-3.5 py-3 text-left ${
        isTop
          ? "cursor-grab touch-none hover:border-muted-foreground/60 active:cursor-grabbing"
          : "pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {item.category === "Projects" ? (
          <ProjectMark slug={item.slug} className="size-4 shrink-0" />
        ) : (
          <span className="text-sm leading-none">{item.emoji}</span>
        )}
        {meta ? <span className="truncate">{meta}</span> : null}
      </div>

      <Link
        href={item.href}
        draggable={false}
        {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
        className="mt-1.5 text-[15px] font-semibold leading-snug tracking-tight underline-offset-4 hover:underline"
      >
        {item.title}
      </Link>

      <span className="mt-0.5 line-clamp-1 text-[13px] leading-5 text-muted-foreground">
        {item.description}
      </span>

      <Link
        href={allHref}
        draggable={false}
        className="mt-auto text-xs text-muted-foreground hover:text-foreground"
      >
        {allLabel}
      </Link>
    </motion.div>
  );
}

export function FeaturedDeck({
  category, // optional: omit to show all categories
  autoAdvanceMs = 5000,
}: {
  category?: ContentCategory;
  autoAdvanceMs?: number;
}) {
  const reduced = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = useMemo(() => {
    const order: ContentCategory[] = ["Writing", "Talks", "Projects", "Courses"];
    return publishedEntries
      .filter((e) => !category || e.category === category)
      .map(toFeedItem)
      .sort((a, b) => {
        // newest first, undated entries after dated ones
        if (a.date && b.date) return b.date.localeCompare(a.date);
        if (a.date) return -1;
        if (b.date) return 1;
        return order.indexOf(a.category) - order.indexOf(b.category);
      });
  }, [category]);

  const n = items.length;

  const next = () => setActiveIndex((i) => (i + 1) % n);
  const prev = () => setActiveIndex((i) => (i - 1 + n) % n);

  useEffect(() => {
    if (!autoAdvanceMs || reduced || paused || n < 2) return;
    const id = window.setInterval(
      () => setActiveIndex((i) => (i + 1) % n),
      autoAdvanceMs
    );
    return () => window.clearInterval(id);
  }, [autoAdvanceMs, reduced, paused, n]);

  if (n === 0) return null;

  const current = items[activeIndex];
  const { emoji, label } = CATEGORY_META[current.category];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={category ? label : "Featured"}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-2xl border border-border bg-card px-3 pt-3 pb-5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <h2 className="mb-2.5 px-1 text-sm font-semibold tracking-tight">
        <motion.span
          key={current.category}
          initial={reduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="inline-block"
        >
          {emoji} {label}
        </motion.span>
      </h2>

      <div className="relative" style={{ height: CARD_HEIGHT }}>
        {items.map((item, i) => (
          <DeckCard
            key={`${item.category}-${item.slug}`}
            item={item}
            position={(i - activeIndex + n) % n}
            total={n}
            onNext={next}
            reduced={reduced}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {current.title}
      </p>
    </section>
  );
}
