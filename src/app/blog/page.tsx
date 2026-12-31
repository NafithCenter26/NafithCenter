import { RefreshCw, FileText } from "lucide-react";
import { getAllArticles, getAllArticleCategories } from "@/utils/articles";
import { PageHero } from "@/components/shared/page-hero";
import { BlogFilterClient } from "@/features/blog/blog-filter-client";
import { buildPageMetadata } from "@/utils/seo";

export const metadata = buildPageMetadata({
  title: "المدونة التوعوية — مقالات عن الحجامة النبوية وفوائدها",
  description:
    "مكتبة مقالات توعوية من مركز نافذ للحجامة بالدمام حول تاريخ الحجامة النبوية، فوائدها، آلية عملها، وعلاقتها بالصداع وآلام المفاصل والتوتر.",
  path: "/blog",
  keywords: [
    "فوائد الحجامة",
    "الحجامة النبوية",
    "مقالات الحجامة",
    "آلية عمل الحجامة",
  ],
});

export default function BlogPage() {
  const articles = getAllArticles();
  const categories = getAllArticleCategories();

  return (
    <>
      <PageHero
        eyebrow="المدونة التوعوية"
        title="مقالات متخصصة في الحجامة النبوية والصحة"
        description="مكتبة توعوية متجددة تضم 9 مقالات شاملة حول تاريخ الحجامة وفوائدها الصحية وآلية عملها وإرشادات الأمان الطبي."
        breadcrumbs={[
          { label: "الرئيسية", href: "/" },
          { label: "المدونة" },
        ]}
      />

      <section className="section-padding bg-white">
        <div className="container">
          <BlogFilterClient articles={articles} categories={categories} />
        </div>
      </section>
    </>
  );
}
