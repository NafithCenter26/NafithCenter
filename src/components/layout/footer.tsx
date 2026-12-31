import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/shared/brand-logo";
import { SocialLinksRow } from "@/components/shared/social-icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal-dark text-white">
      <div className="container flex flex-col items-center justify-center gap-6 py-10 text-center">
        <BrandLogo variant="footer" />

        <SocialLinksRow variant="dark" includeEmail className="justify-center" />

        <div className="w-full border-t border-white/10 pt-5 text-xs text-white/65">
          <p>
            © {year} <strong className="font-semibold text-white">{siteConfig.name}</strong> — جميع الحقوق محفوظة. هذا هو الموقع الرسمي التابع لـ {siteConfig.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}
