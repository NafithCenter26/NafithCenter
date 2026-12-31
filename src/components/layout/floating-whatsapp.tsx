import Link from "next/link";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { buildWhatsAppUrl } from "@/utils/contact";

/**
 * Sticky floating action button with subtle breathing pulse ring
 * for effortless mobile & desktop access to booking/contact.
 */
export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "السلام عليكم، أرغب في الاستفسار أو حجز موعد في مركز نافذ للحجامة بالدمام."
  );

  if (url) {
    return (
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-5 sm:left-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-[#1F8A4C]/30"
          style={{ animationDuration: "2.8s" }}
        />
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="التواصل والحجز عبر واتساب"
          className="btn-sheen relative inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#1F8A4C] px-0 text-sm font-semibold text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#19733F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F8A4C] focus-visible:ring-offset-2 sm:h-14 sm:w-auto sm:px-5"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">احجز عبر واتساب</span>
        </a>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 left-5 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-brand-crimson/25"
        style={{ animationDuration: "2.8s" }}
      />
      <Link
        href="/contact#whatsapp"
        aria-label="التواصل والحجز مع مركز نافذ للحجامة"
        className="btn-sheen relative inline-flex items-center gap-2 rounded-full bg-brand-crimson px-4 py-3 text-sm font-semibold text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-crimson-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden sm:inline">تواصل للحجز</span>
      </Link>
    </div>
  );
}
