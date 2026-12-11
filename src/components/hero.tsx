import { getTranslations } from "next-intl/server";
import { HeroEnquiryCard } from "@/components/hero-enquiry-card";
import { siteConfig } from "@/lib/site-config";

interface HeroProps {
  /** Override the headline (used on location pages). Defaults to the homepage headline. */
  title?: string;
  /** Override the sub-headline. */
  subtitle?: string;
  /** Where the secondary "Explore" button scrolls to. */
  exploreHref?: string;
}

export async function Hero({ title, subtitle, exploreHref = "#services" }: HeroProps = {}) {
  const t = await getTranslations("hero");

  const trustBadges = [
    { icon: "bolt", label: t("trustSameDay") },
    { icon: "support_agent", label: t("trustSupport") },
  ];

  return (
    <section className="relative bg-cream pt-32 md:pt-40 pb-20 md:pb-28 px-margin-mobile md:px-margin-desktop overflow-hidden">
      <div className="max-w-container-max mx-auto grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-16 items-center">
        {/* Left: copy */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
            <span className="material-symbols-outlined icon-fill text-primary text-[18px]">verified</span>
            <span className="font-label-md text-[14px] font-semibold text-primary">{t("badge")}</span>
          </div>

          <h1 className="font-display-lg text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.08] text-on-background">
            {title ?? (
              <>
                {t("titleLine1")} <br className="hidden md:block" />
                <span className="text-secondary">{t("titleLine2")}</span>
              </>
            )}
          </h1>

          <p className="font-body-lg text-[18px] md:text-[19px] leading-relaxed text-on-surface-variant max-w-xl">
            {subtitle ?? t("subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              className="accent-bg accent-shadow text-white font-label-md text-[16px] font-bold px-8 py-4 rounded-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
              href={`tel:${siteConfig.phone}`}
            >
              <span className="material-symbols-outlined">call</span>
              <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              className="border-2 border-primary/25 bg-white text-primary font-label-md text-[16px] font-semibold px-8 py-4 rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
              href={exploreHref}
            >
              {t("ctaExplore")}
              <span className="material-symbols-outlined text-[20px] rtl:rotate-180">arrow_forward</span>
            </a>
          </div>

          <div className="flex items-center gap-8 pt-2 flex-wrap">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/5 text-primary">
                  <span className="material-symbols-outlined icon-fill">{badge.icon}</span>
                </span>
                <span className="font-label-md text-[15px] font-semibold text-on-surface-variant">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: enquiry box */}
        <div className="w-full max-w-xl lg:max-w-none mx-auto">
          <HeroEnquiryCard />
        </div>
      </div>
    </section>
  );
}
