import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/contact";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: p.status === "ongoing" ? 0.8 : 0.5,
    })),
  ];
}
