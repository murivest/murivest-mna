import type { MetadataRoute } from "next";
import { ARTICLES } from "../content";

const SITE = "https://murivest.com";

const ROUTES = [
  "/",
  "/what-we-do",
  "/sectors",
  "/capital-thresholds",
  "/process",
  "/why-murivest",
  "/confidentiality",
  "/insights",
  "/contact",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ROUTES.map((path) => ({
      url: SITE + path,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...ARTICLES.map((a) => ({
      url: SITE + "/research/" + a.slug,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
