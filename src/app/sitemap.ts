import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { PROJECT_FILTERS } from "@/lib/project-filters";
import { siteConfig } from "@/lib/site";
import { locationPages } from "@/lib/location-pages";
import { getBlogPosts } from "@/data/blog";
import { blogSlugs } from "@/lib/blog-slugs";

const staticPaths = [
  "",
  "/projects",
  "/about",
  "/services",
  "/blog",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["en", "es"] as const;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
        alternates: {
          languages: {
            en: `${siteConfig.url}/en${path}`,
            es: `${siteConfig.url}/es${path}`,
            "x-default": `${siteConfig.url}/en${path}`,
          },
        },
      });
    }

    for (const filter of PROJECT_FILTERS) {
      if (filter.id === "all") continue;
      const path = `/projects?category=${filter.slug}`;
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.65,
        alternates: {
          languages: {
            en: `${siteConfig.url}/en${path}`,
            es: `${siteConfig.url}/es${path}`,
            "x-default": `${siteConfig.url}/en${path}`,
          },
        },
      });
    }

    for (const post of getBlogPosts()) {
      const slugs = blogSlugs[post.id];
      entries.push({
        url: `${siteConfig.url}/${locale}/blog/${slugs[locale]}`,
        lastModified: post.date,
        changeFrequency: "yearly",
        priority: 0.6,
        alternates: {
          languages: {
            en: `${siteConfig.url}/en/blog/${slugs.en}`,
            es: `${siteConfig.url}/es/blog/${slugs.es}`,
            "x-default": `${siteConfig.url}/en/blog/${slugs.en}`,
          },
        },
      });
    }

    for (const page of locationPages) {
      entries.push({
        url: `${siteConfig.url}/${locale}/${page.slugs[locale]}`,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            en: `${siteConfig.url}/en/${page.slugs.en}`,
            es: `${siteConfig.url}/es/${page.slugs.es}`,
            "x-default": `${siteConfig.url}/en/${page.slugs.en}`,
          },
        },
      });
    }

    for (const project of projects) {
      const path = `/projects/${project.slug}`;
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.6,
        images: project.images
          .filter((image) => image.startsWith("/"))
          .map((image) => encodeURI(`${siteConfig.url}${image}`)),
        alternates: {
          languages: {
            en: `${siteConfig.url}/en${path}`,
            es: `${siteConfig.url}/es${path}`,
            "x-default": `${siteConfig.url}/en${path}`,
          },
        },
      });
    }
  }

  return entries;
}
