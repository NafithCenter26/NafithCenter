import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Info } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderNotice } from "@/components/shared/placeholder-notice";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { buildPageMetadata, buildServiceJsonLd } from "@/utils/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "الخدمة غير موجودة",
      description: "لم يتم العثور على الخدمة المطلوبة.",
      path: `/services/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${service.title} في الدمام`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: service.imageAlt || service.title,
    keywords: [service.title, "الحجامة في الدمام", "مركز نافذ للحجامة"],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceJsonLd = buildServiceJsonLd(service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "الخدمات", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {service.isPlaceholder && (
                <PlaceholderNotice
                  title="هذه الصفحة قالب تنظيمي قيد الاعتماد"
                  description="لم يتم نشر أي وصف علاجي أو سعر أو مدة جلسة لهذه الخانة. يمكنك تعديل تفاصيلها مباشرة عبر ملف src/data/services.ts بعد موافقة إدارة المركز."
                  className="mb-8"
                />
              )}

              <div className="card-surface p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={service.isPlaceholder ? "pending" : "confirmed"}>
                    {service.statusLabel}
                  </Badge>
                  <Badge variant="neutral">{service.category}</Badge>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-brand-charcoal-dark">
                  نبذة تفصيلية
                </h2>
                <p className="mt-3 text-base leading-8 text-brand-charcoal-soft">
                  {service.description}
                </p>

                <h3 className="mt-8 text-lg font-bold text-brand-charcoal-dark">
                  أبرز النقاط التنظيمية
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-5 w-5 shrink-0 text-brand-crimson"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-7 text-brand-charcoal-soft sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  href="/services"
                  className={cn(buttonVariants({ variant: "ghost", size: "md" }))}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span>العودة إلى جميع الخدمات</span>
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="card-surface sticky top-28 p-6">
                <h3 className="text-lg font-bold text-brand-charcoal-dark">
                  معلومات سريعة
                </h3>
                <dl className="mt-4 space-y-4 border-t border-surface-border pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-brand-charcoal-muted">
                      الفئة المستهدفة
                    </dt>
                    <dd className="mt-1 font-medium text-brand-charcoal-dark">
                      {service.targetAudience}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-brand-charcoal-muted">
                      ملاحظة الحجز والتفاصيل
                    </dt>
                    <dd className="mt-1 flex items-start gap-2 text-xs leading-6 text-brand-charcoal-soft">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" aria-hidden="true" />
                      <span>{service.sessionNote}</span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3 border-t border-surface-border pt-5">
                  <WhatsAppButton
                    size="md"
                    label="استفسر واحجز عبر واتساب"
                    pendingLabel="التواصل والحجز"
                    className="w-full"
                  />
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "md" }),
                      "w-full"
                    )}
                  >
                    صفحة التواصل والمواعيد
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
