import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen } from "lucide-react";
import { getAllArticles } from "@/utils/articles";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function LatestArticles() {
  const allArticles = getAllArticles();
  const featuredArticles = allArticles.slice(0, 4);
  const totalCount = allArticles.length;

  return (
    <section
      id="articles"
      className="section-padding relative scroll-mt-20 overflow-hidden bg-surface-subtle"
    >
      {/* Subtle ambient background accents matching the site identity */}
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none absolute -top-24 left-0 h-72 w-72 rounded-full opacity-45"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full opacity-35"
      />

      <div className="container relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="المدونة التوعوية"
              title="المدونة"
            />
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "outline", size: "md" }),
                "shrink-0 rounded-xl bg-white"
              )}
            >
              <BookOpen className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
              <span>جميع المقالات </span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Mobile: horizontal snap-scroll of 4 cards | Tablet: 2x2 grid | Desktop: 4-in-a-row */}
        <div
          className={cn(
            "mt-9 -mx-5 flex gap-4 overflow-x-auto px-5 pb-3 snap-x snap-mandatory scroll-px-5",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0",
            "lg:grid-cols-4 lg:gap-5"
          )}
          aria-label="أحدث مقالات المدونة"
        >
          {featuredArticles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              aria-label={`اقرأ مقال: ${article.title}`}
              className={cn(
                "group relative block shrink-0 snap-start overflow-hidden rounded-[1.5rem] border border-surface-border/80 bg-brand-charcoal-dark shadow-card transition-all duration-300",
                "w-[78vw] max-w-[300px] aspect-[4/5]",
                "sm:w-auto sm:max-w-none sm:aspect-[4/4.6]",
                "hover:-translate-y-1 hover:border-brand-crimson/40 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 sm:rounded-[1.75rem]"
              )}
            >
              {article.coverImage ? (
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt || article.title}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
                  priority={index < 2}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-brand-crimson-soft text-brand-crimson">
                  <span className="text-sm font-semibold">مركز نافذ للحجامة</span>
                </div>
              )}

              {/* Elegant gradient vignette for clear readability */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-dark/90 via-brand-charcoal-dark/25 to-transparent transition-opacity duration-300 group-hover:from-brand-charcoal-dark/95"
              />

              {/* Top badge */}
              <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-brand-charcoal-dark shadow-sm backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-brand-crimson"
                    aria-hidden="true"
                  />
                  {article.category}
                </span>

                
              </div>

              {/* Bottom title & arrow */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-[15px]">
                  {article.title}
                </h3>
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-crimson text-white shadow-md transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-brand-crimson-dark"
                  aria-hidden="true"
                >
                  <ArrowLeft className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        

        {/* Bottom CTA to view all 9 articles */}
        {totalCount > 4 && (
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "primary", size: "md" }),
                "rounded-xl shadow-sm"
              )}
            >
              <span>تصفّح جميع المقالات </span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
