import Link from "next/link";
import {
  ArrowLeft,
  MessageSquareQuote,
  ExternalLink,
  Star,
  ThumbsUp,
  BadgeCheck,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { getGoogleReviewsSummary } from "@/utils/google-reviews";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

function StarRow({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const rounded = Math.round(rating);
  const iconCls = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, starIdx) => (
        <Star
          key={starIdx}
          className={cn(
            iconCls,
            starIdx < rounded
              ? "fill-amber-400 text-amber-400"
              : "fill-surface-muted text-surface-border-strong"
          )}
        />
      ))}
    </div>
  );
}

export async function ReviewsPreview() {
  const googleReviewsUrl = siteConfig.contact.googleReviewsUrl;
  const summary = await getGoogleReviewsSummary();
  const topReviews = summary.reviews.slice(0, 6);

  return (
    <section id="reviews" className="section-padding scroll-mt-20 bg-surface-subtle">
      <div className="container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="آراء المراجعين على Google"
              title="التقييمات لمركز نافذ للحجامة"
            />

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {/* Compact verified rating pill */}
              <div className="inline-flex items-center gap-3 rounded-2xl border border-surface-border bg-white px-4 py-2.5 shadow-sm">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold leading-none text-brand-charcoal-dark">
                    {summary.rating.toFixed(1)}
                  </span>
                  <span className="text-xs font-semibold text-brand-charcoal-muted">/ 5</span>
                </div>
                <div className="h-7 w-px bg-surface-border" aria-hidden="true" />
                <div>
                  <StarRow rating={summary.rating} />
                  <p className="mt-0.5 text-[11px] font-semibold text-brand-charcoal-soft">
                    من أصل {summary.totalReviews} تقييمًا
                  </p>
                </div>
              </div>

              <Link
                href="/reviews"
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "rounded-xl"
                )}
              >
                <span>عرض جميع التقييمات</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>

              {/* {googleReviewsUrl && (
                <a
                  href={googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "md" }),
                    "btn-sheen rounded-xl"
                  )}
                >
                  <span>خرائط Google</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )} */}
            </div>
          </div>
        </Reveal>

        <StaggerContainer
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 pt-1 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
          stagger={0.07}
        >
          {topReviews.map((review) => (
            <StaggerItem
              key={review.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={review.rating ?? 5} />
                    <Badge variant="neutral" className="text-[11px]">
                      {review.dateLabel}
                    </Badge>
                  </div>

                  <MessageSquareQuote
                    className="mt-5 h-6 w-6 text-brand-crimson/35 transition-colors group-hover:text-brand-crimson/70"
                    aria-hidden="true"
                  />
                  <p className="mt-3 line-clamp-6 whitespace-pre-line text-sm leading-7 text-brand-charcoal-soft">
                    {review.comment}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-surface-border pt-4">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate text-xs font-bold text-brand-charcoal-dark">
                      <span className="truncate">{review.reviewerName}</span>
                      {review.isLocalGuide && (
                        <BadgeCheck
                          className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                          aria-label="مرشد محلي على Google"
                        />
                      )}
                    </p>
                    {review.authorMeta && (
                      <p className="mt-0.5 truncate text-[11px] text-brand-charcoal-muted">
                        {review.authorMeta}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {review.likesCount && review.likesCount > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold text-brand-charcoal-soft">
                        <ThumbsUp className="h-3 w-3 text-brand-crimson/70" aria-hidden="true" />
                        {review.likesCount}
                      </span>
                    ) : null}
                    <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[10px] font-bold text-brand-charcoal-muted">
                      Google Maps
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

       
      </div>
    </section>
  );
}
