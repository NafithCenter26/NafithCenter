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
  Clock,
} from "lucide-react";
import { getCoreServices, services } from "@/data/services";
import type { ServiceItem } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

function ServiceCardIcon({ name }: { name: ServiceItem["iconName"] }) {
  const cls = "h-5 w-5";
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

export function ServicesPreview() {
  const menSection = services.find((s) => s.slug === "men-section");
  const womenSection = services.find((s) => s.slug === "women-section");
  const coreServices = getCoreServices();

  return (
    <section
      id="services"
      className="section-padding scroll-mt-20 border-b border-surface-border/60 bg-white"
    >
      <div className="container">
        

        {/* Core Services & Prices Showcase (Mobile: horizontal snap-scroll like Blog | Desktop: 3x2 grid) */}
        <div className="mt-14">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-brand-charcoal-dark sm:text-2xl">
                  خدمات المركز والأسعار
                </h3>
                <p className="mt-1.5 text-sm text-brand-charcoal-soft">
                  باقة متكاملة من جلسات الحجامة والاستشارة الطبية بإشراف مختصين.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-4 py-1.5 text-xs font-bold text-brand-crimson shadow-sm transition-colors hover:border-brand-crimson-muted hover:bg-brand-crimson-soft"
              >
                <span>تصفح جميع الخدمات</span>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div
            className={cn(
              "mt-6 -mx-5 flex gap-4 overflow-x-auto px-5 pb-3 snap-x snap-mandatory scroll-px-5",
              "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
              "sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0",
              "lg:grid-cols-3 lg:gap-6"
            )}
            aria-label="قائمة خدمات مركز نافذ للحجامة"
          >
            {coreServices.map((service) => {
              const isFree = service.priceLabel === "مجانًا";
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={cn(
                    "group relative flex shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-surface-border bg-white shadow-card transition-all duration-300",
                    "w-[82vw] max-w-[310px]",
                    "sm:w-auto sm:max-w-none",
                    "hover:-translate-y-1 hover:border-brand-crimson-muted hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
                  )}
                >
                  {/* Service cover image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                    {service.image && (
                      <Image
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        fill
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-charcoal-dark/45 via-transparent to-transparent"
                    />

                    {/* Floating icon + price pill */}
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/95 text-brand-crimson shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-brand-crimson group-hover:text-white">
                        <ServiceCardIcon name={service.iconName} />
                      </span>

                      {service.priceLabel && (
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm",
                            isFree
                              ? "bg-emerald-50/95 text-emerald-700 ring-1 ring-emerald-200"
                              : "bg-white/95 text-brand-crimson-dark ring-1 ring-brand-crimson-muted/70"
                          )}
                        >
                          {service.priceLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div>
                      <h4 className="text-base font-bold text-brand-charcoal-dark transition-colors group-hover:text-brand-crimson sm:text-lg">
                        {service.title}
                      </h4>
                      {service.englishTitle && (
                        <p
                          dir="ltr"
                          className="mt-0.5 text-right text-xs font-medium text-brand-charcoal-muted"
                        >
                          {service.englishTitle}
                        </p>
                      )}
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-7 text-brand-charcoal-soft">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-surface-border pt-3.5 text-xs font-semibold text-brand-crimson">
                      <span>تفاصيل الخدمة</span>
                      <ArrowLeft
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Subtle mobile swipe hint matching Blog section */}
          <p className="mt-2.5 text-center text-xs text-brand-charcoal-muted sm:hidden">
            اسحب يميناً ويساراً لتصفّح جميع الخدمات ←
          </p>
        </div>
      </div>
    </section>
  );
}
