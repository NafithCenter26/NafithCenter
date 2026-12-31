import Link from "next/link";
import { HelpCircle, ArrowLeft } from "lucide-react";
import { faqItems } from "@/data/faqs";
import { Reveal, HeartbeatLine } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

/**
 * Clean homepage CTA pointing to the full /faq page
 * (intentionally keeps all 48 questions inside /faq only).
 */
export function FaqPreview() {
  return (
    <section id="faq" className="section-padding scroll-mt-20 relative overflow-hidden bg-white text-brand-charcoal-dark">
      {/* Subtle architectural accents matching the logo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-35"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-40 right-[-10%] absolute h-[460px] w-[460px] rounded-full opacity-55"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none -bottom-40 left-[-10%] absolute h-[420px] w-[420px] rounded-full"
      />

      <div className="container relative">
        <Reveal y={20} duration={0.55}>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-brand-crimson-muted/75 bg-gradient-to-br from-white via-brand-crimson-soft/40 to-surface-subtle p-8 text-center shadow-card sm:p-12">
            {/* Soft top accent line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-brand-crimson via-brand-crimson-dark to-brand-charcoal"
            />

            <span className="section-eyebrow bg-white">
              <HelpCircle className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
              الأسئلة الشائعة
            </span>

            <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:text-3xl md:text-4xl">
              لديك استفسار حول الحجامة؟
            </h2>

            <div className="mx-auto mt-2.5 w-44 sm:w-52">
              <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
            </div>

            {/* <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-brand-charcoal-soft sm:text-base">
              جمعنا لك إجابات واضحة وموثوقة على {faqItems.length} سؤالًا حول
              الحجامة وفوائدها وسلامتها والفئات المناسبة في صفحة مخصصة ومنظمة
              مع إمكانية البحث والتصنيف.
            </p> */}

            <div className="mt-8 flex justify-center">
              <Link
                href="/faq"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "btn-sheen h-12 rounded-2xl px-8 text-sm font-bold shadow-[0_12px_28px_-10px_rgba(196,30,40,0.5)] transition-all duration-300 hover:-translate-y-0.5 sm:h-[52px] sm:text-base"
                )}
              >
                <span>عرض جميع الأسئلة الشائعة</span>
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
