import { ShieldCheck, Clock, MapPin, CreditCard, Sparkles, Compass } from "lucide-react";

const items = [
  { icon: Compass, label: "نواكب العلم.. ونُحيي السُّنّة" },
  { icon: MapPin, label: "الدمام • المنطقة الشرقية" },
  { icon: ShieldCheck, label: "قسم مستقل للرجال والنساء" },
  { icon: Clock, label: "مواعيد واضحة ومنفصلة" },
  { icon: CreditCard, label: "الدفع عبر مدى (Mada) وVisa" },
  { icon: Sparkles, label: "بيئة صحية هادئة ومنظمة" },
];

export function BrandMarquee() {
  // Duplicate array once (2x) for seamless infinite loop with half the DOM nodes
  const track = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-b border-surface-border bg-white py-3.5 text-brand-charcoal"
      aria-label="أبرز مميزات مركز نافذ للحجامة"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
      />

      <div className="animate-nafith-marquee">
        {track.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 px-7 text-xs font-semibold text-brand-charcoal-soft sm:text-sm"
            >
              <Icon className="h-4 w-4 shrink-0 text-brand-crimson" aria-hidden="true" />
              <span className="whitespace-nowrap">{item.label}</span>
              <span
                aria-hidden="true"
                className="mr-5 h-1.5 w-1.5 rounded-full bg-brand-crimson/55"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
