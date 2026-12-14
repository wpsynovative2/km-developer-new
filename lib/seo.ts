import type { Metadata } from "next";
import { siteUrl } from "./contact";
import { partnerAlt, type Partner } from "./partners";
import { site } from "./site";

export const organizationId = `${siteUrl}/#organization`;

type PageSeo = {
  /** Without the "| KM Developers" suffix, which the root layout's template adds. */
  title: string;
  description: string;
  path: string;
  image: { url: string; width?: number; height?: number; alt: string };
  keywords: string[];
};

/**
 * Metadata for an inner page. Next.js replaces `openGraph` as a whole instead of
 * merging it with the layout's, so the shared fields are repeated here.
 */
export function pageMetadata({ title, description, path, image, keywords }: PageSeo): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image.url] },
  };
}

/** schema.org Person, shared by the home page and the partner's own page. */
export function personSchema(p: Partner) {
  const url = `${siteUrl}/partners/${p.slug}`;
  return {
    "@type": "Person",
    "@id": `${url}#person`,
    name: p.name,
    ...(p.knownAs !== p.name ? { alternateName: p.knownAs } : {}),
    jobTitle: p.role,
    description: p.summary,
    image: { "@type": "ImageObject", url: `${siteUrl}${p.image}`, caption: partnerAlt(p) },
    url,
    worksFor: { "@type": "RealEstateAgent", "@id": organizationId, name: site.name, url: siteUrl },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${siteUrl}${t.path}`,
    })),
  };
}
