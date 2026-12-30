import type { MetadataRoute } from "next";
import { origin, projects } from "@/lib/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...projects.map((p) => ({ url: origin + "/work/" + p.slug })),
  ];
}
