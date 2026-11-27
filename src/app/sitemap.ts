import type { MetadataRoute } from "next";
import { DOCTOR_INFO, PATHOLOGIES } from "@/data/doctor";
import { BLOG_POSTS } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-27");

  const mainPages: MetadataRoute.Sitemap = [
    { url: `${DOCTOR_INFO.siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${DOCTOR_INFO.siteUrl}/dr-humberto/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${DOCTOR_INFO.siteUrl}/trajetoria/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${DOCTOR_INFO.siteUrl}/lesoes/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${DOCTOR_INFO.siteUrl}/blog/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${DOCTOR_INFO.siteUrl}/consulta/`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${DOCTOR_INFO.siteUrl}/contato/`, lastModified, changeFrequency: "monthly", priority: 0.85 },
  ];

  const pathologyEntries: MetadataRoute.Sitemap = PATHOLOGIES.map((p) => ({
    url: `${DOCTOR_INFO.siteUrl}/lesoes/${p.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${DOCTOR_INFO.siteUrl}/blog/${post.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...mainPages, ...pathologyEntries, ...blogEntries];
}
