import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/posts", "/talks", "/projects", "/courses", "/about", "/setup", "/links"];
  return routes.map((r) => ({ url: `${site.url}${r}`, lastModified: new Date() }));
}
