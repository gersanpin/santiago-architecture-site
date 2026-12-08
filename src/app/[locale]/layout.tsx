import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Syne, IBM_Plex_Sans } from "next/font/google";
import { Suspense } from "react";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageFade } from "@/components/PageFade";
import { MetaPixel } from "@/components/MetaPixel";
import { CookieConsent } from "@/components/CookieConsent";
import {
  buildSiteStructuredData,
  StructuredData,
} from "@/components/StructuredData";
import { getPortfolioPdf } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";
import "@/styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    creator: siteConfig.name,
    publisher: siteConfig.name,
    title: {
      default: siteConfig.name,
      template: `%s — ${siteConfig.name}`,
    },
    alternates: {
      languages: {
        en: "/en",
        es: "/es",
        "x-default": "/en",
      },
    },
    openGraph: {
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    // Proves to Pinterest that the studio's account owns this site.
    verification: {
      other: { "p:domain_verify": "17437b8c256106e2b83698327d2dffe1" },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const portfolio = getPortfolioPdf();

  return (
    <html lang={locale} className={`${syne.variable} ${plex.variable}`}>
      <body>
        <StructuredData data={buildSiteStructuredData()} />
        <NextIntlClientProvider messages={messages}>
          <Suspense fallback={null}>
            <MetaPixel />
          </Suspense>
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>
          <main>
            <PageFade>{children}</PageFade>
          </main>
          <Suspense fallback={null}>
            <SiteFooter portfolio={portfolio} />
          </Suspense>
          <CookieConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
