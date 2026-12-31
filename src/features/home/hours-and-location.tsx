import Link from "next/link";
import { Clock, MapPin, Mail, ExternalLink, AlertCircle, ArrowLeft } from "lucide-react";
import { workingHours } from "@/data/hours";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "@/components/shared/section-header";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { SocialLinksRow } from "@/components/shared/social-icons";
import { PaymentBadges } from "@/components/shared/payment-badges";
import { LiveStatusBadge } from "@/components/shared/live-status-badge";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from "@/components/motion/primitives";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function HoursAndLocation() {
  return (
    <section id="hours" className="section-padding scroll-mt-20 bg-white">
      <div className="container">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="مواعيد العمل والموقع"
            title="مواعيد منفصلة وحالة دوام مباشرة للرجال والنساء"
          />
        </Reveal>

        {/* Working hours cards with live status */}
        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2" stagger={0.1}>
          {workingHours.map((dept) => (
            <StaggerItem key={dept.id}>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-brand-charcoal-dark">
                      {dept.title}
                    </h3>
                    
                  </div>
                  <LiveStatusBadge dept={dept.id} />
                </div>

                <div className="mt-6 divide-y divide-surface-border rounded-2xl border border-surface-border bg-surface-subtle/60 px-4">
                  {dept.rows.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <span className="flex items-center gap-2 text-sm font-semibold text-brand-charcoal-dark">
                        <Clock className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                        {row.days}
                      </span>
                      {row.isPending ? (
                        <Badge variant="pending">{row.hours}</Badge>
                      ) : (
                        <span className="text-sm font-bold text-brand-crimson">
                          {row.hours}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {dept.note && (
                  <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-amber-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{dept.note}</span>
                  </p>
                )}
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Contact & Map summary card */}
        
      </div>
    </section>
  );
}
