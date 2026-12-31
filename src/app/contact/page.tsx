import { Mail, MapPin, Clock, Phone, ExternalLink, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { workingHours } from "@/data/hours";
import { PageHero } from "@/components/shared/page-hero";
import { SocialLinksRow, WhatsAppIcon } from "@/components/shared/social-icons";
import { ContactFormClient } from "@/features/contact/contact-form-client";
import { PaymentBadges } from "@/components/shared/payment-badges";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { buildWhatsAppUrl, formatPhoneHref } from "@/utils/contact";
import { buildPageMetadata } from "@/utils/seo";
import { cn } from "@/utils/cn";

export const metadata = buildPageMetadata({
  title: "حجز موعد حجامة بالدمام — التواصل والموقع والمواعيد",
  description:
    "تواصل مع مركز نافذ للحجامة في حي الشعلة بالدمام لحجز موعد حجامة، والاطلاع على مواعيد قسمَي الرجال والنساء وخريطة الوصول لخدمة الدمام والخبر والظهران.",
  path: "/contact",
  keywords: [
    "حجز موعد حجامة بالدمام",
    "مركز حجامة قريب مني",
    "موقع مركز نافذ للحجامة",
    "حجامة حي الشعلة الدمام",
  ],
});

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "السلام عليكم، أرغب في الاستفسار أو حجز موعد في مركز نافذ للحجامة بالدمام."
  );
  const phoneHref = formatPhoneHref(siteConfig.contact.phoneNumber);

  return (
    <>
      <PageHero
        eyebrow="تواصل معنا"
        title="قنوات التواصل الرسمية والموقع ومواعيد العمل"
        description="نسعد بتواصلك للاستفسارات العامة، المقترحات، أو الشكاوى، مع التزام كامل بحماية الخصوصية وعدم جمع أي بيانات طبية عبر الموقع."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "تواصل معنا" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact cards */}
            <div className="space-y-6 lg:col-span-5">
              {/* WhatsApp primary block */}
              <div
                id="whatsapp"
                className={cn(
                  "scroll-mt-28 rounded-3xl border p-6 sm:p-7",
                  whatsappUrl
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-brand-crimson-muted bg-brand-crimson-soft/40"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-2xl text-white",
                        whatsappUrl ? "bg-[#1F8A4C]" : "bg-brand-crimson"
                      )}
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-brand-charcoal-dark">
                        واتساب والحجز المباشر
                      </h2>
                      <p className="text-xs text-brand-charcoal-soft">
                        {whatsappUrl
                          ? "متاح الآن للتواصل والحجز المباشر"
                          : "الوسيلة الأساسية للحجز والاستفسار"}
                      </p>
                    </div>
                  </div>
                  <Badge variant={whatsappUrl ? "confirmed" : "pending"}>
                    {whatsappUrl ? "مفعّل" : "قيد التفعيل"}
                  </Badge>
                </div>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "whatsapp", size: "lg" }),
                      "btn-sheen mt-5 w-full"
                    )}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>تواصل الآن عبر واتساب</span>
                  </a>
                ) : (
                  <p className="mt-4 rounded-xl border border-amber-200 bg-white/80 p-3.5 text-xs leading-6 text-amber-900">
                    لا نستخدم أرقامًا تجريبية أو غير مؤكدة. سيظهر زر واتساب المباشر
                    ورقم الاتصال فور تزويدنا بالأرقام الرسمية للمركز في ملف{" "}
                    <code className="font-semibold">src/data/site.ts</code>.
                  </p>
                )}
              </div>

              {/* Direct contact info */}
              <div className="card-surface space-y-5 p-6 sm:p-7">
                <h2 className="text-lg font-bold text-brand-charcoal-dark">
                  بيانات التواصل الرسمية
                </h2>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-muted">
                      البريد الإلكتروني
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 block text-sm font-semibold text-brand-charcoal-dark hover:text-brand-crimson"
                    >
                      راسلنا عبر البريد الإلكتروني
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-muted">
                      الاتصال الهاتفي
                    </p>
                    {phoneHref ? (
                      <a
                        href={phoneHref}
                        className="mt-0.5 block text-sm font-semibold text-brand-charcoal-dark hover:text-brand-crimson"
                      >
                        اتصل الآن بالمركز
                      </a>
                    ) : (
                      <span className="mt-1 inline-block">
                        <Badge variant="pending">بانتظار الرقم الرسمي</Badge>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-brand-charcoal-muted">
                      الموقع الجغرافي
                    </p>
                    {siteConfig.contact.googleMapsUrl ? (
                      <a
                        href={siteConfig.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-charcoal-dark transition-colors hover:text-brand-crimson"
                      >
                        <span>
                          {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-brand-crimson" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-semibold text-brand-charcoal-dark">
                        {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                      </p>
                    )}
                    {!siteConfig.contact.streetAddress && (
                      <p className="mt-0.5 text-xs text-amber-700">
                        العنوان التفصيلي قيد الإضافة بعد التأكيد
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-surface-border pt-4">
                  <p className="mb-2.5 text-xs font-semibold text-brand-charcoal-muted">
                    حسابات التواصل الاجتماعي
                  </p>
                  <SocialLinksRow variant="light" includeEmail />
                </div>

                <div className="border-t border-surface-border pt-4">
                  <p className="mb-2.5 text-xs font-semibold text-brand-charcoal-muted">
                    وسائل الدفع المتاحة
                  </p>
                  <PaymentBadges variant="light" />
                </div>
              </div>
            </div>

            {/* Message composer */}
            <div className="lg:col-span-7">
              <div className="card-surface p-6 sm:p-8">
                <h2 className="text-xl font-bold text-brand-charcoal-dark sm:text-2xl">
                  الشكاوى والمقترحات والاستفسارات العامة
                </h2>
                {/* <p className="mt-2 text-sm leading-7 text-brand-charcoal-soft">
                  جهّز رسالتك لإرسالها مباشرة عبر البريد الإلكتروني أو واتساب (فور
                  تفعيل الرقم الرسمي).
                </p> */}

                <div className="mt-6">
                  <ContactFormClient />
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours + Google Maps */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="flex items-center gap-2 text-xl font-bold text-brand-charcoal-dark">
                <Clock className="h-5 w-5 text-brand-crimson" aria-hidden="true" />
                مواعيد العمل الرسمية
              </h2>
              {workingHours.map((dept) => (
                <div key={dept.id} className="card-surface p-5">
                  <h3 className="text-base font-bold text-brand-charcoal-dark">
                    {dept.title}
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {dept.rows.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-wrap items-center justify-between gap-2 text-sm"
                      >
                        <span className="font-medium text-brand-charcoal-soft">
                          {row.days}
                        </span>
                        {row.isPending ? (
                          <Badge variant="pending">{row.hours}</Badge>
                        ) : (
                          <span className="font-semibold text-brand-crimson">
                            {row.hours}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  {dept.note && (
                    <p className="mt-3 flex items-start gap-1.5 text-xs text-amber-800">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{dept.note}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              
              {siteConfig.contact.googleMapsEmbedUrl ? (
                <div className="space-y-3">
                  <div className="card-surface overflow-hidden p-2">
                    <iframe
                      src={siteConfig.contact.googleMapsEmbedUrl}
                      title={`موقع ${siteConfig.name} على خرائط Google`}
                      className="h-[340px] w-full rounded-2xl border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-[340px] flex-col items-center justify-center rounded-3xl border border-dashed border-surface-border-strong bg-surface-subtle p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-crimson-soft text-brand-crimson">
                    <MapPin className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-charcoal-dark">
                    خريطة الموقع قيد الربط
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-7 text-brand-charcoal-soft">
                    أضف رابط التضمين الرسمي من Google Maps داخل{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 text-xs text-brand-charcoal">
                      src/data/site.ts
                    </code>{" "}
                    ليظهر الموقع التفاعلي هنا مباشرة.
                  </p>
                  {siteConfig.contact.googleMapsUrl ? (
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "primary", size: "md" }),
                        "mt-5"
                      )}
                    >
                      <span>فتح في خرائط Google</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Badge variant="pending" className="mt-4">
                      بانتظار رابط Google Maps المعتمد
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
