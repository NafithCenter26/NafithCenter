"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Target,
  BookOpen,
  FlaskConical,
  ShieldCheck,
  TrendingUp,
  HeartHandshake,
} from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  HeartbeatLine,
} from "@/components/motion/primitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const GOALS = [
  {
    number: "01",
    icon: BookOpen,
    title: "إحياء السنة النبوية",
    description: "نشر ثقافة الحجامة وفق الهدي النبوي الصحيح.",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "مواكبة العلم",
    description:
      "تطبيق أحدث المعارف والممارسات الطبية المبنية على الأدلة العلمية.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "سلامة المراجعين",
    description: "الالتزام بأعلى معايير الجودة والتعقيم ومكافحة العدوى.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "التطوير المستمر",
    description: "رفع كفاءة الكوادر الطبية ومواكبة التطورات في المجال.",
  },
  {
    number: "05",
    icon: HeartHandshake,
    title: "رضا المراجعين",
    description: "تقديم تجربة صحية متميزة تقوم على الثقة والاهتمام والخصوصية.",
  },
] as const;

export function GoalsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="goals" className="section-padding scroll-mt-20 relative overflow-hidden bg-surface-subtle text-brand-charcoal-dark">
      {/* Mobile-only soft cupping preparation background behind the text */}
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
            src="/images/hero-cupping-prep.jpg"
            alt=""
            fill
            sizes="100vw"
            className="brand-photo-grade object-cover object-center opacity-45 [backface-visibility:hidden]"
          />
          <div className="brand-photo-tint absolute inset-0" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-surface-subtle/92 via-surface-subtle/82 to-surface-subtle/94" />
      </div>

      {/* Subtle architectural background accents on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-dot-pattern opacity-45 lg:block"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none absolute -bottom-44 right-[-10%] h-[480px] w-[480px] rounded-full opacity-55"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none absolute -top-44 left-[-10%] h-[460px] w-[460px] rounded-full"
      />

      <div className="container relative">
        {/* Opposite desktop balance from VisionGoals: Image on RIGHT (5 cols), Numbered timeline on LEFT (7 cols) */}
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* RIGHT column (desktop only): Clean cupping preparation image */}
          <div className="hidden lg:col-span-5 lg:block">
            <motion.div
              initial={
                prefersReduced
                  ? undefined
                  : { opacity: 0, x: 24, scale: 0.96 }
              }
              whileInView={
                prefersReduced ? undefined : { opacity: 1, x: 0, scale: 1 }
              }
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.72, ease: EASE_OUT }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group relative"
            >
              {/* Decorative offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] border border-brand-crimson-muted/70 bg-gradient-to-bl from-brand-crimson-soft/75 via-white/50 to-surface-muted/70 transition-transform duration-500 group-hover:scale-[1.01]"
              />

              <div className="relative isolate overflow-hidden rounded-[2rem] border border-surface-border bg-white p-2 shadow-floating transition-[border-color,box-shadow] duration-500 group-hover:border-brand-crimson-muted group-hover:shadow-card-hover">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-surface-muted">
                  <motion.div
                    className="relative h-full w-full will-change-transform"
                    animate={
                      prefersReduced
                        ? undefined
                        : { scale: [1, 1.06, 1], y: [0, -5, 0] }
                    }
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src="/images/hero-cupping-prep.jpg"
                      alt="تجهيز أدوات الحجامة الطبية والوقائية وفق أعلى معايير التعقيم"
                      fill
                      sizes="40vw"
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
                        repeatDelay: 5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* LEFT column on desktop / FULL on mobile: Editorial numbered timeline */}
          <div className="lg:col-span-7">
            <Reveal y={20} duration={0.55}>
              <span className="section-eyebrow bg-white">
                <Target className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                أهدافنا
              </span>

              <h2 className="mt-3.5 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:mt-4 sm:text-4xl">
                نواكب العلم.. ونُحيي السُّنّة
              </h2>
              <div className="mt-2 max-w-[200px] sm:mt-2.5 sm:max-w-[230px]">
                <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
              </div>
            </Reveal>

            <Reveal delay={0.1} y={16} duration={0.55}>
              <p className="mt-4 text-sm leading-8 text-brand-charcoal-soft sm:text-[17px]">
                نسعى في مركز نافذ للحجامة إلى تحقيق التميز والارتقاء بجودة
                خدماتنا، من خلال مجموعة من الأهداف:
              </p>
            </Reveal>

            {/* Clean connected numbered list (distinct from VisionGoals) */}
            <StaggerContainer
              className="relative mt-6 space-y-5 sm:mt-7 sm:space-y-6"
              stagger={0.09}
              delayChildren={0.1}
            >
              {/* Subtle vertical connector line running behind the numbered badges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-[21px] top-5 w-px bg-gradient-to-b from-brand-crimson/40 via-brand-crimson-muted to-transparent sm:right-[23px]"
              />

              {GOALS.map((goal) => {
                const Icon = goal.icon;
                return (
                  <StaggerItem key={goal.number}>
                    <div className="group relative flex items-start gap-4 transition-transform duration-300 hover:-translate-x-1 sm:gap-5">
                      {/* Numbered step circle */}
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-crimson-muted/80 bg-white text-brand-crimson shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-brand-crimson group-hover:bg-brand-crimson group-hover:text-white group-hover:shadow-card sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      {/* Clean editorial text row */}
                      <div className="min-w-0 flex-1 border-b border-surface-border/70 pb-4 group-last:border-b-0 group-last:pb-0 sm:pb-5">
                        <div className="flex items-baseline gap-2.5">
                         
                          <h3 className="text-[15px] font-bold text-brand-charcoal-dark transition-colors duration-300 group-hover:text-brand-crimson sm:text-lg">
                            {goal.title}
                          </h3>
                        </div>
                        <p className="mt-1 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
