"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  Droplets,
  X,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, HeartbeatLine } from "@/components/motion/primitives";
import { cn } from "@/utils/cn";

type BookChapterId = "before" | "after";

const CHAPTERS: {
  id: BookChapterId;
  badge: string;
  title: string;
  subtitle: string;
  coverNote: string;
  accent: "crimson" | "charcoal";
  items: {
    id: string;
    title: string;
    description: string;
    icon: typeof Clock;
  }[];
}[] = [
  {
    id: "before",
    badge: "الفصل الأول",
    title: "قبل الجلسة",
    subtitle: "تعليمات الاستعداد قبل موعد الحجامة",
    coverNote: "اضغط لفتح صفحة الإرشادات",
    accent: "crimson",
    items: [
      {
        id: "before-fasting",
        title: "الصيام أو الاكتفاء بوجبة خفيفة",
        description:
          "يُفضَّل الصيام عن الطعام لمدة ساعة واحدة قبل الموعد، أو الاكتفاء بوجبة خفيفة وعدم الإكثار في الأكل حتى تكون المعدة خفيفة ومريحة.",
        icon: Clock,
      },
    ],
  },
  {
    id: "after",
    badge: "الفصل الثاني",
    title: "بعد الجلسة",
    subtitle: "تعليمات العناية بعد انتهاء الجلسة",
    coverNote: "اضغط لفتح صفحة الإرشادات",
    accent: "charcoal",
    items: [
      {
        id: "after-food",
        title: "الأكل والشرب",
        description:
          "لا يوجد أي ممنوعات في الطعام أو الشراب، يمكنك تناول وجباتك ومشروباتك المعتادة بشكل طبيعي.",
        icon: UtensilsCrossed,
      },
      {
        id: "after-shower",
        title: "الاستحمام",
        description:
          "يُفضَّل تأخير الاستحمام لفترة بسيطة تتراوح من 4 إلى 6 ساعات بعد الجلسة؛ حفاظًا على جفاف الجلد.",
        icon: Droplets,
      },
    ],
  },
];

const BOOK_EASE = [0.22, 1, 0.36, 1] as const;

export function InstructionsPreview() {
  const prefersReduced = useReducedMotion();
  const [openChapter, setOpenChapter] = React.useState<BookChapterId | null>(
    null,
  );

  const activeChapter = CHAPTERS.find((c) => c.id === openChapter) ?? null;
  const otherChapter =
    openChapter === "before"
      ? CHAPTERS[1]
      : openChapter === "after"
        ? CHAPTERS[0]
        : null;

  return (
    <section
      id="instructions"
      className="section-padding scroll-mt-20 relative overflow-hidden bg-surface-subtle text-brand-charcoal-dark"
    >
      {/* Subtle ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-44 right-[-10%] absolute h-[460px] w-[460px] rounded-full opacity-50"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none -bottom-44 left-[-10%] absolute h-[460px] w-[460px] rounded-full"
      />

      <div className="container relative">
        <Reveal y={20} duration={0.55}>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="mt-4 flex items-center gap-2 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:text-3xl md:text-4xl">
              <BookOpen
                className="h-5 w-5 shrink-0 text-brand-crimson"
                aria-hidden="true"
              />
              <span>تعليمات قبل وبعد الحجامة</span>
            </h2>

            <div className="mt-2 w-48 sm:w-56">
              <HeartbeatLine
                className="h-5 sm:h-6"
                strokeColor="#C41E28"
                opacity={0.75}
              />
            </div>

            <p className="mt-3 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
              {siteConfig.name} —{" "}
              <span className="font-semibold text-brand-crimson">
                {siteConfig.tagline}
              </span>
            </p>
          </div>
        </Reveal>

        {/* Interactive 3D Book Stage */}
        <div
          className="relative mx-auto mt-10 max-w-4xl"
          style={{ perspective: "1600px" }}
        >
          {/* Two Closed Book Covers Side-by-Side */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0">
            {CHAPTERS.map((chapter, idx) => {
              const isBefore = chapter.id === "before";
              const isCrimson = chapter.accent === "crimson";
              const isOpen = openChapter === chapter.id;

              return (
                <motion.button
                  key={chapter.id}
                  type="button"
                  onClick={() => setOpenChapter(chapter.id)}
                  aria-expanded={isOpen}
                  whileHover={
                    prefersReduced || openChapter
                      ? undefined
                      : { y: -4, scale: 1.01 }
                  }
                  animate={
                    prefersReduced
                      ? undefined
                      : openChapter
                        ? {
                            opacity: 0.35,
                            scale: 0.97,
                            rotateY: isBefore ? 12 : -12,
                          }
                        : { opacity: 1, scale: 1, rotateY: 0 }
                  }
                  transition={{ duration: 0.5, ease: BOOK_EASE }}
                  style={{
                    transformOrigin: isBefore ? "left center" : "right center",
                    transformStyle: "preserve-3d",
                  }}
                  className={cn(
                    "group relative flex min-h-[260px] w-full flex-col justify-between overflow-hidden border p-7 text-right shadow-floating transition-colors sm:min-h-[300px] sm:p-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",
                    // Join the two covers along the center spine on desktop/tablet
                    isBefore
                      ? "rounded-[1.75rem] sm:rounded-l-md sm:rounded-r-[2rem]"
                      : "rounded-[1.75rem] sm:rounded-l-[2rem] sm:rounded-r-md",
                    isCrimson
                      ? "border-brand-crimson/30 bg-gradient-to-br from-brand-crimson via-brand-crimson-dark to-brand-crimson-deep text-white"
                      : "border-white/10 bg-gradient-to-bl from-brand-charcoal via-brand-charcoal-dark to-[#141819] text-white",
                  )}
                >
                  {/* Subtle center book spine crease effect */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-y-0 hidden w-8 sm:block",
                      isBefore
                        ? "left-0 bg-gradient-to-r from-black/30 to-transparent"
                        : "right-0 bg-gradient-to-l from-black/30 to-transparent",
                    )}
                  />

                  {/* Decorative corner sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-[-15%] h-56 w-56 rounded-full bg-white/[0.06]"
                  />

                  {/* Subtle gold/white page-edge lines */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/95">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {chapter.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/40">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="relative z-10 my-6">
                    <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-white/80">
                      {chapter.subtitle}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 text-xs font-semibold text-white/90 sm:text-sm">
                    <span>{chapter.coverNote}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform duration-300 group-hover:-translate-x-1 group-hover:bg-white group-hover:text-brand-charcoal-dark">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Open Book Page Overlay (flips over the two cards like an open book) */}
          <AnimatePresence>
            {activeChapter && (
              <motion.div
                key={activeChapter.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotateY: activeChapter.id === "before" ? -85 : 85,
                        scale: 0.94,
                      }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, rotateY: 0, scale: 1 }
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotateY: activeChapter.id === "before" ? -75 : 75,
                        scale: 0.95,
                      }
                }
                transition={{ duration: 0.58, ease: BOOK_EASE }}
                style={{
                  transformOrigin:
                    activeChapter.id === "before"
                      ? "right center"
                      : "left center",
                  transformStyle: "preserve-3d",
                }}
                role="dialog"
                aria-modal="false"
                aria-label={activeChapter.title}
                className="absolute inset-0 z-20 flex flex-col justify-between overflow-hidden rounded-[2rem] border border-brand-crimson-muted/80 bg-[#FFFEFC] p-6 shadow-[0_24px_60px_-16px_rgba(27,32,33,0.28)] sm:p-8 md:p-10"
              >
                {/* Realistic center book crease on the opened spread */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/[0.045] to-transparent sm:block"
                />

                {/* Top bar inside the open book page */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-surface-border pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm",
                        activeChapter.accent === "crimson"
                          ? "bg-brand-crimson"
                          : "bg-brand-charcoal",
                      )}
                    >
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-brand-crimson">
                        {activeChapter.badge} • {siteConfig.name}
                      </p>
                      <h3 className="text-xl font-bold text-brand-charcoal-dark sm:text-2xl">
                        تعليمات {activeChapter.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenChapter(null)}
                    aria-label="إغلاق الكتاب"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-surface-border bg-white text-brand-charcoal transition-colors hover:border-brand-crimson hover:bg-brand-crimson hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Page body: instructions list */}
                <div className="relative z-10 my-auto py-5 sm:py-6">
                  <div className="grid gap-4 sm:gap-5">
                    {activeChapter.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div
                          key={item.id}
                          className="flex items-start gap-3.5 border-r-2 border-brand-crimson-muted pr-4 sm:pr-5"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-crimson-soft text-brand-crimson">
                            <ItemIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="flex items-center gap-2 text-sm font-bold text-brand-charcoal-dark sm:text-base">
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-brand-crimson"
                                aria-hidden="true"
                              />
                              <span>{item.title}</span>
                            </h4>
                            <p className="mt-1.5 text-sm leading-8 text-brand-charcoal-soft sm:text-base">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom page footer: flip to other page or close */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-4">
                  <span className="text-xs font-medium text-brand-charcoal-muted">
                    {siteConfig.tagline}
                  </span>

                  <div className="flex items-center gap-2.5">
                    {otherChapter && (
                      <button
                        type="button"
                        onClick={() => setOpenChapter(otherChapter.id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand-crimson px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-crimson-dark sm:text-sm"
                      >
                        {otherChapter.id === "after" ? (
                          <>
                            <span>اقلب الصفحة: {otherChapter.title}</span>
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            <span>اقلب الصفحة: {otherChapter.title}</span>
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenChapter(null)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-white px-4 py-2 text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-charcoal/40 hover:bg-surface-muted sm:text-sm"
                    >
                      إغلاق
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
