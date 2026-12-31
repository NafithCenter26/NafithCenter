"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { HeartbeatLine } from "@/components/motion/primitives";
import { siteConfig } from "@/data/site";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  const prefersReduced = useReducedMotion();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.label,
      ...(crumb.href
        ? {
            item:
              crumb.href === "/"
                ? siteConfig.siteUrl
                : `${siteConfig.siteUrl}${crumb.href}`,
          }
        : {}),
    })),
  };

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.52, delay, ease: EASE_OUT },
        };

  return (
    <section className="relative overflow-hidden border-b border-surface-border bg-gradient-to-b from-white via-[#FAFBFB] to-[#F3F6F7] bg-clinic-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div
        className="ambient-orb-crimson pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full"
        aria-hidden="true"
      />
      <div className="container relative py-14 md:py-20">
        <motion.nav
          {...enter(0)}
          aria-label="مسار التنقل"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-brand-charcoal-muted"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronLeft className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-brand-crimson">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-brand-charcoal">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        {eyebrow && (
          <motion.span {...enter(0.06)} className="section-eyebrow mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-crimson" aria-hidden="true" />
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          {...enter(0.12)}
          className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-brand-charcoal-dark sm:text-4xl lg:text-[2.65rem]"
        >
          {title}
        </motion.h1>
        <motion.div {...enter(0.18)} className="mt-3 max-w-[200px]">
          <HeartbeatLine className="h-5" opacity={0.55} />
        </motion.div>
        <motion.p
          {...enter(0.24)}
          className="mt-3 max-w-2xl text-base leading-8 text-brand-charcoal-soft md:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
