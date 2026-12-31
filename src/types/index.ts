export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "snapchat"
  | "facebook"
  | "x"
  | "youtube"
  | "maps"
  | "email";

export type SocialLink = {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
};

export type WorkingHourRow = {
  days: string;
  hours: string;
  isPending?: boolean;
};

export type DepartmentHours = {
  id: "men" | "women";
  title: string;
  subtitle: string;
  rows: WorkingHourRow[];
  note?: string;
};

export type ServiceItem = {
  slug: string;
  title: string;
  englishTitle?: string;
  priceLabel?: string;
  image?: string;
  imageAlt?: string;
  category: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  targetAudience: string;
  sessionNote: string;
  iconName:
    | "sparkles"
    | "shieldCheck"
    | "heartPulse"
    | "activity"
    | "users"
    | "stethoscope";
  featured?: boolean;
  /** True until the center confirms the exact service details and wording */
  isPlaceholder: boolean;
  statusLabel: string;
};

export type FaqCategory = {
  id: string;
  label: string;
};

export type FaqItem = {
  id: string;
  categoryId: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
};

export type InstructionGroup = {
  id: "before" | "after";
  title: string;
  subtitle: string;
  items: {
    id: string;
    title: string;
    description: string;
    isPlaceholder?: boolean;
  }[];
};

export type ReviewItem = {
  id: string;
  reviewerName: string;
  rating: number | null;
  dateLabel: string;
  comment: string;
  source: "google";
  isPlaceholder: boolean;
  isLocalGuide?: boolean;
  authorMeta?: string;
  likesCount?: number;
};

export type RatingBreakdownItem = {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
};

export type GoogleReviewsSummary = {
  rating: number;
  totalReviews: number;
  lastSyncedAt: string;
  isLiveApi: boolean;
  breakdown?: RatingBreakdownItem[];
  reviews: ReviewItem[];
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "exterior" | "reception" | "clinics" | "women";
  width: number;
  height: number;
  aspectClass: string;
  needsReviewNote?: string;
};

export type ArticleCategory =
  | "التعريف بالحجامة"
  | "إرشادات الزيارة"
  | "أدلة محلية"
  | "أسئلة وتوعية";

export type ArticleFrontmatter = {
  title: string;
  excerpt: string;
  category: ArticleCategory;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  author: string;
  coverImage?: string;
  coverAlt?: string;
  tags: string[];
  /** Indicates draft/template awaiting human medical review */
  reviewStatus: "template-pending-review" | "approved";
  featured?: boolean;
};

export type ArticleSummary = ArticleFrontmatter & {
  slug: string;
};

export type ArticleDetail = ArticleSummary & {
  content: string;
  htmlContent: string;
};
