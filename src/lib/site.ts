export const siteConfig = {
  name: "Santiago Architecture",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://santiago-architecture.com"
  ).replace(/\/+$/, ""),
  /** Public studio inbox — only address shown on the site. */
  email: "hello@santiago-architecture.com",
  /** Default share image when a page has no project-specific photo. */
  ogImage: "/projects/casa-sisal/00.png",
  instagram: {
    handle: "Santiago.architecture",
    url: "https://www.instagram.com/santiago.architecture/",
  },
  /**
   * Other public profiles of the studio or of Gerardo (LinkedIn, Houzz,
   * ArchDaily, Google Business…). Search engines and AI assistants use these
   * links to confirm it is the same studio everywhere. Add full URLs here.
   */
  otherProfiles: ["https://www.pinterest.com/santiagoarchitecture/"] as string[],
  /** Gerardo's own public profiles (linked to him as a person). */
  personProfiles: ["https://www.behance.net/gersantiago"] as string[],
  /** Public WhatsApp number, with country code. */
  whatsapp: {
    display: "+52 55 8335 8297",
    url: "https://wa.me/525583358297",
  },
  /** Optional booking page (Calendly, Cal.com, etc.). */
  meetingUrl: process.env.NEXT_PUBLIC_MEETING_URL ?? "",
  /**
   * Selected-works PDF, served from
   * public/portfolio/santiago-architecture-selected-works-2026.pdf
   * Keep it under 25 MiB: Cloudflare rejects larger static files.
   */
  portfolio: {
    href: "/portfolio/santiago-architecture-selected-works-2026.pdf",
    filename: "Santiago Architecture — Selected Works 2026.pdf",
  },
};
