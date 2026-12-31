import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Sparkles,
  HeartPulse,
  Activity,
  Stethoscope,
} from "lucide-react";
import { services } from "@/data/services";
import type { ServiceItem } from "@/types";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderNotice } from "@/components/shared/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata } from "@/utils/seo";

export const metadata = buildPageMetadata({
  title: "خدمات الحجامة في الدمام — الجافة والرطبة والمساجية والنسائية",
  description:
    "استعرض جميع خدمات مركز نافذ للحجامة بالدمام: الاستشارة الطبية المجانية، الحجامة الجافة، المساجية، الرطبة، الشاملة، والحجامة النسائية بخصوصية تامة.",
  path: "/services",
  keywords: [
    "خدمات الحجامة في الدمام",
    "الحجامة الجافة",
    "الحجامة الرطبة",
    "الحجامة النسائية بالدمام",
    "أنواع الحجامة",
  ],
});

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "shieldCheck":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "heartPulse":
      return <HeartPulse className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="الأقسام والخدمات"
        title="أقسام مركز نافذ للحجامة والخدمات المعتمدة"
        description="تعرّف على قسمَي الرجال والنساء وجميع خدمات الحجامة والاستشارة الطبية المتوفرة لدينا مع الأسعار المبدئية."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "الخدمات" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          {/* <PlaceholderNotice
            title="تنبيه مهم حول قائمة الخدمات"
            description="نُبرز حاليًا الأقسام المؤكدة (قسم الرجال وقسم النساء بمواعيدهما الرسمية). أما الخانات المعنونة بـ (بانتظار اعتماد المركز) فهي قوالب تنظيمية جاهزة لاستقبال قائمة الخدمات المعتمدة (مثل مواضع الحجامة أو أنواع الجلسات) فور إرسالها من إدارة المركز."
          /> */}

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service, idx) => (
              <FadeIn key={service.slug} delay={idx * 0.06}>
                <article className="card-surface-hover group flex h-full flex-col overflow-hidden">
                  {service.image && (
                    <Link
                      href={`/services/${service.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-surface-muted"
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        service.isPlaceholder
                          ? "bg-amber-50 text-amber-700"
                          : "bg-brand-crimson-soft text-brand-crimson"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {service.priceLabel && (
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                            service.priceLabel === "مجانًا"
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                              : "bg-brand-crimson-soft text-brand-crimson-dark ring-1 ring-brand-crimson-muted/70"
                          }`}
                        >
                          {service.priceLabel}
                        </span>
                      )}
                      <Badge variant={service.isPlaceholder ? "pending" : "confirmed"}>
                        {service.statusLabel}
                      </Badge>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-brand-charcoal-muted">
                    {service.category}
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold text-brand-charcoal-dark">
                    {service.title}
                  </h2>
                  {service.englishTitle && (
                    <p
                      dir="ltr"
                      className="mt-0.5 text-right text-xs font-medium text-brand-charcoal-muted"
                    >
                      {service.englishTitle}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-surface-border pt-4 text-xs text-brand-charcoal-soft sm:text-sm">
                    {service.highlights.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-crimson" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-crimson hover:text-brand-crimson-dark"
                    >
                      <span>تفاصيل أكثر</span>
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton size="sm" pendingLabel="استفسار وحجز" />
                  </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
