import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdLandingPage } from "@/components/AdLandingPage";
import { LocationPage } from "@/components/LocationPage";
import { getProjectBySlug } from "@/data/projects";
import {
  getLandingAlternates,
  getLandingPage,
  getLandingStaticParams,
} from "@/lib/landing-pages";
import {
  getLocationPage,
  getLocationStaticParams,
} from "@/lib/location-pages";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; landingSlug: string }>;
};

export function generateStaticParams() {
  return [...getLandingStaticParams(), ...getLocationStaticParams()];
}

const absolute = (path: string) => `${siteConfig.url}${path}`;

export async function generateMetadata({ params }: Props) {
  const { locale, landingSlug } = await params;

  // "Architect in <place>" pages: indexed, with their own hreflang pair.
  const location = getLocationPage(locale, landingSlug);
  if (location) {
    const t = await getTranslations({ locale, namespace: "LocationPages" });
    const project = getProjectBySlug(location.projectSlugs[0]);
    const pathname = `/${locale}/${landingSlug}`;
    const metadata = buildMetadata({
      locale: locale as Locale,
      pathname,
      title: t(`${location.key}.metaTitle`),
      description: t(`${location.key}.metaDescription`),
      image: project?.images[0],
      absoluteTitle: true,
    });
    return {
      ...metadata,
      alternates: {
        canonical: absolute(pathname),
        languages: {
          en: absolute(`/en/${location.slugs.en}`),
          es: absolute(`/es/${location.slugs.es}`),
          "x-default": absolute(`/en/${location.slugs.en}`),
        },
      },
    };
  }

  const config = getLandingPage(locale, landingSlug);
  if (!config) return {};

  const t = await getTranslations({ locale, namespace: "Meta" });
  const titleKey =
    config.kind === "residential"
      ? "residentialLandingTitle"
      : "hospitalityLandingTitle";
  const descriptionKey =
    config.kind === "residential"
      ? "residentialLandingDescription"
      : "hospitalityLandingDescription";
  const project = getProjectBySlug(config.projectSlugs[0]);
  const pathname = `/${locale}/${landingSlug}`;
  const metadata = buildMetadata({
    locale: locale as Locale,
    pathname,
    title: t(titleKey),
    description: t(descriptionKey),
    image: project?.images[0],
    absoluteTitle: true,
  });
  const alternates = getLandingAlternates(config.kind);

  return {
    ...metadata,
    alternates: {
      canonical: absolute(pathname),
      languages: {
        en: absolute(alternates.en),
        es: absolute(alternates.es),
        "x-default": absolute(alternates.en),
      },
    },
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
  };
}

export default async function LandingPage({ params }: Props) {
  const { locale, landingSlug } = await params;
  setRequestLocale(locale);

  const location = getLocationPage(locale, landingSlug);
  if (location) {
    return <LocationPage config={location} locale={locale as Locale} />;
  }

  const config = getLandingPage(locale, landingSlug);
  if (!config) notFound();

  return <AdLandingPage config={config} studioEmail={siteConfig.email} />;
}
