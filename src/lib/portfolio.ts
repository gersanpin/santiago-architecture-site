import { siteConfig } from "@/lib/site";

export type PortfolioPdf = {
  href: string;
  filename: string;
};

/** Official public selected-works PDF. Served as a static file from /public. */
export function getPortfolioPdf(): PortfolioPdf {
  return siteConfig.portfolio;
}
