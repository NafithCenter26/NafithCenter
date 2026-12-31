import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { googleReviewsSnapshotMeta } from "@/data/reviews";
import type { FaqItem, ServiceItem } from "@/types";

type PageSeoOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
  imageAlt?: string;
  /** When true, uses `title` verbatim without the layout template suffix */
  absoluteTitle?: boolean;
};

function toAbsoluteUrl(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${siteConfig.siteUrl}${src.startsWith("/") ? src : `/${src}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
  image = "/images/center-reception.jpg",
  imageAlt = `${siteConfig.name} - صالة الاستقبال والانتظار في الدمام`,
  absoluteTitle = false,
}: PageSeoOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const url = `${siteConfig.siteUrl}${normalizedPath}`;
  const ogImageUrl = toAbsoluteUrl(image);
  const fullSocialTitle =
    absoluteTitle || path === "/" ? title : `${title} | ${siteConfig.name}`;

  return {
    // Next.js root layout template automatically appends `| مركز نافذ للحجامة` for inner pages
    title: absoluteTitle || path === "/" ? { absolute: title } : title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: "ar_SA",
      url,
      siteName: siteConfig.name,
      title: fullSocialTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

/**
 * Generates MedicalClinic / LocalBusiness structured data using strictly verified information.
 * Coordinates (26.3658688, 50.0772081) match the center's confirmed Google Business Profile URL.
 */
export function buildOrganizationJsonLd() {
  const sameAs = siteConfig.socialLinks
    .filter((item) => item.id !== "email" && item.id !== "maps")
    .map((item) => item.href);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteConfig.siteUrl}/#clinic`,
    name: siteConfig.name,
    alternateName: "Nafith Cupping Center",
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/logo-full.jpg`,
    image: [
      `${siteConfig.siteUrl}/images/center-reception.jpg`,
      `${siteConfig.siteUrl}/images/center-exterior-day.jpg`,
      `${siteConfig.siteUrl}/images/center-clinic-room.jpg`,
    ],
    email: siteConfig.contact.email,
    medicalSpecialty: "TraditionalAndComplementaryMedicine",
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.contact.streetAddress
        ? { streetAddress: siteConfig.contact.streetAddress }
        : {}),
      addressLocality: "الدمام",
      addressRegion: "المنطقة الشرقية",
      postalCode: "34263",
      addressCountry: "SA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.3658688,
      longitude: 50.0772081,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "07:00",
        closes: "23:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "16:00",
        closes: "22:00",
      },
    ],
    areaServed: siteConfig.seo.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    sameAs,
    paymentAccepted: ["Mada", "Visa"],
    currenciesAccepted: "SAR",
    priceRange: "150–250 SAR",
    ...(siteConfig.contact.phoneNumber
      ? { telephone: siteConfig.contact.phoneNumber }
      : {}),
    ...(siteConfig.contact.googleMapsUrl
      ? { hasMap: siteConfig.contact.googleMapsUrl }
      : {}),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewsSnapshotMeta.rating,
      reviewCount: googleReviewsSnapshotMeta.totalReviews,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { label: string; href?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: toAbsoluteUrl(item.href) } : {}),
    })),
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  const numericPrice = service.priceLabel?.match(/(\d+(?:\.\d+)?)/)?.[1];
  const isFree = service.priceLabel === "مجانًا";

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    alternateName: service.englishTitle,
    description: service.shortDescription,
    url: `${siteConfig.siteUrl}/services/${service.slug}`,
    ...(service.image ? { image: toAbsoluteUrl(service.image) } : {}),
    provider: {
      "@id": `${siteConfig.siteUrl}/#clinic`,
      "@type": "MedicalClinic",
      name: siteConfig.name,
    },
    areaServed: siteConfig.seo.serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    ...(isFree
      ? {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "SAR",
            availability: "https://schema.org/InStock",
          },
        }
      : numericPrice
        ? {
            offers: {
              "@type": "Offer",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: numericPrice,
                priceCurrency: "SAR",
              },
              availability: "https://schema.org/InStock",
            },
          }
        : {}),
  };
}
