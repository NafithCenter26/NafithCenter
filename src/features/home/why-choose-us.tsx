import { Award } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  HeartbeatLine,
} from "@/components/motion/primitives";

const REASONS = [
  {
    title: "الأقدم والأكثر خبرة",
    description:
      "نمتلك سجلاً طويلاً وخبرة متراكمة تجعلنا من رواد الحجامة في المنطقة الشرقية، مما يمنحك الطمأنينة بأنك بين أيدٍ أمينة ومحترفة.",
  },
  {
    title: "نواكب العلم ونحيي السنة",
    description:
      "ندمج بين الهدي النبوي الشريف في تطبيق الحجامة وأحدث الأبحاث والممارسات الطبية الحديثة لضمان أفضل النتائج العلاجية والوقائية.",
  },
  {
    title: "أعلى معايير التعقيم والسلامة",
    description:
      "نستخدم أدوات معقمة ذات استخدام واحد لكل مراجع، ونطبق بروتوكولات طبية صارمة تضمن بيئة صحية وآمنة تماماً.",
  },
  {
    title: "كادر طبي مرخص ومؤهل",
    description:
      "يشرف على جلستك نخبة من الممارسين الصحيين المعتمدين، مع تقييم دقيق لحالتك الصحية قبل البدء وتقديم إرشادات مخصصة لما بعد الجلسة.",
  },
  {
    title: "خصوصية وراحة تامة",
    description:
      "نوفر لك بيئة هادئة ومجهزة بأعلى مستويات الراحة والخصوصية لتجربة استشفاء متكاملة.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding scroll-mt-20 relative overflow-hidden bg-white text-brand-charcoal-dark">
      {/* Subtle architectural background accents matching the site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-clinic-grid opacity-35"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-crimson pointer-events-none -top-40 left-[-10%] absolute h-[480px] w-[480px] rounded-full opacity-55"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-charcoal pointer-events-none -bottom-40 right-[-10%] absolute h-[440px] w-[440px] rounded-full"
      />

      <div className="container relative">
        <div className="mx-auto max-w-3xl">
          <Reveal y={20} duration={0.55}>
            <div className="flex flex-col items-center text-center">
              <span className="section-eyebrow">
                <Award className="h-3.5 w-3.5 text-brand-crimson" aria-hidden="true" />
                مميزات المركز
              </span>

              <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-brand-charcoal-dark sm:text-3xl md:text-4xl">
                لماذا تختار مركز نافذ للحجامة؟
              </h2>

              <div className="mt-2.5 w-48 sm:w-56">
                <HeartbeatLine className="h-5 sm:h-6" strokeColor="#C41E28" opacity={0.75} />
              </div>
            </div>
          </Reveal>

          {/* Clean editorial paragraphs (no boxed cards) */}
          <StaggerContainer
            className="mt-8 space-y-5 border-r-2 border-brand-crimson-muted pr-4 sm:mt-10 sm:space-y-6 sm:pr-6"
            stagger={0.09}
            delayChildren={0.08}
          >
            {REASONS.map((item) => (
              <StaggerItem key={item.title}>
                <p className="text-sm leading-8 text-brand-charcoal-soft sm:text-base sm:leading-9">
                  <span
                    className="ml-2 inline-block h-2 w-2 rounded-full bg-brand-crimson align-middle"
                    aria-hidden="true"
                  />
                  <strong className="font-bold text-brand-charcoal-dark">
                    {item.title}:{" "}
                  </strong>
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Closing statement */}
          <Reveal delay={0.2} y={14} duration={0.55}>
            <p className="mt-8 border-t border-surface-border pt-6 text-center text-base font-bold leading-8 text-brand-crimson sm:mt-10 sm:text-lg">
              في مركز نافذ.. صحتك أمانة، وخبرتنا تضمن لك الأفضل.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
