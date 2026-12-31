import { CreditCard, ShieldCheck, Zap } from "lucide-react";
import { PaymentBadges } from "@/components/shared/payment-badges";
import {
  Reveal,
  HeartbeatLine,
} from "@/components/motion/primitives";


export function PaymentSection() {
  return (
    <section
      id="payment"
      className="section-padding scroll-mt-20 relative overflow-hidden bg-surface-subtle text-brand-charcoal-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none -bottom-40 left-[-10%] absolute h-[420px] w-[420px] rounded-full"
      />

      <div className="container relative">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-surface-border bg-white p-7 shadow-card sm:p-10 lg:p-12">
          <Reveal y={18} duration={0.55}>
            <div className="flex flex-col items-center justify-between gap-6 border-b border-surface-border pb-8 text-center lg:flex-row lg:text-right">
              <div>
                <span className="section-eyebrow">
                  <CreditCard className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                  سهولة الدفع
                </span>
                <h2 className="mt-3.5 text-2xl font-bold leading-snug text-brand-charcoal-dark sm:text-3xl">
                  وسائل دفع إلكترونية مريحة ومؤكدة
                </h2>
                <div className="mx-auto mt-2 w-40 lg:mx-0">
                  <HeartbeatLine className="h-5" strokeColor="#C41E28" opacity={0.7} />
                </div>
                <p className="mt-2.5 max-w-lg text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                  نوفر لك مرونة وسهولة السداد داخل مركز نافذ للحجامة عبر البطاقات
                  المعتمدة بكل أمان ويسر.
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-surface-border bg-surface-subtle/80 p-4 sm:p-5">
                <p className="mb-3 text-center text-xs font-semibold text-brand-charcoal-muted">
                  البطاقات المقبولة بالمركز
                </p>
                <PaymentBadges variant="light" className="justify-center" />
              </div>
            </div>
          </Reveal>

          
        </div>
      </div>
    </section>
  );
}
