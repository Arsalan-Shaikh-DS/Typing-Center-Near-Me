import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { NewsletterForm } from "@/components/newsletter-form";
import { pick } from "@/lib/i18n-helpers";

export async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();

  return (
    <footer className="bg-deep text-white pt-20 pb-8 px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="mb-4">
            <span className="font-body-md font-bold text-[22px] tracking-tight text-white block mb-1">
              TYPING CENTER
            </span>
            <span className="font-body-md text-xs tracking-[0.3em] text-white/70 block">
              NEAR ME
            </span>
          </div>
          <p className="font-body-md text-sm text-white/70 max-w-xs mb-6">
            {pick(locale, siteConfig.description, siteConfig.descriptionAr)}
          </p>
        </div>

        <div>
          <h4 className="font-label-md text-label-md text-white uppercase tracking-wider mb-4">
            {t("servicesHeading")}
          </h4>
          <ul className="space-y-2">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="font-body-md text-sm text-white/70 hover:text-white transition-colors"
                >
                  {pick(locale, s.title, s.titleAr)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-label-md text-label-md text-white uppercase tracking-wider mb-4">
            {t("locationsHeading")}
          </h4>
          <ul className="space-y-2">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="font-body-md text-sm text-white/70 hover:text-white transition-colors"
                >
                  {pick(locale, l.name, l.nameAr)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-label-md text-label-md text-white uppercase tracking-wider mb-4">
            {t("companyHeading")}
          </h4>
          <ul className="space-y-2 mb-6">
            <li>
              <Link href="/blog" className="font-body-md text-sm text-white/70 hover:text-white transition-colors">
                {t("blog")}
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="font-body-md text-sm text-white/70 hover:text-white transition-colors">
                {t("faqs")}
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="font-body-md text-sm text-white/70 hover:text-white transition-colors">
                {t("reviews")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="font-body-md text-sm text-white/70 hover:text-white transition-colors">
                {t("contact")}
              </Link>
            </li>
          </ul>

          <div className="space-y-2 text-sm text-white/70 font-body-md">
            {siteConfig.footerPhones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-white">
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span dir="ltr">{p.display}</span>
              </a>
            ))}
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white">
              <span className="material-symbols-outlined text-[18px]">mail</span>
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-white"
            >
              <span className="material-symbols-outlined text-[18px] mt-0.5">location_on</span>
              <span>{pick(locale, siteConfig.address, siteConfig.addressAr)}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto mt-14 pt-8 border-t border-white/20">
        <div className="max-w-md">
          <h4 className="font-label-md text-label-md text-white uppercase tracking-wider mb-3">
            {t("stayUpdated")}
          </h4>
          <NewsletterForm />
        </div>
      </div>

      <div className="max-w-container-max mx-auto mt-12 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/50 text-sm font-body-sm">
        <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-white">
            {t("privacyPolicy")}
          </Link>
          <Link href="/terms" className="hover:text-white">
            {t("terms")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
