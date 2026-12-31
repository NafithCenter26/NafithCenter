import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { formatPhoneHref } from "@/utils/contact";

/**
 * Sticky floating call button positioned on the bottom-right side
 * (complementing FloatingWhatsApp on the bottom-left).
 */
export function FloatingCall() {
  const phoneHref = formatPhoneHref(siteConfig.contact.phoneNumber);

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-brand-crimson/30"
        style={{ animationDuration: "2.8s" }}
      />
      {phoneHref ? (
        <a
          href={phoneHref}
          aria-label="اتصل بنا الآن"
          title="اتصل بنا الآن"
          className="btn-sheen relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-crimson text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-crimson-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2 sm:h-14 sm:w-14"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      ) : (
        <Link
          href="/contact"
          aria-label="اتصل بنا الآن"
          title="اتصل بنا الآن"
          className="btn-sheen relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-crimson text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-crimson-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
