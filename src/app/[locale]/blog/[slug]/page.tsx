import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  buildBreadcrumbStructuredData,
  StructuredData,
} from "@/components/StructuredData";
import {
  getBlogPost,
  getBlogPosts,
  getBlogSlug,
  getReadingMinutes,
} from "@/data/blog";
import {
  formatPlace,
  getLocalized,
  getProjectBySlug,
} from "@/data/projects";
import { blogSlugs, getBlogPostId } from "@/lib/blog-slugs";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import styles from "../blog.module.css";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getBlogPosts().flatMap((post) =>
    (["en", "es"] as const).map((locale) => ({
      locale,
      slug: getBlogSlug(post.id, locale),
    })),
  );
}

function findPost(locale: string, slug: string) {
  const id = getBlogPostId(locale, slug);
  return id ? getBlogPost(id) : undefined;
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = findPost(locale, slug);
  if (!post) return {};
  const lang = locale as Locale;
  const pathname = `/${locale}/blog/${slug}`;
  const metadata = buildMetadata({
    locale: lang,
    pathname,
    title: post.seoTitle?.[lang] ?? post.title[lang],
    description: post.description[lang],
  });
  const absolute = (path: string) => `${siteConfig.url}${path}`;
  const en = `/en/blog/${blogSlugs[post.id].en}`;
  const es = `/es/blog/${blogSlugs[post.id].es}`;

  return {
    ...metadata,
    alternates: {
      canonical: absolute(pathname),
      languages: { en: absolute(en), es: absolute(es), "x-default": absolute(en) },
    },
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = findPost(locale, slug);
  if (!post) notFound();

  const lang = locale as Locale;
  const t = await getTranslations("Blog");
  const url = `${siteConfig.url}/${locale}/blog/${slug}`;
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.date));

  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title[lang],
    description: post.description[lang],
    url,
    mainEntityOfPage: url,
    inLanguage: locale,
    datePublished: post.date,
    dateModified: post.date,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <article className={styles.page}>
      <StructuredData data={articleData} />
      <StructuredData
        data={buildBreadcrumbStructuredData([
          { name: t("home"), path: `/${locale}` },
          { name: t("title"), path: `/${locale}/blog` },
          { name: post.title[lang], path: `/${locale}/blog/${slug}` },
        ])}
      />
      <p className={styles.label}>{t("title")}</p>
      <h1 className={styles.title}>{post.title[lang]}</h1>
      <p className={styles.lead}>{post.description[lang]}</p>
      <p className={styles.meta}>
        {t("by")} · <time dateTime={post.date}>{date}</time> ·{" "}
        {t("minutes", { minutes: getReadingMinutes(post, lang) })}
      </p>
      <hr className={styles.rule} />

      <div className={styles.body}>
        {post.body[lang].map((block, index) => {
          if ("h2" in block) return <h2 key={index}>{block.h2}</h2>;
          if ("ul" in block)
            return (
              <ul key={index}>
                {block.ul.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          if ("projects" in block)
            return (
              <ul key={index} className={styles.projects}>
                {block.projects.flatMap((projectSlug) => {
                  const project = getProjectBySlug(projectSlug);
                  if (!project) return [];
                  return [
                    <li key={projectSlug}>
                      <Link href={`/projects/${projectSlug}`}>
                        {getLocalized(project.name, lang)}
                      </Link>{" "}
                      · {formatPlace(project, lang)}
                    </li>,
                  ];
                })}
              </ul>
            );
          return <p key={index}>{block.p}</p>;
        })}
      </div>

      <section className={styles.cta}>
        <h2>{t("ctaTitle")}</h2>
        <p>{t("ctaBody")}</p>
        <Link href="/contact?start=1" className={styles.ctaLink}>
          {t("cta")}
        </Link>
      </section>

      <Link href="/blog" className={styles.back}>
        {t("allPosts")}
      </Link>
    </article>
  );
}
