import type { ServiceItem } from "@/types";

/**
 * Confirmed departments and services for مركز نافذ للحجامة.
 * Service titles, descriptions, and starting prices reflect the center's official Google profile.
 * Detail pages (/services/[slug]) are generated automatically from this array.
 */
export const services: ServiceItem[] = [
  {
    slug: "men-section",
    title: "قسم الرجال",
    category: "الأقسام",
    shortDescription:
      "قسم مخصص لاستقبال المراجعين من الرجال وفق مواعيد العمل المعتمدة، مع مراعاة الخصوصية وتنظيم الجلسات.",
    description:
      "يستقبل قسم الرجال في مركز نافذ للحجامة المراجعين يوميًا من السبت إلى الخميس (7:00 صباحًا – 11:00 مساءً) ويوم الجمعة (4:00 مساءً – 10:00 مساءً).",
    highlights: [
      "مواعيد عمل ممتدة من السبت إلى الخميس",
      "استقبال يوم الجمعة في الفترة المسائية",
      "بيئة استقبال وعيادات منظمة ومهيأة",
    ],
    targetAudience: "الرجال من أهالي الدمام والمناطق المجاورة",
    sessionNote: "الأسعار تبدأ حسب نوع الجلسة المختارة بعد التقييم المبدئي.",
    iconName: "shieldCheck",
    featured: true,
    isPlaceholder: false,
    statusLabel: "قسم معتمد (المواعيد مؤكدة)",
  },
  {
    slug: "women-section",
    title: "قسم النساء",
    category: "الأقسام",
    shortDescription:
      "قسم مستقل ومخصص لاستقبال النساء بخصوصية كاملة، من السبت إلى الخميس من 2:00 ظهرًا إلى 10:00 مساءً.",
    description:
      "يوفر مركز نافذ للحجامة قسمًا مستقلًا للنساء يراعي أعلى درجات الخصوصية والراحة، بإشراف متخصصات، من السبت إلى الخميس (2:00 ظهرًا – 10:00 مساءً).",
    highlights: [
      "مدخل ومساحة مخصصة لخصوصية المراجعات",
      "إشراف متخصصات ذوات خبرة",
      "مواعيد عمل واضحة من السبت إلى الخميس",
    ],
    targetAudience: "النساء من أهالي الدمام والمنطقة الشرقية",
    sessionNote: "يُرجى التواصل عبر القنوات الرسمية للتأكد من المواعيد المتاحة.",
    iconName: "users",
    featured: true,
    isPlaceholder: false,
    statusLabel: "قسم معتمد (المواعيد مؤكدة)",
  },
  {
    slug: "medical-consultation",
    title: "الاستشارة الطبية",
    englishTitle: "Medical Consultation",
    priceLabel: "مجانًا",
    image: "/images/services/medical-consultation.jpg",
    imageAlt: "منطقة الاستقبال والاستشارة الطبية في مركز نافذ للحجامة",
    category: "الخدمات",
    shortDescription:
      "استشارة مجانية لتقييم الحالة الصحية وتحديد نوع الحجامة والمواضع المناسبة وتقديم الإرشادات قبل الجلسة وبعدها.",
    description:
      "استشارة مجانية لتقييم الحالة الصحية وتحديد نوع الحجامة والمواضع المناسبة وتقديم الإرشادات قبل الجلسة وبعدها. Free consultation to assess your health, select suitable cupping techniques and areas, and provide session guidance.",
    highlights: [
      "تقييم الحالة الصحية قبل بدء الجلسة",
      "تحديد نوع الحجامة والمواضع الأنسب",
      "إرشادات واضحة لما قبل الجلسة وبعدها",
    ],
    targetAudience: "جميع المراجعين قبل جلسة الحجامة",
    sessionNote: "الاستشارة مقدّمة مجانًا في المركز.",
    iconName: "stethoscope",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
  {
    slug: "dry-cupping",
    title: "الحجامة الجافة",
    englishTitle: "Dry Cupping",
    priceLabel: "من 150.00 ر.س.",
    image: "/images/services/dry-cupping.jpg",
    imageAlt: "كؤوس الحجامة الجافة المستخدمة لتخفيف الشد العضلي والاسترخاء",
    category: "الخدمات",
    shortDescription:
      "حجامة دون تشريط أو إخراج الدم، للمساعدة في تخفيف الشد العضلي وتعزيز الاسترخاء.",
    description:
      "حجامة دون تشريط أو إخراج الدم، للمساعدة في تخفيف الشد العضلي وتعزيز الاسترخاء. Cupping without incisions or blood extraction, aimed at relieving muscle tension and promoting relaxation.",
    highlights: [
      "دون تشريط أو إخراج الدم",
      "تساعد في تخفيف الشد العضلي",
      "تعزز الشعور بالاسترخاء والراحة",
    ],
    targetAudience: "من يعانون من الشد العضلي أو يفضلون جلسة بدون تشريط",
    sessionNote: "السعر يبدأ من 150.00 ريال سعودي.",
    iconName: "sparkles",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
  {
    slug: "massage-cupping",
    title: "الحجامة المساجية",
    englishTitle: "Massage Cupping",
    priceLabel: "من 200.00 ر.س.",
    image: "/images/services/massage-cupping.jpg",
    imageAlt: "كؤوس حجامة زجاجية مع زيوت طبيعية ومناشف معقمة للحجامة المساجية",
    category: "الخدمات",
    shortDescription:
      "حجامة منزلقة باستخدام الزيوت الطبيعية لتخفيف الشد العضلي والتيبس وتعزيز الاسترخاء.",
    description:
      "حجامة منزلقة باستخدام الزيوت الطبيعية لتخفيف الشد العضلي والتيبس وتعزيز الاسترخاء. Sliding cupping using natural oils to help relieve muscle tension and stiffness and promote relaxation.",
    highlights: [
      "تقنية منزلقة باستخدام الزيوت الطبيعية",
      "تساعد في تخفيف التيبس والشد العضلي",
      "تجربة مريحة تعزز الاسترخاء العام",
    ],
    targetAudience: "من يبحثون عن فك التيبس العضلي والاسترخاء",
    sessionNote: "السعر يبدأ من 200.00 ريال سعودي.",
    iconName: "activity",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
  {
    slug: "wet-cupping",
    title: "الحجامة الرطبة",
    englishTitle: "Wet Cupping",
    priceLabel: "من 200.00 ر.س.",
    image: "/images/services/wet-cupping.jpg",
    imageAlt: "كؤوس حجامة طبية دقيقة لجلسات الحجامة الرطبة",
    category: "الخدمات",
    shortDescription:
      "حجامة باستخدام كؤوس طبية وخدوش سطحية دقيقة، قد تساعد في تخفيف آلام العضلات والمفاصل.",
    description:
      "حجامة باستخدام كؤوس طبية وخدوش سطحية دقيقة، قد تساعد في تخفيف آلام العضلات والمفاصل. Cupping using medical cups and superficial incisions that may help relieve muscle and joint pain.",
    highlights: [
      "كؤوس طبية معقمة تستخدم لمرة واحدة",
      "خدوش سطحية دقيقة وفق معايير السلامة",
      "قد تساعد في تخفيف آلام العضلات والمفاصل",
    ],
    targetAudience: "الراغبون في جلسة الحجامة الرطبة بعد التقييم الصحي",
    sessionNote: "السعر يبدأ من 200.00 ريال سعودي.",
    iconName: "heartPulse",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
  {
    slug: "comprehensive-cupping",
    title: "الحجامة الشاملة",
    englishTitle: "Comprehensive Cupping",
    priceLabel: "من 250.00 ر.س.",
    image: "/images/services/comprehensive-cupping.jpg",
    imageAlt: "تجهيزات طبية متكاملة وسماعة وكأس حجامة معقم لجلسة الحجامة الشاملة",
    category: "الخدمات",
    shortDescription:
      "جلسة متكاملة تستهدف عدة مواضع بالجسم للمساعدة في تخفيف الشد العضلي والإجهاد وتعزيز الراحة.",
    description:
      "جلسة متكاملة تستهدف عدة مواضع بالجسم للمساعدة في تخفيف الشد العضلي والإجهاد وتعزيز الراحة. A comprehensive session targeting multiple body areas to help relieve muscle tension and promote relaxation.",
    highlights: [
      "جلسة متكاملة تستهدف عدة مواضع بالجسم",
      "مناسبة لتخفيف الإجهاد والشد العضلي العام",
      "تُنفّذ بعد تقييم الحالة واختيار المواضع",
    ],
    targetAudience: "من يرغبون في جلسة شاملة لعدة مواضع بالجسم",
    sessionNote: "السعر يبدأ من 250.00 ريال سعودي.",
    iconName: "shieldCheck",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
  {
    slug: "womens-cupping",
    title: "الحجامة النسائية",
    englishTitle: "Women's Cupping",
    priceLabel: "من 200.00 ر.س.",
    image: "/images/services/womens-cupping.jpg",
    imageAlt: "مدخل قسم النساء المستقل في مركز نافذ للحجامة بالدمام",
    category: "الخدمات",
    shortDescription:
      "جلسات حجامة للنساء بإشراف متخصصات، للمساعدة في تخفيف الشد العضلي وتعزيز الراحة مع مراعاة الخصوصية.",
    description:
      "جلسات حجامة للنساء بإشراف متخصصات، للمساعدة في تخفيف الشد العضلي وتعزيز الراحة مع مراعاة الخصوصية. Specialized cupping for women by female practitioners to help relieve muscle tension and promote relaxation in a private setting.",
    highlights: [
      "بإشراف متخصصات في قسم نسائي مستقل",
      "مراعاة كاملة للخصوصية والراحة",
      "تساعد في تخفيف الشد العضلي وتعزيز الراحة",
    ],
    targetAudience: "النساء من أهالي الدمام والمنطقة الشرقية",
    sessionNote: "السعر يبدأ من 200.00 ريال سعودي.",
    iconName: "users",
    featured: true,
    isPlaceholder: false,
    statusLabel: "خدمة معتمدة",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}

export function getFeaturedServices(): ServiceItem[] {
  return services.filter((item) => item.featured);
}

export function getDepartmentServices(): ServiceItem[] {
  return services.filter((item) => item.category === "الأقسام");
}

export function getCoreServices(): ServiceItem[] {
  return services.filter((item) => item.category === "الخدمات");
}
