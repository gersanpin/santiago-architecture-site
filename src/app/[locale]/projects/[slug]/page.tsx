import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getLocalized,
  formatPlace,
  formatProjectFacts,
  getNextProject,
  getProjectBySlug,
  getProjectSeoType,
  projects,
  type LocaleCode,
} from "@/data/projects";
import { ProjectGallery } from "@/components/ProjectGallery";
import {
  buildBreadcrumbStructuredData,
  StructuredData,
} from "@/components/StructuredData";
import { IMAGE_QUALITY, IMAGE_UNOPTIMIZED } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.flatMap((project) =>
    (["en", "es"] as const).map((locale) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const lang = locale as LocaleCode;
  const name = getLocalized(project.name, lang);
  const place = formatPlace(project, lang);
  const t = await getTranslations({ locale, namespace: "Projects" });
  const seoTitle = getLocalized(project.seoTitle, lang);
  const seoType = t(`seoTypes.${getProjectSeoType(project)}`);
  // Add the place ("… in Nosara, Costa Rica") so searches like
  // "architecture in Nosara" match, unless the title already names it.
  const country = getLocalized(project.country, lang).trim();
  const inPlace =
    place && !(country && seoTitle.includes(country))
      ? ` ${lang === "es" ? "en" : "in"} ${place}`
      : "";
  return buildMetadata({
    locale: locale as Locale,
    pathname: `/${locale}/projects/${slug}`,
    title: `${seoTitle} — ${seoType}${inPlace}`,
    description: getLocalized(project.seoDescription, lang),
    image: project.images[0] ?? null,
    imageAlt: place ? `${name} — ${place}` : name,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations("Projects");
  const lang = locale as LocaleCode;
  const next = getNextProject(slug);
  const name = getLocalized(project.name, lang);
  const facts = formatProjectFacts(project, lang);
  const credit = project.credit
    ? getLocalized(project.credit, lang)
    : null;
  const publicationLabel = project.publication
    ? getLocalized(project.publication.label, lang)
    : null;
  const nextName = next ? getLocalized(next.name, lang) : null;
  const nextPlace = next ? formatPlace(next, lang) : null;
  const nextImage = next?.images[0] ?? null;
  const place = formatPlace(project, lang);
  const typology = t(`typologies.${project.category}`);
  const galleryAlt = place
    ? `${name} — ${typology}, ${place}`
    : `${name} — ${typology}`;

  // Only facts already in the project file: no invented details.
  const city = getLocalized(project.city, "en").trim();
  const projectData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${siteConfig.url}/${locale}/projects/${slug}#project`,
    name,
    description: getLocalized(project.description, lang),
    genre: typology,
    url: `${siteConfig.url}/${locale}/projects/${slug}`,
    inLanguage: locale,
    ...(project.year ? { dateCreated: String(project.year) } : {}),
    image: project.images
      .filter((image) => image.startsWith("/"))
      .map((image) => encodeURI(`${siteConfig.url}${image}`)),
    creator: { "@id": `${siteConfig.url}/#organization` },
    ...(credit ? { creditText: credit } : {}),
    locationCreated: {
      "@type": "Place",
      name: place || getLocalized(project.country, lang),
      address: {
        "@type": "PostalAddress",
        ...(city ? { addressLocality: city } : {}),
        addressCountry: getLocalized(project.country, "en"),
      },
    },
  };

  return (
    <article className={styles.article}>
      <StructuredData data={projectData} />
      <StructuredData
        data={buildBreadcrumbStructuredData([
          { name: t("home"), path: `/${locale}` },
          { name: t("title"), path: `/${locale}/projects` },
          { name, path: `/${locale}/projects/${slug}` },
        ])}
      />
      <ProjectGallery images={project.images} alt={galleryAlt}>
        <header className={styles.intro}>
          <p className={styles.kicker}>{t(`typologies.${project.category}`)}</p>
          <h1 className={styles.title}>{name}</h1>
          {facts ? <p className={styles.facts}>{facts}</p> : null}
          <p className={styles.lead}>
            {getLocalized(project.description, lang)}
          </p>
          {credit ? <p className={styles.credit}>{credit}</p> : null}
          {publicationLabel && project.publication ? (
            <p className={styles.publication}>
              <a
                href={project.publication.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {publicationLabel}
              </a>
            </p>
          ) : null}
        </header>
      </ProjectGallery>

      {next && nextName && nextImage ? (
        <Link
          href={`/projects/${next.slug}`}
          className={styles.next}
          aria-label={`${t("nextProject")}: ${nextName}`}
        >
          <p className={styles.nextLabel}>{t("nextProject")}</p>
          <div className={styles.nextMedia}>
            <Image
              src={nextImage}
              alt={nextPlace ? `${nextName} — ${nextPlace}` : nextName}
              fill
              sizes="(max-width: 700px) 88vw, (max-width: 1100px) 68vw, 62vw"
              quality={IMAGE_QUALITY}
              unoptimized={IMAGE_UNOPTIMIZED}
              className={styles.nextImage}
            />
          </div>
          <div className={styles.nextMeta}>
            <h2 className={styles.nextName}>{nextName}</h2>
            {nextPlace ? (
              <p className={styles.nextPlace}>{nextPlace}</p>
            ) : null}
          </div>
        </Link>
      ) : null}
    </article>
  );
}
