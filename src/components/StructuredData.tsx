import { siteConfig } from "@/lib/site";
import { projects } from "@/data/projects";

type JsonLd = Record<string, unknown>;

type BreadcrumbItem = {
  name: string;
  path: string;
};

function serialize(data: JsonLd) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function StructuredData({ data }: { data: JsonLd }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(data) }}
    />
  );
}

/** Countries where the studio has projects, from the project list. */
function projectCountries(): string[] {
  return Array.from(new Set(projects.map((p) => p.country.en.trim()))).filter(
    Boolean,
  );
}

const SPECIALTIES = [
  "Architecture",
  "Organic architecture",
  "Residential architecture",
  "Villas and private residences",
  "Hospitality architecture",
  "Hotels and resorts",
  "Tiny homes",
  "Masterplanning",
  "Real estate development",
  "Design and build",
  "Landscape-integrated architecture",
  "3D modelling",
];

export function buildSiteStructuredData(): JsonLd {
  const organizationId = `${siteConfig.url}/#organization`;
  const personId = `${siteConfig.url}/#gerardo-santiago`;
  const profiles = [siteConfig.instagram.url, ...siteConfig.otherProfiles];
  const areaServed = projectCountries().map((name) => ({
    "@type": "Country",
    name,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": organizationId },
        inLanguage: ["en", "es"],
      },
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        description:
          "International architecture and design studio founded by architect Gerardo Santiago Pineda, focused on organic architecture integrated with landscape: private residences, villas, tiny homes, hotels and resorts, masterplanning, and real estate development, from concept to construction.",
        email: siteConfig.email,
        telephone: siteConfig.whatsapp.display,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: siteConfig.email,
          telephone: siteConfig.whatsapp.display,
          url: `${siteConfig.url}/en/contact`,
          availableLanguage: ["English", "Spanish"],
        },
        areaServed,
        knowsAbout: SPECIALTIES,
        sameAs: profiles,
        founder: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Gerardo Santiago Pineda",
        jobTitle: "Architect",
        description:
          "Architect and founder of Santiago Architecture, an international studio for organic, landscape-integrated architecture.",
        url: `${siteConfig.url}/en/about`,
        knowsAbout: SPECIALTIES,
        worksFor: { "@id": organizationId },
        ...(siteConfig.personProfiles.length
          ? { sameAs: siteConfig.personProfiles }
          : {}),
      },
    ],
  };
}

export function buildBreadcrumbStructuredData(
  items: BreadcrumbItem[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqStructuredData(
  items: { question: string; answer: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
