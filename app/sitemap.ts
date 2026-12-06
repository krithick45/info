import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/customers/", "/contact/", ...solutions.map((s) => `/solutions/${s.slug}/`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
