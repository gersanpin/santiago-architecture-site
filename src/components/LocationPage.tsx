import Image from "next/image";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  formatProjectFacts,
  getLocalized,
  getProjectBySlug,
  type LocaleCode,
} from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import type { LocationPageConfig } from "@/lib/location-pages";
import { IMAGE_QUALITY, IMAGE_QUALITY_HERO, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { siteConfig } from "@/lib/site";
import { ContactInquiryForm } from "./ContactInquiryForm";
import {
  buildBreadcrumbStructuredData,
  buildFaqStructuredData,
  StructuredData,
} from "./StructuredData";
import landing from "./AdLandingPage.module.css";
import styles from "./LocationPage.module.css";

type Props = {
  config: LocationPageConfig;
  locale: Locale;
};

type Point = { title: string; body: string };
type Faq = { q: string; a: string };

function buildPlace(config: LocationPageConfig) {
  const { place } = config;
  if (place.type === "Country") return { "@type": "Country", name: place.name };
  return {
    "@type": "City",
    name: place.name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: place.region,
      containedInPlace: { "@type": "Country", name: place.country },
    },
  };
}

export async function LocationPage({ config, locale }: Props) {
  const t = await getTranslations("LocationPages");
  const key = config.key;
  const loc = locale as LocaleCode;
  const projects = config.projectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is NonNullable<typeof project> =>
      Boolean(project),
    );
  const heroImage = projects[0]?.images[0];
  const intro = t.raw(`${key}.intro`) as string[];
  const points = t.raw(`${key}.points`) as Point[];
  const faq = t.raw(`${key}.faq`) as Faq[];
  const path = `/${locale}/${config.slugs[locale]}`;

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t(`${key}.title`),
    description: t(`${key}.metaDescription`),
    serviceType: "Architecture",
    url: `${siteConfig.url}${path}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: buildPlace(config),
  };

  return (
    <article className={landing.page}>
      <StructuredData data={service} />
      <StructuredData
        data={buildBreadcrumbStructuredData([
          { name: t("home"), path: `/${locale}` },
          { name: t(`${key}.title`), path },
        ])}
      />
      <StructuredData
        data={buildFaqStructuredData(
          faq.map((item) => ({ question: item.q, answer: item.a })),
        )}
      />

      <section className={landing.hero}>
        {heroImage ? (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={IMAGE_QUALITY_HERO}
            unoptimized={IMAGE_UNOPTIMIZED}
            sizes="100vw"
            className={landing.heroImage}
          />
        ) : null}
        <div className={landing.heroOverlay} />
        <div className={landing.heroContent}>
          <p className={landing.eyebrow}>{t(`${key}.eyebrow`)}</p>
          <h1>{t(`${key}.title`)}</h1>
          <p className={landing.heroLead}>{t(`${key}.lead`)}</p>
          <a href="#inquiry" className="btn btn-primary">
            {t(`${key}.cta`)}
          </a>
        </div>
      </section>

      <section className={styles.intro}>
        <p className={landing.sectionLabel}>{t("approachLabel")}</p>
        <h2>{t(`${key}.introTitle`)}</h2>
        {intro.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <ul className={styles.points}>
          {points.map((point) => (
            <li key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={landing.projects} aria-labelledby="region-projects">
        <h2 id="region-projects" className={landing.sectionLabel}>
          {t("projectsTitle")}
        </h2>
        <div className={landing.projectGrid}>
          {projects.map((project) => {
            const image = project.images[0];
            const title = getLocalized(project.name, loc);
            const facts = formatProjectFacts(project, loc);
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={landing.project}
              >
                {image ? (
                  <div className={landing.projectMedia}>
                    <Image
                      src={image}
                      alt={facts ? `${title} — ${facts}` : title}
                      fill
                      sizes="(max-width: 760px) 92vw, 31vw"
                      quality={IMAGE_QUALITY}
                      unoptimized={IMAGE_UNOPTIMIZED}
                      className={landing.projectImage}
                    />
                  </div>
                ) : null}
                <h3 className={styles.projectTitle}>{title}</h3>
                {facts ? <p className={styles.projectFacts}>{facts}</p> : null}
                <p className={styles.projectDescription}>
                  {getLocalized(project.description, loc)}
                </p>
                <span>{t("viewProject")}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.faq}>
        <h2>{t("faqTitle")}</h2>
        <dl>
          {faq.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="inquiry" className={landing.inquiry}>
        <div className={landing.inquiryIntro}>
          <p className={landing.sectionLabel}>{t(`${key}.eyebrow`)}</p>
          <h2>{t("formTitle")}</h2>
          <p>{t("formLead")}</p>
        </div>
        <Suspense fallback={null}>
          <ContactInquiryForm studioEmail={siteConfig.email} embedded />
        </Suspense>
      </section>
    </article>
  );
}
