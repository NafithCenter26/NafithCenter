import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { faqCategories, faqItems } from "@/data/faqs";
import { PageHero } from "@/components/shared/page-hero";
import { FaqAccordionClient } from "@/features/faq/faq-accordion-client";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { buildFaqJsonLd, buildPageMetadata } from "@/utils/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export const metadata = buildPageMetadata({
  title: "الأسئلة الشائعة عن الحجامة وفوائدها ومواضعها",
  description:
    "إجابات واضحة وتوعوية على أكثر الأسئلة تداولًا حول فوائد الحجامة، أنواعها، مواضعها، أيام الحجامة، وسلامتها في مركز نافذ للحجامة بالدمام.",
  path: "/faq",
  keywords: [
    "أسئلة شائعة عن الحجامة",
    "فوائد الحجامة",
    "مواضع الحجامة",
    "أيام الحجامة",
  ],
});

export default function FaqPage() {
  const faqJsonLd = buildFaqJsonLd(faqItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="الأسئلة الشائعة"
        title="إجابات شاملة على أكثر الأسئلة تداولًا"
        description="جمعنا لك إجابات واضحة على جميع الاستفسارات الشائعة حول الحجامة وفوائدها وسلامتها والفئات المناسبة في مركز نافذ للحجامة."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "الأسئلة الشائعة" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <FaqAccordionClient categories={faqCategories} items={faqItems} />

            <div className="mt-12 rounded-3xl border border-surface-border bg-surface-subtle p-7 text-center sm:p-8">
              <h2 className="text-xl font-bold text-brand-charcoal-dark">
                لم تجد إجابة لسؤالك؟
              </h2>
              <p className="mt-2 text-sm leading-7 text-brand-charcoal-soft">
                يسعدنا تواصلك معنا للاستفسار العام عن المواعيد أو الأقسام أو تقديم المقترحات.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <WhatsAppButton size="md" />
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ variant: "outline", size: "md" }))}
                >
                  <span>صفحة التواصل</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
