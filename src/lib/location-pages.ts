import type { Locale } from "@/i18n/routing";

/**
 * Pages for people (and AI assistants) searching "architect in <place>".
 * Unlike the ad landing pages, these are indexed and keep the site menu.
 * Texts live in messages/*.json under LocationPages.<key>.
 */
export type LocationKey = "tulum" | "costaRica";

export type LocationPageConfig = {
  key: LocationKey;
  slugs: Record<Locale, string>;
  /** Structured-data place: a city inside a country, or a country. */
  place:
    | { type: "City"; name: string; region: string; country: string }
    | { type: "Country"; name: string };
  /** Projects shown on the page, in order. The first one is the hero photo. */
  projectSlugs: readonly string[];
};

export const locationPages: readonly LocationPageConfig[] = [
  {
    key: "tulum",
    slugs: { en: "architect-tulum", es: "arquitecto-tulum" },
    place: {
      type: "City",
      name: "Tulum",
      region: "Quintana Roo",
      country: "Mexico",
    },
    projectSlugs: [
      "jungle-house-tulum",
      "awen",
      "cabin-tulum",
      "veleta-tulum",
      "el-eden-tulum",
      "casa-sisal",
      "hexodome-cancun",
      "casa-manglar",
      "aldea-uh-may",
    ],
  },
  {
    key: "costaRica",
    slugs: { en: "architect-costa-rica", es: "arquitecto-costa-rica" },
    place: { type: "Country", name: "Costa Rica" },
    projectSlugs: [
      "villa-nosara",
      "casa-nosara",
      "restaurante-nosara",
      "costa-rica-spa",
      "sensual-sanctuary",
      "tiny-home-costa-rica",
      "tiny-home-1-bedroom",
      "tiny-house-costa-rica",
    ],
  },
];

export function getLocationPage(
  locale: string,
  slug: string,
): LocationPageConfig | undefined {
  return locationPages.find(
    (page) => page.slugs[locale as Locale] === slug,
  );
}

export function getLocationStaticParams() {
  return locationPages.flatMap((page) =>
    (Object.keys(page.slugs) as Locale[]).map((locale) => ({
      locale,
      landingSlug: page.slugs[locale],
    })),
  );
}

/**
 * The same location page in another language, e.g. "/arquitecto-tulum" →
 * "/architect-tulum". Other paths are returned unchanged.
 */
export function translateLocationPath(pathname: string, to: Locale): string {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  const page = locationPages.find((candidate) =>
    Object.values(candidate.slugs).includes(slug),
  );
  return page ? `/${page.slugs[to]}` : pathname;
}
