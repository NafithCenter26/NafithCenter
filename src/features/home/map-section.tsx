import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, HeartbeatLine } from "@/components/motion/primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function MapSection() {
  return (
    <section
      id="location-map"
      className="section-padding scroll-mt-20 relative overflow-hidden bg-white text-brand-charcoal-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-44 right-[-10%] absolute h-[460px] w-[460px] rounded-full opacity-50"
      />

      <div className="container relative">
        <Reveal y={20} duration={0.55}>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="section-eyebrow">
              <MapPin className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
              موقعنا على الخريطة
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:text-3xl md:text-4xl">
              تفضل بزيارة مركز نافذ للحجامة
            </h2>
            <div className="mt-2.5 w-44 sm:w-52">
              <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
            </div>
            <p className="mt-3 text-sm leading-7 text-brand-charcoal-soft sm:text-base">
              {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={18} duration={0.6} className="mx-auto mt-9 max-w-5xl">
          <div className="overflow-hidden rounded-[2rem] border border-surface-border bg-white p-2 shadow-floating sm:p-2.5">
            {siteConfig.contact.googleMapsEmbedUrl ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-surface-muted sm:aspect-[16/8]">
                <iframe
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  title={`موقع ${siteConfig.name} على خرائط Google`}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[1.5rem] bg-surface-subtle p-8 text-center">
                <MapPin className="h-10 w-10 text-brand-crimson" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-brand-charcoal-dark">
                  {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                </p>
              </div>
            )}

            <div className="mt-3 flex flex-col items-center justify-between gap-3 rounded-2xl bg-surface-subtle px-5 py-4 sm:flex-row">
              <div className="flex items-center gap-2.5 text-center sm:text-right">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-crimson-soft text-brand-crimson">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-brand-charcoal-muted">
                    العنوان الرسمي
                  </p>
                  <p className="text-sm font-bold text-brand-charcoal-dark">
                    {siteConfig.contact.streetAddress || siteConfig.fullLocationLabel}
                  </p>
                </div>
              </div>

              {siteConfig.contact.googleMapsUrl && (
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "md" }),
                    "btn-sheen w-full shrink-0 rounded-xl sm:w-auto"
                  )}
                >
                  <span>فتح الاتجاهات في Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
