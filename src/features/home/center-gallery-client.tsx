"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  X,
  Expand,
  ChevronRight,
  ChevronLeft,
  Camera,
} from "lucide-react";
import type { GalleryImage } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/utils/cn";

type FilterId = "all" | "reception" | "clinics" | "exterior";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "reception", label: "الاستقبال والانتظار" },
  { id: "clinics", label: "العيادات والاستشارة" },
  { id: "exterior", label: "الواجهة الخارجية" },
];

const CATEGORY_LABELS: Record<GalleryImage["category"], string> = {
  reception: "الاستقبال والانتظار",
  clinics: "العيادات والاستشارة",
  exterior: "الواجهة الخارجية",
  women: "قسم النساء",
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function CenterGalleryClient({ images }: { images: GalleryImage[] }) {
  const prefersReduced = useReducedMotion();

  // Exclude images flagged with review notes from the homepage spotlight
  const safeImages = React.useMemo(
    () => images.filter((img) => !img.needsReviewNote),
    [images]
  );

  const [activeFilter, setActiveFilter] = React.useState<FilterId>("all");
  const [activeIdx, setActiveIdx] = React.useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = React.useState<boolean>(false);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);

  const filtered = React.useMemo(
    () =>
      activeFilter === "all"
        ? safeImages
        : safeImages.filter((img) => img.category === activeFilter),
    [activeFilter, safeImages]
  );

  const safeIdx = filtered.length > 0 ? activeIdx % filtered.length : 0;
  const activePhoto = filtered[safeIdx] ?? null;

  const goNext = React.useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % filtered.length);
  }, [filtered.length]);

  const goPrev = React.useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  // Auto-advance spotlight gently when not paused and lightbox is closed
  React.useEffect(() => {
    if (prefersReduced || isPaused || lightboxOpen || filtered.length <= 1) return;
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, lightboxOpen, filtered.length, goNext]);

  // Keyboard navigation when lightbox is open
  React.useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, goNext, goPrev]);

  return (
    <section
      id="gallery"
      className="section-padding scroll-mt-20 relative overflow-hidden bg-surface-subtle text-brand-charcoal-dark"
    >
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-44 left-[-10%] absolute h-[480px] w-[480px] rounded-full opacity-50"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none -bottom-44 right-[-10%] absolute h-[440px] w-[440px] rounded-full"
      />

      <div className="container relative">
        {/* Header + centered sliding category tabs */}
        <div className="flex flex-col items-center text-center">
          <SectionHeader
            align="center"
            eyebrow="جولة مصورة"
            title="صور من داخل مركز نافذ للحجامة"
            subtitle="تعرّف على أجواء الاستقبال، غرف الاستشارة والعيادات، وواجهة المركز في الدمام كما هي على أرض الواقع."
          />

          <div
            role="tablist"
            aria-label="تصنيف صور المركز"
            className="mt-7 flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-surface-border bg-white p-1.5 shadow-sm"
          >
            {FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setActiveIdx(0);
                    setLightboxOpen(false);
                  }}
                  className={cn(
                    "relative shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "text-white"
                      : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-brand-crimson shadow-sm"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Spotlight Stage + Thumbnail Filmstrip */}
        {activePhoto && (
          <div
            className="mx-auto mt-9 max-w-5xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Large Featured Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-surface-border bg-white p-2 shadow-floating sm:p-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-brand-charcoal-dark sm:aspect-[16/9]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 980px"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle bottom gradient for caption legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-28 bg-gradient-to-t from-brand-charcoal-dark/85 via-brand-charcoal-dark/35 to-transparent sm:h-32"
                />

                {/* Top bar: counter + fullscreen expand button */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-brand-charcoal-dark/65 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Camera className="h-3.5 w-3.5 text-brand-crimson-muted" aria-hidden="true" />
                    <span>
                      {String(safeIdx + 1).padStart(2, "0")} /{" "}
                      {String(filtered.length).padStart(2, "0")}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="عرض الصورة بالحجم الكامل"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-brand-charcoal-dark/65 text-white backdrop-blur-sm transition-colors hover:bg-brand-crimson"
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Prev / Next floating arrows (RTL-aware) */}
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="الصورة السابقة"
                      className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-charcoal-dark/60 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-crimson sm:right-4 sm:h-11 sm:w-11"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="الصورة التالية"
                      className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-charcoal-dark/60 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-brand-crimson sm:left-4 sm:h-11 sm:w-11"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                {/* Bottom caption bar */}
                <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-end justify-between gap-3 text-white sm:inset-x-6 sm:bottom-5">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-brand-crimson px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      {CATEGORY_LABELS[activePhoto.category]}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold drop-shadow-sm sm:text-xl">
                      {activePhoto.caption}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="hidden items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-charcoal-dark sm:inline-flex"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>تكبير الصورة</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sleek Interactive Thumbnail Strip */}
            {/* {filtered.length > 1 && (
              <div
                aria-label="صور المعرض المصغرة"
                className="mt-4 flex items-center gap-3 overflow-x-auto px-1 py-1.5 sm:grid sm:grid-cols-4 md:grid-cols-7"
              >
                {filtered.map((img, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`عرض ${img.caption}`}
                      aria-pressed={isActive}
                      className={cn(
                        "group relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 sm:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",
                        isActive
                          ? "border-brand-crimson opacity-100 shadow-card ring-2 ring-brand-crimson/20"
                          : "border-transparent opacity-60 hover:opacity-95"
                      )}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 96px, 160px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            )} */}
          </div>
        )}
      </div>

      {/* Animated Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-charcoal-dark/92 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-brand-charcoal-dark shadow-2xl sm:max-h-[calc(100dvh-3rem)]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="إغلاق المعاينة"
                className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-brand-crimson"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] max-h-[calc(100dvh-8.5rem)] w-full min-h-0 shrink bg-black sm:aspect-[16/10] sm:max-h-[calc(100dvh-10rem)]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-white">
                <div>
                  <p className="text-sm font-bold sm:text-base">{activePhoto.caption}</p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {safeIdx + 1} من {filtered.length}
                  </p>
                </div>

                {filtered.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="الصورة السابقة"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-brand-crimson"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="الصورة التالية"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-brand-crimson"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
