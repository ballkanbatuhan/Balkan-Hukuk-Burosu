import type { Metadata } from "next";
import { media } from "@/content/media";
import { publication } from "@/content/publication";
import { seoCopy } from "@/content/seo";
import { site } from "@/content/site";
import {
  alternatePaths,
  defaultLocale,
  localeInfo,
  locales,
  parsePath,
  pathFor,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  absoluteTitle?: boolean;
};

export function absoluteUrl(path: string) {
  if (path === "/") return site.url;
  return new URL(path, site.url).toString();
}

export function createMetadata({
  title,
  description,
  path,
  index = true,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const parsed = parsePath(path);
  const locale: Locale = parsed?.locale ?? defaultLocale;
  const languages = parsed ? alternatePaths(parsed.key, parsed.practiceTr) : null;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...(languages
        ? {
            languages: {
              tr: languages.tr,
              en: languages.en,
              bs: languages.bs,
              "x-default": languages.tr,
            },
          }
        : {}),
    },
    robots: {
      index,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function officeJsonLdId() {
  return `${site.url}/#hukuk-burosu`;
}

export function founderJsonLdId() {
  return `${site.url}/#av-zeynep-balkan`;
}

/** Yazar ve kurucu her yerde aynı kimlikle anılır; arama motorları kayıtları tek kişide birleştirir. */
function founderReference(locale: Locale) {
  return {
    "@type": "Person",
    "@id": founderJsonLdId(),
    name: "Zeynep Balkan",
    honorificPrefix: "Av.",
    jobTitle: getDictionary(locale).structured.founderJobTitle,
    url: absoluteUrl(pathFor(locale, "founder")),
  };
}

export function getLegalServiceJsonLd(locale: Locale = defaultLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": officeJsonLdId(),
    name: site.name,
    url: site.url,
    description: locale === defaultLocale ? seoCopy.home : getDictionary(locale).seo.home,
    telephone: "+905396041131",
    email: site.email,
    image: absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.mapsHref,
    founder: founderReference(locale),
    logo: absoluteUrl("/icon.svg"),
    areaServed: {
      "@type": "City",
      name: "İstanbul",
    },
    sameAs: [site.mapsHref],
  };
}

/** `area.slug` her zaman Türkçe adres kimliğidir; yerel adres `pathFor` ile üretilir. */
export function getPracticeServiceJsonLd(
  area: { title: string; slug: string; description: string },
  locale: Locale = defaultLocale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    description: area.description,
    url: absoluteUrl(pathFor(locale, "practice", area.slug)),
    serviceType: area.title,
    areaServed: {
      "@type": "City",
      name: "İstanbul",
    },
    provider: {
      "@id": officeJsonLdId(),
    },
  };
}

export function getFounderJsonLd(locale: Locale = defaultLocale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    ...founderReference(locale),
    description: dict.seo.founder,
    image: absoluteUrl("/images/zeynep-balkan-portre.png"),
    worksFor: {
      "@type": "LegalService",
      "@id": officeJsonLdId(),
      name: site.name,
      url: site.url,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: dict.structured.alumniOf,
    },
  };
}

/** Sitedeki yayın sayfası; kitabın asıl adı Türkçedir, diğer dillerde çevirisi ayrıca belirtilir. */
export function getBookJsonLd(locale: Locale = defaultLocale) {
  const title = getDictionary(locale).publication.title;
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${site.url}/#kitap`,
    name: publication.title,
    ...(title === publication.title ? {} : { alternateName: title }),
    inLanguage: "tr",
    description: getDictionary(locale).publication.description,
    url: absoluteUrl(pathFor(locale, "publication")),
    image: absoluteUrl(media.bookCover.src),
    author: founderReference(locale),
    sameAs: [publication.storeUrl],
  };
}

export const breadcrumbHome = { name: "Ana sayfa", path: "/" } as const;

export function getBreadcrumbHome(locale: Locale = defaultLocale) {
  return {
    name: getDictionary(locale).structured.homeBreadcrumb,
    path: pathFor(locale, "home"),
  };
}

export function getBreadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
