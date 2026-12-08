"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import { isAdLandingPath } from "@/lib/landing-pages";
import { locationPages } from "@/lib/location-pages";
import { OPEN_CONSENT_PREFERENCES_EVENT } from "@/lib/analytics";
import { InstagramLink } from "./InstagramLink";
import { WhatsAppLink } from "./WhatsAppLink";
import styles from "./SiteFooter.module.css";

type Props = {
  portfolio: { href: string; filename: string } | null;
};

export function SiteFooter({ portfolio }: Props) {
  const t = useTranslations("Footer");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const isLanding = isAdLandingPath(pathname);
  const openCookiePreferences = () =>
    window.dispatchEvent(new Event(OPEN_CONSENT_PREFERENCES_EVENT));

  // Full-bleed screens — no footer below the fold.
  if (pathname === "/" || pathname === "/projects") return null;

  if (isLanding) {
    return (
      <footer className={`${styles.footer} ${styles.minimalFooter}`}>
        <div className={styles.inner}>
          <span className={styles.brand}>Santiago Architecture</span>
          <a className={styles.email} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <WhatsAppLink muted />
          <Link className={styles.footerAction} href="/privacy">
            {t("privacy")}
          </Link>
          <button
            type="button"
            className={styles.footerAction}
            onClick={openCookiePreferences}
          >
            {t("cookiePreferences")}
          </button>
          <span>
            © {year}. {t("rights")}
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.brand}>Santiago Architecture</span>
          <a className={styles.email} href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <WhatsAppLink muted />
          <InstagramLink muted />
          {locationPages.map((page) => (
            <Link
              key={page.key}
              className={styles.footerAction}
              href={`/${page.slugs[locale]}`}
            >
              {t(page.key)}
            </Link>
          ))}
          <Link className={styles.footerAction} href="/privacy">
            {t("privacy")}
          </Link>
          <button
            type="button"
            className={styles.footerAction}
            onClick={openCookiePreferences}
          >
            {t("cookiePreferences")}
          </button>
          {portfolio ? (
            <a
              className={styles.portfolio}
              href={portfolio.href}
              download={portfolio.filename}
            >
              {t("portfolio")}
            </a>
          ) : null}
        </div>
        <span>
          © {year}. {t("rights")}
        </span>
      </div>
    </footer>
  );
}
