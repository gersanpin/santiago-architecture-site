import type { Locale } from "@/i18n/routing";

/**
 * Article addresses in each language. Kept apart from the article texts
 * (src/data/blog.ts) so the language switcher can use it without loading
 * every article in the browser.
 */
export const blogSlugs = {
  nosara: { es: "construir-una-casa-en-nosara", en: "building-a-home-in-nosara" },
  chukum: { es: "que-es-el-chukum", en: "what-is-chukum" },
  ferrocement: { es: "ferrocemento", en: "ferrocement" },
  naturalBuilding: { es: "bioconstruccion", en: "natural-building" },
  ecovillages: { es: "como-disenar-una-ecoaldea", en: "how-to-design-an-ecovillage" },
  organicArchitecture: { es: "que-es-la-arquitectura-organica", en: "what-is-organic-architecture" },
  jungle: { es: "construir-en-la-selva", en: "building-in-the-jungle" },
  prefabTinyHomes: { es: "tiny-homes-prefabricadas", en: "prefab-tiny-homes" },
} as const satisfies Record<string, Record<Locale, string>>;

export type BlogPostId = keyof typeof blogSlugs;

export function getBlogPostId(locale: string, slug: string): BlogPostId | undefined {
  return (Object.keys(blogSlugs) as BlogPostId[]).find(
    (id) => blogSlugs[id][locale as Locale] === slug,
  );
}

/**
 * The same article in another language, e.g. "/blog/ferrocemento" →
 * "/blog/ferrocement". Other paths are returned unchanged.
 */
export function translateBlogPath(pathname: string, to: Locale): string {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!match) return pathname;
  const id = (Object.keys(blogSlugs) as BlogPostId[]).find((key) =>
    (Object.values(blogSlugs[key]) as string[]).includes(match[1]),
  );
  return id ? `/blog/${blogSlugs[id][to]}` : pathname;
}
