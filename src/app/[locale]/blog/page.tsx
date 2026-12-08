import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  buildBreadcrumbStructuredData,
  StructuredData,
} from "@/components/StructuredData";
import { getBlogPosts, getBlogSlug } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import styles from "./blog.module.css";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog" });
  return buildMetadata({
    locale: locale as Locale,
    pathname: `/${locale}/blog`,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale as Locale;
  const t = await getTranslations("Blog");
  const posts = getBlogPosts();

  const blogData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: t("metaTitle"),
    description: t("metaDescription"),
    url: `${siteConfig.url}/${locale}/blog`,
    inLanguage: locale,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title[lang],
      url: `${siteConfig.url}/${locale}/blog/${getBlogSlug(post.id, lang)}`,
      datePublished: post.date,
    })),
  };

  return (
    <div className={styles.page}>
      <StructuredData data={blogData} />
      <StructuredData
        data={buildBreadcrumbStructuredData([
          { name: t("home"), path: `/${locale}` },
          { name: t("title"), path: `/${locale}/blog` },
        ])}
      />
      <h1 className={styles.title}>{t("title")}</h1>
      <p className={styles.lead}>{t("lead")}</p>
      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/blog/${getBlogSlug(post.id, lang)}`}
              className={styles.item}
            >
              <h2>{post.title[lang]}</h2>
              <p>{post.description[lang]}</p>
              <span className={styles.more}>{t("readMore")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
