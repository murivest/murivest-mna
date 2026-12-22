import type { MetadataRoute } from "next";
import { ARTICLES } from "../content";

const SITE = "https://murivest.com";

const ROUTES = [
  "/",
  "/what-we-do",
  "/sectors",
  "/market-intelligence",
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
      lastModified: new Date("2026-12-22"),
      changeFrequency: path === "/market-intelligence" || path === "/insights" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : path === "/market-intelligence" || path === "/insights" ? 0.9 : 0.8,
    })),
    ...ARTICLES.map((a) => ({
      url: SITE + "/research/" + a.slug,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: a.featured ? 0.85 : 0.75,
    })),
  ];
}
