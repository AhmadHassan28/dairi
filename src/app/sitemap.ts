import type { MetadataRoute } from "next";
import { mockCategories, mockProducts } from "@/data/mock";
import { siteConfig } from "@/config/site";

const staticRoutes = ["", "/about", "/contact", "/faq", "/how-we-keep-it-fresh", "/meet-malai", "/search", "/track-order"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes,
    ...mockCategories.map((category) => `/category/${category.slug}`),
    ...mockProducts.map((product) => `/product/${product.slug}`),
  ];
  return routes.map((path) => ({
    url: new URL(path, siteConfig.siteUrl).toString(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path.startsWith("/product/") ? 0.8 : 0.6,
  }));
}

