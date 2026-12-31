import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/utils/articles";
import { formatArabicDate } from "@/utils/contact";
import { buildPageMetadata } from "@/utils/seo";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/shared/page-hero";
import { PlaceholderNotice } from "@/components/shared/placeholder-notice";
import { ArticleCard } from "@/features/blog/article-card";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "المقال غير موجود",
      description: "لم يتم العثور على المقال المطلوب.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: article.tags,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    image: article.coverImage,
    imageAlt: article.coverAlt || article.title,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, article.category, 3);
  const articleUrl = `${siteConfig.siteUrl}/blog/${article.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    ...(article.coverImage
      ? {
          image: [
            article.coverImage.startsWith("http")
              ? article.coverImage
              : `${siteConfig.siteUrl}${article.coverImage}`,
          ],
        }
      : {}),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#clinic`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/images/logo-full.jpg`,
      },
    },
    inLanguage: "ar",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "المدونة", href: "/blog" },
          { label: article.title },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            {/* Meta bar */}
            <div className="flex flex-wrap items-center gap-4 border-b border-surface-border pb-5 text-xs text-brand-charcoal-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                {formatArabicDate(article.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                مدة القراءة: {article.readingTimeMinutes} دقائق
              </span>
              {article.reviewStatus === "template-pending-review" && (
                <Badge variant="pending">قالب للمراجعة البشرية</Badge>
              )}
            </div>

            {/* {article.reviewStatus === "template-pending-review" && (
              <PlaceholderNotice
                title="مقال قالبي (بانتظار المراجعة والاعتماد)"
                description="تم إنشاء هذا المقال لإظهار بنية المدونة وتنسيق العرض فقط. يُرجى مراجعة محتواه طبيًا وإضافة المصادر الموثوقة قبل تغيير حالته إلى approved."
                className="mt-6"
              />
            )} */}

            {/* Cover image */}
            {article.coverImage && (
              <div className="mt-7 overflow-hidden rounded-3xl border border-surface-border bg-surface-subtle shadow-card">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt || article.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {/* Article body */}
            <div
              className="article-prose mt-8"
              dangerouslySetInnerHTML={{ __html: article.htmlContent }}
            />

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-surface-border pt-6">
                <span className="text-xs font-semibold text-brand-charcoal-muted">
                  الوسوم:
                </span>
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* CTA box */}
            <div className="mt-10 rounded-3xl border border-brand-crimson-muted bg-brand-crimson-soft/50 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-brand-charcoal-dark">
                هل لديك استفسار حول المواعيد أو الزيارة؟
              </h2>
              <p className="mt-2 text-sm leading-7 text-brand-charcoal-soft">
                يسعدنا تواصلك مع {siteConfig.name} في الدمام عبر القنوات الرسمية.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <WhatsAppButton size="md" />
                <Link
                  href="/blog"
                  className={cn(buttonVariants({ variant: "outline", size: "md" }))}
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span>العودة إلى المدونة</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-16 border-t border-surface-border pt-14">
              <h2 className="text-2xl font-bold text-brand-charcoal-dark">
                مقالات ذات صلة
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ArticleCard key={item.slug} article={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
