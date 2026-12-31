import { HeroSection } from "@/features/home/hero-section";
import { VisionGoals } from "@/features/home/vision-goals";
import { GoalsSection } from "@/features/home/goals-section";
import { WhyChooseUs } from "@/features/home/why-choose-us";
import { InstructionsPreview } from "@/features/home/instructions-preview";
import { FaqPreview } from "@/features/home/faq-preview";
import { LatestArticles } from "@/features/home/latest-articles";
import { ServicesPreview } from "@/features/home/services-preview";
import { HoursAndLocation } from "@/features/home/hours-and-location";
import { CenterGalleryClient } from "@/features/home/center-gallery-client";
import { MapSection } from "@/features/home/map-section";
import { PaymentSection } from "@/features/home/payment-section";
import { InquiriesSection } from "@/features/home/inquiries-section";
import { ReviewsPreview } from "@/features/home/reviews-preview";
import { SectionWave } from "@/components/shared/section-wave";
import { galleryImages } from "@/data/gallery";
import { buildPageMetadata } from "@/utils/seo";
import { siteConfig } from "@/data/site";

export const revalidate = 21600;

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} | أفضل مركز حجامة في الدمام والمنطقة الشرقية`,
  description:
    "مركز نافذ للحجامة في حي الشعلة بالدمام — خدمات الحجامة الجافة والرطبة والمساجية والشاملة والحجامة النسائية بخصوصية كاملة. احجز موعدك الآن لخدمة الدمام والخبر والظهران.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "مركز حجامة في الدمام",
    "أفضل مركز حجامة في الدمام",
    "حجامة الدمام",
    "مركز نافذ للحجامة",
  ],
});

const WHITE = "#FFFFFF";
const SUBTLE = "#F6F8F9";
const FOOTER_TOP = "#1B2021";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisionGoals />
      <SectionWave from={WHITE} to={SUBTLE} variant={1} />
      <GoalsSection />
      <SectionWave from={SUBTLE} to={WHITE} variant={2} />
      <WhyChooseUs />
      <SectionWave from={WHITE} to={SUBTLE} variant={3} />
      <InstructionsPreview />
      <SectionWave from={SUBTLE} to={WHITE} variant={1} />
      <FaqPreview />
      <SectionWave from={WHITE} to={SUBTLE} variant={2} />
      <LatestArticles />
      <SectionWave from={SUBTLE} to={WHITE} variant={3} />
      <ServicesPreview />
      <HoursAndLocation />
      <SectionWave from={WHITE} to={SUBTLE} variant={3} />
      <CenterGalleryClient images={galleryImages} />
      <SectionWave from={SUBTLE} to={WHITE} variant={1} />
      <MapSection />
      <SectionWave from={WHITE} to={SUBTLE} variant={2} />
      <PaymentSection />
      <SectionWave from={SUBTLE} to={WHITE} variant={3} />
      <ReviewsPreview />
      <SectionWave from={WHITE} to={SUBTLE} variant={1} />
      <InquiriesSection />
      <SectionWave from={SUBTLE} to={FOOTER_TOP} variant={2} accentLayer={false} />
    </>
  );
}
