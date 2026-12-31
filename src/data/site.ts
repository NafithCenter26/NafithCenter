import type { SocialLink } from "@/types";

/**
 * Centralized single source of truth for مركز نافذ للحجامة.
 * Update pending fields (null) once confirmed by the center owner.
 * NO placeholder phone numbers or fake WhatsApp links are allowed here.
 */
export const siteConfig = {
  name: "مركز نافذ للحجامة",
  shortName: "نافذ للحجامة",
  tagline: "نواكب العلم.. ونُحيي السُّنّة",
  city: "الدمام",
  region: "المنطقة الشرقية",
  country: "المملكة العربية السعودية",
  fullLocationLabel: "الدمام، المنطقة الشرقية، المملكة العربية السعودية",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nafithcupping.sa",
  description:
    "مركز نافذ للحجامة في الدمام بالمملكة العربية السعودية — بيئة صحية هادئة ومنظمة تقدم أقسامًا منفصلة للرجال والنساء برؤية تجمع بين مواكبة العلم والمعرفة وإحياء السنة.",
  vision: "مواكبة العلم والمعرفة، والاهتمام بإحياء السُّنّة.",
  goals: [
    {
      title: "الالتزام بالمعايير الصحية والخصوصية",
      description:
        "توفير بيئة نظيفة ومرتبة تراعي راحة المراجع وخصوصيته داخل قسمَي الرجال والنساء.",
    },
    {
      title: "الجمع بين الوعي العلمي وإحياء السنة",
      description:
        "تقديم تجربة منظمة تنطلق من شعار المركز: نواكب العلم.. ونُحيي السُّنّة.",
    },
    {
      title: "وضوح المعلومات وسهولة التواصل",
      description:
        "تيسير وصول المراجع إلى مواعيد العمل والموقع الجغرافي وقنوات التواصل الرسمية دون تعقيد.",
    },
    {
      title: "خدمة أهالي الدمام والمنطقة الشرقية",
      description:
        "استقبال المراجعين من الدمام والمناطق المجاورة في بيئة استقبال مريحة وواضحة الإجراءات.",
    },
  ],
  contact: {
    email: "NafithCenter@gmail.com",
    /** International WhatsApp format without + (Saudi Arabia +966 53 831 0102) */
    whatsappNumber: "966538310102" as string | null,
    /** Phone number used only inside tel: action links (not shown as raw text) */
    phoneNumber: "+966538310102" as string | null,
    /** Confirmed street/district address from the official Google Maps link */
    streetAddress: "2437 شارع زهير بن قيس، حي الشعلة، الدمام 34263" as string | null,
    /** Confirmed official Google Maps share URL */
    googleMapsUrl: "https://maps.app.goo.gl/3iX6iVK5JKdt9oRg8?g_st=aw" as string | null,
    /** Official Google Maps iframe embed URL derived from the confirmed place address */
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=%D9%85%D8%B1%D9%83%D8%B2+%D9%86%D8%A7%D9%81%D8%B0+%D9%84%D9%84%D8%AD%D8%AC%D8%A7%D9%85%D8%A9%D8%8C+2437+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%B2%D9%87%D9%8A%D8%B1+%D8%A8%D9%86+%D9%82%D9%8A%D8%B3%D8%8C+%D8%A7%D9%84%D8%B4%D8%B9%D9%84%D8%A9%D8%8C+%D8%A7%D9%84%D8%AF%D9%85%D8%A7%D9%85+34263&hl=ar&z=16&output=embed" as
        | string
        | null,
    /** Confirmed Google Business Profile reviews URL */
    googleReviewsUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B1%D9%83%D8%B2+%D9%86%D8%A7%D9%81%D8%B0+%D9%84%D9%84%D8%AD%D8%AC%D8%A7%D9%85%D8%A9%E2%80%AD/@26.365869,50.077208,1473m/data=!3m1!1e3!4m8!3m7!1s0x3e49e315c2c53f29:0x98e4ff4fd099b7c4!8m2!3d26.3658688!4d50.0772081!9m1!1b1!16s%2Fg%2F11hbvz5br0?hl=ar&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" as
        | string
        | null,
  },
  socialLinks: [
    {
      id: "x",
      label: "منصة إكس (X)",
      href: "https://x.com/nafithcenter",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "youtube",
      label: "يوتيوب",
      href: "https://www.youtube.com/@nafithcenter",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "instagram",
      label: "إنستغرام",
      href: "https://www.instagram.com/nafithcenter?dmpr=M3QzdWtxMmttN3B6",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "tiktok",
      label: "تيك توك",
      href: "https://www.tiktok.com/@nafithcenter?_r=1&_t=ZS-9CgkoNEhe9S",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "snapchat",
      label: "سناب شات",
      href: "https://www.snapchat.com/add/nafith1?share_id=iNOuwngPfVw&locale=ar-SA",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "facebook",
      label: "فيسبوك",
      href: "https://www.facebook.com/share/1dmTf9qQBw/",
      handle: "مركز نافذ للحجامة",
    },
    {
      id: "maps",
      label: "خرائط جوجل",
      href: "https://maps.app.goo.gl/3iX6iVK5JKdt9oRg8?g_st=aw",
      handle: "موقع المركز",
    },
    {
      id: "email",
      label: "البريد الإلكتروني",
      href: "mailto:NafithCenter@gmail.com",
      handle: "تواصل عبر البريد الإلكتروني",
    },
  ] satisfies SocialLink[],
  paymentMethods: [
    {
      id: "mada",
      label: "مدى (Mada)",
    },
    {
      id: "visa",
      label: "Visa",
    },
  ],
  seo: {
    coreKeywords: [
      "مركز نافذ للحجامة",
      "مركز حجامة الدمام",
      "الحجامة في الدمام",
      "الحجامة النسائية في الدمام",
      "الحجامة النبوية",
      "الحجامة في الخبر",
      "الحجامة في الظهران",
      "مركز حجامة المنطقة الشرقية",
    ],
    serviceAreas: ["الدمام", "الخبر", "الظهران", "المنطقة الشرقية"],
    /** TODO: Add Google Search Console verification meta content once provided */
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};
