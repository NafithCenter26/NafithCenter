"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import { HeartbeatLine } from "@/components/motion/primitives";
import { formatPhoneHref } from "@/utils/contact";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const HERO_SLIDES = [
  {
    src: "/images/hero-cupping-session.jpg",
    alt: "إجراء جلسة الحجامة الطبية بأدوات معقمة وقفازات طبية في مركز نافذ للحجامة",
  },
  {
    src: "/images/hero-cupping-cups.jpg",
    alt: "كؤوس الحجامة الحديثة المعقمة ذات الاستخدام الواحد",
  },
  {
    src: "/images/hero-cupping-prep.jpg",
    alt: "تجهيز أدوات الحجامة الطبية والنبوية مع الفوط المعقمة",
  },
  {
    src: "/images/hero-cupping.jpg",
    alt: "كؤوس الحجامة الزجاجية المعقمة مرتبة على صينية طبية",
  },
] as const;

const SLIDE_INTERVAL_MS = 6500;

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = React.useState(0);
  const phoneHref = formatPhoneHref(siteConfig.contact.phoneNumber);

  React.useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const enter = (delay: number, y = 20) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE_OUT },
        };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-brand-charcoal-dark text-white sm:min-h-[460px] lg:min-h-[500px]">
      {/* Slow crossfading full-bleed background slideshow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.src}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
            animate={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1.09 }
            }
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: 1.8, ease: "easeInOut" },
              scale: { duration: SLIDE_INTERVAL_MS / 1000 + 2, ease: "linear" },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={currentSlide.src}
              alt={currentSlide.alt}
              fill
              priority={activeSlide === 0}
              sizes="100vw"
              className="brand-photo-grade object-cover object-center [backface-visibility:hidden]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Unified logo-palette overlay across all slides (charcoal #1B2021/#2A3030 + crimson #C41E28) */}
        <div className="brand-photo-tint-hero absolute inset-0" />
      </div>

      {/* Centered editorial content */}
      <div className="container relative z-10 flex flex-col items-center px-5 pb-20 pt-10 text-center sm:px-6 sm:pb-24 sm:pt-12 lg:pb-24 lg:pt-14">
        {/* Location + Live status badges */}
        <motion.div
          {...enter(0.06, 14)}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-crimson-muted" aria-hidden="true" />
            {siteConfig.city} • {siteConfig.region}
          </span>
          <LiveStatusBadge dept="men" compact />
        </motion.div>

        {/* Primary headline */}
        <motion.h1
          {...enter(0.14, 24)}
          className="mt-4 max-w-4xl text-3xl font-bold leading-[1.2] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)] sm:text-4xl md:text-5xl lg:text-[3.35rem]"
        >
          {siteConfig.name}
        </motion.h1>

        {/* Tagline + animated heartbeat accent */}
        <motion.div
          {...enter(0.24, 18)}
          className="mt-2.5 flex flex-col items-center sm:mt-3"
        >
          <p className="text-xl font-semibold text-brand-crimson-muted sm:text-2xl lg:text-3xl">
            {siteConfig.tagline}
          </p>
          <div className="mt-1.5 w-44 sm:w-56">
            <HeartbeatLine
              className="h-5 sm:h-6"
              strokeColor="#F5D5D8"
              opacity={0.75}
            />
          </div>
        </motion.div>

        {/* Supporting copy */}
        <motion.p
          {...enter(0.32, 18)}
          className="mt-3 max-w-2xl text-sm leading-7 text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)] sm:mt-4 sm:max-w-3xl sm:text-base sm:leading-8 lg:text-lg"
        >
          مركز نافذ للحجامة بالدمام، مركز متخصص بالحجامة الطبية والوقائية، مرخص
          رسمياً من وزارة الصحة، بإشراف كادر متخصص، مع أقسام منفصلة للرجال
          والنساء، وأدوات معقمة تستخدم لمرة واحدة، وبيئة هادئة توفر الخصوصية
          التامة. رؤيتنا: مواكبة العلم وإحياء السنة.
        </motion.p>

        {/* Dual prominent CTA buttons */}
        <motion.div
          {...enter(0.42, 18)}
          className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-8 sm:flex-row sm:gap-4"
        >
          <WhatsAppButton
            size="lg"
            label="احجز موعدك الآن"
            pendingLabel="احجز موعدك الآن"
            className="btn-sheen h-12 w-auto min-w-[210px] rounded-2xl border border-white/15 bg-gradient-to-l from-[#1F8A4C] to-[#19733F] px-7 py-3 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(31,138,76,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#19733F] hover:to-[#156235] sm:h-[52px] sm:min-w-[220px] sm:px-8 sm:text-base"
          />

          {phoneHref ? (
            <a
              href={phoneHref}
              aria-label="اتصل بنا الآن"
              className="btn-sheen inline-flex h-12 w-auto min-w-[210px] items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border border-white/20 bg-gradient-to-l from-brand-crimson to-brand-crimson-dark px-7 py-3 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(196,30,40,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:from-brand-crimson-dark hover:to-brand-crimson-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal-dark sm:h-[52px] sm:min-w-[220px] sm:px-8 sm:text-base"
            >
              <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>اتصل بنا الآن</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="btn-sheen inline-flex h-12 w-auto min-w-[210px] items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border border-white/20 bg-gradient-to-l from-brand-crimson to-brand-crimson-dark px-7 py-3 text-sm font-bold text-white shadow-[0_14px_34px_-10px_rgba(196,30,40,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:from-brand-crimson-dark hover:to-brand-crimson-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal-dark sm:h-[52px] sm:min-w-[220px] sm:px-8 sm:text-base"
            >
              <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>اتصل بنا الآن</span>
            </Link>
          )}
        </motion.div>

        {/* Subtle slideshow indicator dots */}
        <div
          className="mt-5 flex items-center justify-center gap-2 sm:mt-6"
          role="tablist"
          aria-label="صور الخلفية"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`عرض الصورة ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={
                  isActive
                    ? "h-2 w-7 rounded-full bg-white transition-all duration-300"
                    : "h-2 w-2 rounded-full bg-white/40 transition-all duration-300 hover:bg-white/70"
                }
              />
            );
          })}
        </div>
      </div>

      {/* Smooth layered white organic wave at the bottom of the hero image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,48 C240,92 480,10 720,44 C960,78 1200,18 1440,52 L1440,100 L0,100 Z"
            fill="rgba(255,255,255,0.28)"
          />
          <path
            d="M0,66 C260,18 520,96 780,58 C1040,20 1260,82 1440,46 L1440,100 L0,100 Z"
            fill="rgba(255,255,255,0.52)"
          />
          <path
            d="M0,74 C300,32 580,98 860,64 C1120,32 1300,82 1440,56 L1440,100 L0,100 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
