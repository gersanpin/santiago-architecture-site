import { locales, type Locale } from "@/i18n/routing";
import { blogSlugs } from "@/lib/blog-slugs";
import { getLandingAlternates } from "@/lib/landing-pages";
import { locationPages } from "@/lib/location-pages";

/**
 * Pages whose address is different in each language. Google found some of
 * them under the wrong language ("/en/arquitectura-residencial") or with no
 * language at all ("/arquitectura-residencial") and got a 404; those are
 * sent to the right address instead.
 */
function translatedPaths(): Record<Locale, string>[] {
  const residential = getLandingAlternates("residential");
  const hospitality = getLandingAlternates("hospitality");
  return [
    residential,
    hospitality,
    ...locationPages.map((page) => ({
      en: `/en/${page.slugs.en}`,
      es: `/es/${page.slugs.es}`,
    })),
    ...Object.values(blogSlugs).map((slugs) => ({
      en: `/en/blog/${slugs.en}`,
      es: `/es/blog/${slugs.es}`,
    })),
  ];
}

const localePrefix = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

/** The correct address for a page opened under the wrong language, if any. */
export function getWrongLocaleRedirect(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const prefix = path.match(localePrefix)?.[1] as Locale | undefined;
  const rest = prefix ? path.slice(prefix.length + 1) : path;
  if (!rest || rest === "/") return null;

  for (const pair of translatedPaths()) {
    for (const locale of locales) {
      const target = pair[locale];
      if (target === path) return null; // already correct
      const targetRest = target.slice(locale.length + 1);
      if (targetRest === rest && locale !== prefix) return target;
    }
  }
  return null;
}
