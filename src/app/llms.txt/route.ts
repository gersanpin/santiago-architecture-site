import { siteConfig } from "@/lib/site";
import { formatProjectFacts, getLocalized, projects } from "@/data/projects";
import { getBlogPosts, getBlogSlug } from "@/data/blog";

/**
 * /llms.txt — a plain-text summary of the studio for AI assistants
 * (ChatGPT, Claude, Perplexity…). Built from the project list, so it stays
 * up to date when projects change.
 */
export const dynamic = "force-static";

export function GET() {
  const url = siteConfig.url;
  const countries = Array.from(
    new Set(projects.map((p) => p.country.en.trim())),
  ).filter(Boolean);

  const projectLines = projects.map((p) => {
    const facts = formatProjectFacts(p, "en");
    return `- [${getLocalized(p.name, "en")}](${url}/en/projects/${p.slug}): ${facts}. ${getLocalized(p.seoDescription, "en")}`;
  });

  const blogLines = getBlogPosts().map(
    (post) =>
      `- [${post.title.en}](${url}/en/blog/${getBlogSlug(post.id, "en")}): ${post.description.en}`,
  );

  const text = `# ${siteConfig.name}

> International architecture and design studio founded by architect Gerardo Santiago Pineda. Organic architecture integrated with landscape: private residences, villas, tiny homes, hotels and resorts, masterplanning, and real estate development, from first idea to construction. Works in English and Spanish with private clients, developers, and investors.

Projects in: ${countries.join(", ")}.

## Services

- Architecture: from initial concept to architectural definition, integrating function, materials, landscape, and spatial experience.
- Design + Build: carries the project from design to execution, coordinating the teams needed to build it.
- Masterplanning: large-scale plans integrating architecture, landscape, circulation, views, privacy, amenities, and future growth.
- Development and investment: turns land and real estate opportunities into projects with identity for developers and investors.
- Sectors: residential (residences, villas, tiny homes), hospitality (hotels, resorts, villas), and large-scale developments.

## Contact

- Email: ${siteConfig.email}
- WhatsApp: ${siteConfig.whatsapp.display} (${siteConfig.whatsapp.url})
- Contact form: ${url}/en/contact
- Instagram: ${siteConfig.instagram.url}
- Pinterest: https://www.pinterest.com/santiagoarchitecture/
- Behance (portfolio of Gerardo Santiago): https://www.behance.net/gersantiago

## Pages

- [About the studio](${url}/en/about)
- [Services](${url}/en/services)
- [Projects](${url}/en/projects)
- [Contact](${url}/en/contact)
- [Architect in Tulum](${url}/en/architect-tulum): residences, villas, cabins, masterplans, and developments in Tulum and across the Yucatán Peninsula
- [Architects in Costa Rica](${url}/en/architect-costa-rica): eco-villages, villas, cabins, prefab tiny homes, masterplans, and hospitality projects in Costa Rica, including Nosara
- Spanish version: ${url}/es

## Blog

${blogLines.join("\n")}

## Projects

${projectLines.join("\n")}
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
