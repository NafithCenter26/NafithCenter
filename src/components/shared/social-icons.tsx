import { Mail, MapPin } from "lucide-react";
import type { SocialPlatform } from "@/types";
import { siteConfig } from "@/data/site";
import { cn } from "@/utils/cn";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.88 9.88 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.4-.14-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.66.5.24.59.82 2.02.9 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.37 1.47.29.14.46.12.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function SocialIcon({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "tiktok":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1Z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <path d="M12.16 2c2.18 0 4.26 1.24 4.72 3.85.12.69.08 1.53.02 2.41l-.02.31c.24.08.53.06.84-.07.31-.12.6-.1.82.06.28.21.35.58.18.88-.18.31-.54.52-1.01.66-.19.06-.42.12-.63.2-.15.05-.21.14-.19.29.06.42.34 1.1.85 1.83.62.89 1.49 1.7 2.54 2.13.38.15.61.48.55.86-.06.38-.36.66-.78.75-.46.1-.98.18-1.41.32-.17.06-.22.24-.29.52-.07.29-.16.63-.46.81-.31.19-.73.17-1.18.15-.44-.02-.95-.04-1.47.1-.46.12-.84.42-1.26.75-.55.44-1.18.93-2.16.93-.97 0-1.61-.49-2.16-.93-.42-.33-.8-.63-1.26-.75-.52-.14-1.03-.12-1.47-.1-.45.02-.87.04-1.18-.15-.3-.18-.39-.52-.46-.81-.07-.28-.12-.46-.29-.52-.43-.14-.95-.22-1.41-.32-.42-.09-.72-.37-.78-.75-.06-.38.17-.71.55-.86 1.05-.43 1.92-1.24 2.54-2.13.51-.73.79-1.41.85-1.83.02-.15-.04-.24-.19-.29-.21-.08-.44-.14-.63-.2-.47-.14-.83-.35-1.01-.66-.17-.3-.1-.67.18-.88.22-.16.51-.18.82-.06.31.13.6.15.84.07l-.02-.31c-.06-.88-.1-1.72.02-2.41C7.9 3.24 9.98 2 12.16 2Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.31 4c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
        </svg>
      );
    case "x":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("h-4 w-4", className)}>
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      );
    case "maps":
      return <MapPin className={cn("h-4 w-4", className)} aria-hidden="true" />;
    case "email":
      return <Mail className={cn("h-4 w-4", className)} aria-hidden="true" />;
  }
}

export function SocialLinksRow({
  variant = "light",
  includeEmail = true,
  className,
}: {
  variant?: "light" | "dark";
  includeEmail?: boolean;
  className?: string;
}) {
  const links = includeEmail
    ? siteConfig.socialLinks
    : siteConfig.socialLinks.filter((l) => l.id !== "email");

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((item) => {
        const isExternal = item.id !== "email";
        return (
          <a
            key={item.id}
            href={item.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={item.label}
            title={item.label}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200",
              variant === "dark"
                ? "border-white/15 bg-white/5 text-white/80 hover:border-brand-crimson hover:bg-brand-crimson hover:text-white"
                : "border-surface-border bg-white text-brand-charcoal-soft hover:border-brand-crimson/40 hover:bg-brand-crimson-soft hover:text-brand-crimson"
            )}
          >
            <SocialIcon platform={item.id} />
          </a>
        );
      })}
    </div>
  );
}
