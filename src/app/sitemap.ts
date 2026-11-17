import type { MetadataRoute } from "next";
import { alternatePaths, locales, parsePath } from "@/i18n/config";
import { site } from "@/lib/content";
import { getIndexableRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const lastModified = new Date(site.contentUpdated);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = getIndexableRoutes();

  // Her dil için ayrı bir kayıt; her kayıt diğer dillerdeki karşılığını da bildirir.
  return locales.flatMap((locale) =>
    routes.flatMap((route) => {
      const parsed = parsePath(route.path);
      if (!parsed) return [];

      const paths = alternatePaths(parsed.key, parsed.practiceTr);

      return [
        {
          url: absoluteUrl(paths[locale]),
          lastModified,
          changeFrequency: route.changeFrequency,
          priority: route.priority,
          alternates: {
            languages: {
              tr: absoluteUrl(paths.tr),
              en: absoluteUrl(paths.en),
              bs: absoluteUrl(paths.bs),
            },
          },
        },
      ];
    }),
  );
}
