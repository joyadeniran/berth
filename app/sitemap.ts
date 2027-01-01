import type { MetadataRoute } from "next";
import { services, servicePath } from "@/lib/services";
import { origin, projects } from "@/lib/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...services.map((s) => ({ url: origin + servicePath(s) })),
    ...projects.map((p) => ({ url: origin + "/work/" + p.slug })),
  ];
}
