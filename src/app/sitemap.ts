import type { MetadataRoute } from "next";

const SITE = "https://www.delivez.com";

/** /sitemap.xml — add a line here for every page you add to src/app/. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/`, changeFrequency: "weekly", priority: 1 }];
}
