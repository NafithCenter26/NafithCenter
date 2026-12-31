import Image from "next/image";
import Link from "next/link";
import { Compass, Target, CheckCircle2, ArrowLeft, AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeader } from "@/components/shared/section-header";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { PlaceholderNotice } from "@/components/shared/placeholder-notice";
import { FadeIn } from "@/components/motion/fade-in";
import { siteConfig } from "@/data/site";
import { galleryImages } from "@/data/gallery";
import { buildPageMetadata } from "@/utils/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export const metadata = buildPageMetadata({
  title: "من نحن — الحجامة وفق السنة النبوية والوعي العلمي",
  description:
    "تعرّف على مركز نافذ للحجامة في الدمام، رؤيتنا في الممارسة المبنية على الوعي العلمي وإحياء السنة النبوية، ومعايير الجودة والسلامة والتعقيم داخل قسمَي الرجال والنساء.",
  path: "/about",
  keywords: [
    "مركز نافذ للحجامة",
    "الحجامة وفق السنة النبوية",
    "الجودة والسلامة والتعقيم",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="عن المركز"
        title={`من نحن — ${siteConfig.name}`}
        description="مركز متخصص في الحجامة بمدينة الدمام بالمملكة العربية السعودية، يجمع بين الهدوء والتنظيم ورؤية واضحة تنطلق من شعارنا: نواكب العلم.. ونُحيي السُّنّة."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "من نحن" },
        ]}
      />

      {/* Intro & brand showcase */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-7">
              <SectionHeader
                eyebrow="هويتنا وخبرتنا"
                title="مسيرة عريقة في الدمام مع التزام كامل بدقة المعلومات"
                subtitle="يُعد مركز نافذ للحجامة من أقدم مراكز الحجامة في مدينة الدمام ويحمل خبرة ممتدة في استقبال المراجعين من الدمام والمنطقة الشرقية."
              />

              <p className="mt-5 text-base leading-8 text-brand-charcoal-soft">
                نحرص في {siteConfig.name} على توفير تجربة مريحة ومنظمة تحترم خصوصية
                كل مراجع في قسمَي الرجال والنساء، وتضع وضوح المعلومة والشفافية في
                صدارة أولوياتها سواء في مواعيد العمل أو وسائل الدفع أو المحتوى التوعوي.
              </p>

              <PlaceholderNotice
                title="توثيق التواريخ والأرقام الرسمية"
                description="حرصًا على الدقة، لم يُدرج أي تاريخ تأسيس محدد أو أرقام إحصائية أو نبذة عن أعضاء الفريق الطبي بعد. ستُضاف هذه التفاصيل فور تأكيدها وتزويدنا بها من إدارة المركز."
                className="mt-6"
              />

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <WhatsAppButton size="md" />
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ variant: "outline", size: "md" }))}
                >
                  <span>تواصل مع الإدارة</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl border border-surface-border bg-surface-subtle p-8 text-center shadow-card">
                <div className="mx-auto max-w-[280px] rounded-2xl border border-surface-border bg-white p-6">
                  <Image
                    src="/images/logo-transparent.png"
                    alt={`الشعار الرسمي لـ ${siteConfig.name}`}
                    width={804}
                    height={575}
                    className="h-auto w-full object-contain"
                  />
                </div>
                <p className="mt-5 text-sm font-medium text-brand-charcoal-soft">
                  الهوية البصرية الرسمية وألوان الموقع مستمدة مباشرة من شعار المركز:
                  الأحمر القرمزي الهادئ والرمادي الفحمي مع مساحات بيضاء مريحة.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision & Goals */}
      <section className="section-padding border-y border-surface-border bg-surface-subtle">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <div className="card-surface flex h-full flex-col p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-crimson-soft text-brand-crimson">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-brand-charcoal-dark">
                  رؤية المركز
                </h2>
                <p className="mt-3 text-lg font-semibold text-brand-crimson">
                  {siteConfig.tagline}
                </p>
                <p className="mt-3 text-sm leading-8 text-brand-charcoal-soft sm:text-base">
                  {siteConfig.vision} نسعى إلى تقديم بيئة تعكس الثقة والاحترافية،
                  وتجمع بين التنظيم الصحي الحديث والتمسك بهدي السنة النبوية دون
                  مبالغة أو ادعاءات غير موثقة.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="card-surface flex h-full flex-col p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-charcoal text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-brand-charcoal-dark">
                  أهداف المركز
                </h2>
                <ul className="mt-4 space-y-3">
                  {siteConfig.goals.map((goal) => (
                    <li key={goal.title} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-brand-crimson"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-7 text-brand-charcoal-soft">
                        <strong className="text-brand-charcoal-dark">{goal.title}:</strong>{" "}
                        {goal.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Real photos gallery */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionHeader
            eyebrow="معرض الصور الحقيقية"
            title="جولة مصورة داخل مركز نافذ للحجامة بالدمام"
            subtitle="جميع الصور التالية هي صور حقيقية مرفقة من إدارة المركز وتعرض الواجهة الخارجية، الاستقبال، غرف الاستشارة والعيادات، ومنطقة الانتظار."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((img, idx) => (
              <FadeIn key={img.id} delay={idx * 0.04}>
                <figure className="card-surface overflow-hidden">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-4">
                    <p className="text-sm font-semibold text-brand-charcoal-dark">
                      {img.caption}
                    </p>
                    {img.needsReviewNote && (
                      <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] leading-5 text-amber-800">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{img.needsReviewNote}</span>
                      </p>
                    )}
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
