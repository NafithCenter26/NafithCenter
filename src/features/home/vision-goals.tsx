"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Compass } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  HeartbeatLine,
} from "@/components/motion/primitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    title: "الالتزام بالهدي النبوي برؤية عصرية",
    description:
      "نُحيي هذه السنة المباركة وفق ضوابطها الشرعية ومواضعها وأوقاتها الصحيحة، مع تقديمها بأسلوب راقٍ يعكس قيمتها الحقيقية ويسهم في تصحيح التصورات الخاطئة حولها.",
  },
  {
    title: "الممارسة المبنية على الدليل العلمي",
    description:
      "نستند إلى الدراسات والأبحاث الطبية لفهم التأثيرات الفسيولوجية للحجامة، ونحرص على تقديم خدمات مدروسة تراعي الأسس التشريحية والحالة الصحية الفردية لكل مراجع.",
  },
  {
    title: "الالتزام الصارم بمعايير السلامة والتعقيم",
    description:
      "نضع صحة المراجع في المقام الأول من خلال تطبيق معايير مكافحة العدوى، والاعتماد على الأدوات المعقمة ذات الاستخدام الواحد.",
  },
] as const;

export function VisionGoals() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="vision" className="section-padding scroll-mt-20 relative overflow-hidden bg-white text-brand-charcoal-dark">
      {/* Mobile-only soft cupping session background behind the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden"
      >
        <motion.div
          className="relative h-full w-full will-change-transform"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1.02, 1.08, 1.02] }
          }
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/images/hero-cupping-session.jpg"
            alt=""
            fill
            sizes="100vw"
            className="brand-photo-grade object-cover object-center opacity-50 [backface-visibility:hidden]"
          />
          <div className="brand-photo-tint absolute inset-0" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/92" />
      </div>

      {/* Subtle light architectural background accents matching the rest of the site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-clinic-grid opacity-40 lg:block"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none absolute -top-44 right-[-10%] h-[520px] w-[520px] rounded-full opacity-65"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none absolute -bottom-44 left-[-10%] h-[460px] w-[460px] rounded-full"
      />

      <div className="container relative">
        {/* On mobile: text on top, image below. On desktop (RTL): text on right, image on left */}
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* RIGHT column on desktop / TOP on mobile: Clean editorial vision copy */}
          <div className="lg:col-span-7">
            <Reveal y={20} duration={0.55}>
              <span className="section-eyebrow">
                <Compass className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                رؤيتنا
              </span>

              <h2 className="mt-3.5 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:mt-4 sm:text-4xl">
                نواكب العلم.. ونُحيي السُّنّة
              </h2>
              <div className="mt-2 max-w-[200px] sm:mt-2.5 sm:max-w-[230px]">
                <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
              </div>
            </Reveal>

            <Reveal delay={0.12} y={18} duration={0.55}>
              <p className="mt-4 text-sm leading-8 text-brand-charcoal-soft sm:text-[17px]">
                ينطلق مركز نافذ للحجامة من رؤية تجمع بين عراقة الطب النبوي وأحدث ما
                توصل إليه العلم الحديث؛ فنحن نرى في الحجامة ممارسة وقائية وعلاجية
                راسخة، تستحق أن تُقدَّم في إطار طبي متطور يجمع بين الأصالة والاحترافية.
              </p>

              <p className="mt-5 text-[15px] font-bold text-brand-charcoal-dark sm:mt-6 sm:text-lg">
                ونترجم هذه الرؤية على أرض الواقع من خلال المرتكزات التالية:
              </p>
            </Reveal>

            {/* Clean editorial paragraphs (no boxed cards) with staggered reveal */}
            <StaggerContainer
              className="mt-4 space-y-4 border-r-2 border-brand-crimson-muted pr-4 sm:pr-6"
              stagger={0.1}
              delayChildren={0.12}
            >
              {PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <p className="text-sm leading-8 text-brand-charcoal-soft sm:text-base">
                    <span
                      className="ml-2 inline-block h-2 w-2 rounded-full bg-brand-crimson align-middle"
                      aria-hidden="true"
                    />
                    <strong className="font-bold text-brand-charcoal-dark">
                      {pillar.title}:{" "}
                    </strong>
                    {pillar.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>

          </div>

          {/* LEFT column on desktop only (mobile shows the photo as a soft background behind text) */}
          <div className="hidden lg:col-span-5 lg:block">
            <motion.div
              initial={
                prefersReduced
                  ? undefined
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              whileInView={
                prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }
              }
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.68, ease: EASE_OUT }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group relative mx-auto max-w-md sm:max-w-lg lg:max-w-none"
            >
              {/* Decorative crimson offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 -z-10 rounded-[2rem] border border-brand-crimson-muted/65 bg-gradient-to-br from-brand-crimson-soft/75 via-transparent to-surface-muted/65 transition-transform duration-500 group-hover:scale-[1.01] sm:-inset-3 sm:rounded-[2.5rem]"
              />

              {/* Pure clean image frame */}
              <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-surface-border bg-white p-1.5 shadow-floating transition-[border-color,box-shadow] duration-500 group-hover:border-brand-crimson-muted group-hover:shadow-card-hover sm:rounded-[2rem] sm:p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.35rem] bg-surface-muted sm:rounded-[1.5rem] lg:aspect-[4/5]">
                  <motion.div
                    className="relative h-full w-full will-change-transform"
                    animate={
                      prefersReduced
                        ? undefined
                        : { scale: [1, 1.06, 1], y: [0, -5, 0] }
                    }
                    transition={{
                      duration: 14,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src="/images/hero-cupping-session.jpg"
                      alt="أخصائي يجري جلسة حجامة طبية لمراجع بأدوات معقمة وقفازات طبية"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="brand-photo-grade object-cover object-center [backface-visibility:hidden]"
                    />
                  </motion.div>

                  {/* Unified logo-palette color tint */}
                  <div
                    aria-hidden="true"
                    className="brand-photo-tint pointer-events-none absolute inset-0"
                  />

                  {/* Subtle diagonal glass sheen */}
                  {!prefersReduced && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ x: "-120%", opacity: 0 }}
                      animate={{ x: "140%", opacity: [0, 0.35, 0] }}
                      transition={{
                        duration: 2.3,
                        repeat: Infinity,
                        repeatDelay: 4.5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
