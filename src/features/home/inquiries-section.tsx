import Link from "next/link";
import { MessageSquareHeart, Mail, Phone, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Reveal, HeartbeatLine } from "@/components/motion/primitives";
import { formatPhoneHref } from "@/utils/contact";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function InquiriesSection() {
  const phoneHref = formatPhoneHref(siteConfig.contact.phoneNumber);

  return (
    <section
      id="inquiries"
      className="section-padding scroll-mt-20 relative overflow-hidden bg-white text-brand-charcoal-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-35"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-40 left-[-10%] absolute h-[460px] w-[460px] rounded-full opacity-55"
      />

      <div className="container relative">
        <Reveal y={20} duration={0.55}>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-brand-crimson-muted/75 bg-gradient-to-br from-white via-brand-crimson-soft/35 to-surface-subtle p-7 shadow-card sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-brand-crimson via-brand-crimson-dark to-brand-charcoal"
            />

            <div className="flex flex-col items-center text-center">
              <span className="section-eyebrow bg-white">
                <MessageSquareHeart
                  className="h-3.5 w-3.5 text-brand-crimson"
                  aria-hidden="true"
                />
                خدمة الاستفسارات والشكاوى
              </span>

              <h2 className="mt-4 text-2xl font-bold leading-snug text-brand-charcoal-dark sm:text-3xl md:text-4xl">
                نسعد بسماع صوتك واستفساراتك
              </h2>

              <div className="mt-2.5 w-44 sm:w-52">
                <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
              </div>

              <p className="mt-3.5 max-w-2xl text-sm leading-8 text-brand-charcoal-soft sm:text-base">
                رأيك وملاحظاتك محل اهتمامنا الدائم؛ تواصل معنا مباشرة لأي استفسار أو
                مقترح أو شكوى عبر قنواتنا الرسمية لضمان أفضل خدمة تليق بك.
              </p>

              {/* Quick direct channels */}
              <div className="mt-7 flex w-full max-w-xl flex-wrap items-center justify-center gap-3">
                <WhatsAppButton
                  size="md"
                  label="واتساب مباشر"
                  className="rounded-xl px-6"
                />

                {phoneHref && (
                  <a
                    href={phoneHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "rounded-xl bg-white px-5"
                    )}
                  >
                    <Phone className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                    <span>اتصال هاتفي مباشر</span>
                  </a>
                )}

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "md" }),
                    "rounded-xl bg-white px-5"
                  )}
                >
                  <Mail className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                  <span>البريد الإلكتروني</span>
                </a>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "btn-sheen h-12 rounded-2xl px-8 text-sm font-bold shadow-[0_12px_28px_-10px_rgba(196,30,40,0.5)] transition-all duration-300 hover:-translate-y-0.5 sm:text-base"
                  )}
                >
                  <span>تقديم استفسار أو شكوى</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
