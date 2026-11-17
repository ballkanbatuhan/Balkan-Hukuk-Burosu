import { practiceAreas } from "@/content/practice-areas";

export type ChangeFrequency = "weekly" | "monthly" | "yearly";

export type SiteRoute = {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
  /** Hazır olmayan sayfalar sitemap dışında ve noindex kalır. */
  indexable: boolean;
};

/**
 * Sitemap bu listeden üretilir. Bir sayfa yayına hazır olduğunda
 * ilgili kaydın `indexable` alanı true yapılır.
 */
export function getSiteRoutes(): SiteRoute[] {
  const pages: SiteRoute[] = [
    { path: "/", changeFrequency: "weekly", priority: 1, indexable: true },
    {
      path: "/av-zeynep-balkan",
      changeFrequency: "monthly",
      priority: 0.8,
      indexable: true,
    },
    {
      path: "/faaliyet-alanlari",
      changeFrequency: "monthly",
      priority: 0.8,
      indexable: true,
    },
    { path: "/yayin", changeFrequency: "monthly", priority: 0.7, indexable: true },
    { path: "/iletisim", changeFrequency: "yearly", priority: 0.7, indexable: true },
    { path: "/kvkk", changeFrequency: "yearly", priority: 0.3, indexable: true },
  ];

  const areas = practiceAreas.map<SiteRoute>((area) => ({
    path: `/faaliyet-alanlari/${area.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
    indexable: true,
  }));

  return [...pages, ...areas];
}

export function getIndexableRoutes() {
  return getSiteRoutes().filter((route) => route.indexable);
}
