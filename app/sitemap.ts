import type { MetadataRoute } from "next";
import { latestCheckedOn } from "../lib/data";
import { indexableRoutes } from "../lib/routes";
import { SITE_URL } from "../lib/site";

const DATA_PATHS = ["/llms.txt", "/llms-full.txt", "/data/agents.json"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = latestCheckedOn();
  return [...indexableRoutes().map((route) => route.path), ...DATA_PATHS].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
