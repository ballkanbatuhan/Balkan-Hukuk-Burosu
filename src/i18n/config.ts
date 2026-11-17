/**
 * Çok dilli yapı. Ana dil Türkçedir ve adresleri değişmez (/iletisim).
 * İngilizce ve Boşnakça sürümler /en ve /bs altında yayımlanır.
 */
export const locales = ["tr", "en", "bs"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const localeInfo: Record<
  Locale,
  { label: string; name: string; htmlLang: string; ogLocale: string }
> = {
  tr: { label: "TR", name: "Türkçe", htmlLang: "tr", ogLocale: "tr_TR" },
  en: { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US" },
  bs: { label: "BS", name: "Bosanski", htmlLang: "bs", ogLocale: "bs_BA" },
};

export type PageKey = "home" | "founder" | "practice" | "publication" | "contact" | "privacy";

/** Her dilde sayfaların adres parçası. Türkçe değerler mevcut adreslerle aynıdır. */
export const pageSegments: Record<Locale, Record<Exclude<PageKey, "home">, string>> = {
  tr: {
    founder: "av-zeynep-balkan",
    practice: "faaliyet-alanlari",
    publication: "yayin",
    contact: "iletisim",
    privacy: "kvkk",
  },
  en: {
    founder: "zeynep-balkan",
    practice: "practice-areas",
    publication: "publication",
    contact: "contact",
    privacy: "privacy-notice",
  },
  bs: {
    founder: "zeynep-balkan",
    practice: "oblasti-rada",
    publication: "publikacija",
    contact: "kontakt",
    privacy: "obavijest-o-privatnosti",
  },
};

/**
 * Faaliyet alanı adresleri. Sıra, `content/practice-areas.ts` ile birebir aynıdır;
 * Türkçe adres her zaman "kimlik" olarak kullanılır.
 */
export const practiceSlugs: Record<Locale, readonly string[]> = {
  tr: [
    "icra-ve-iflas-hukuku",
    "aile-hukuku",
    "is-hukuku",
    "kira-hukuku",
    "ceza-hukuku",
    "miras-hukuku",
    "gayrimenkul-hukuku",
    "tuketici-hukuku",
    "vergi-hukuku",
    "ticaret-hukuku",
    "fikri-ve-sinai-haklar",
    "bilisim-hukuku",
  ],
  en: [
    "enforcement-and-bankruptcy-law",
    "family-law",
    "employment-law",
    "lease-law",
    "criminal-law",
    "inheritance-law",
    "real-estate-law",
    "consumer-law",
    "tax-law",
    "commercial-law",
    "intellectual-property-law",
    "information-technology-law",
  ],
  bs: [
    "izvrsno-i-stecajno-pravo",
    "porodicno-pravo",
    "radno-pravo",
    "pravo-zakupa",
    "krivicno-pravo",
    "nasljedno-pravo",
    "pravo-nekretnina",
    "potrosacko-pravo",
    "porezno-pravo",
    "privredno-pravo",
    "intelektualno-vlasnistvo",
    "pravo-informacionih-tehnologija",
  ],
};

export type ParsedPath = {
  locale: Locale;
  key: PageKey;
  /** Türkçe faaliyet alanı adresi (yalnızca key === "practice" ve alt sayfada) */
  practiceTr?: string;
};

/** "/en/practice-areas/family-law" gibi bir adresi çözer. Tanınmayan adreste null döner. */
export function parsePath(pathname: string): ParsedPath | null {
  const parts = pathname.split("/").filter(Boolean);
  let locale: Locale = defaultLocale;

  if (parts[0] && isLocale(parts[0]) && parts[0] !== defaultLocale) {
    locale = parts[0];
    parts.shift();
  }

  if (parts.length === 0) return { locale, key: "home" };

  const segments = pageSegments[locale];
  const keys = Object.keys(segments) as Array<keyof typeof segments>;
  const key = keys.find((k) => segments[k] === parts[0]);
  if (!key) return null;

  if (key === "practice" && parts.length === 2) {
    const index = practiceSlugs[locale].indexOf(parts[1]);
    if (index < 0) return null;
    return { locale, key, practiceTr: practiceSlugs.tr[index] };
  }

  if (parts.length > 1) return null;
  return { locale, key };
}

/** Bir sayfanın verilen dildeki adresini üretir. */
export function pathFor(locale: Locale, key: PageKey, practiceTr?: string): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  if (key === "home") return prefix || "/";

  const base = `${prefix}/${pageSegments[locale][key]}`;
  if (key === "practice" && practiceTr) {
    const index = practiceSlugs.tr.indexOf(practiceTr);
    return `${base}/${practiceSlugs[locale][index]}`;
  }
  return base;
}

/** Aynı sayfanın diğer dillerdeki karşılığı. */
export function translatePath(pathname: string, to: Locale): string {
  const parsed = parsePath(pathname);
  if (!parsed) return pathFor(to, "home");
  return pathFor(to, parsed.key, parsed.practiceTr);
}

/** Adresten dili okur (tanınmayan adreslerde Türkçe). */
export function localeFromPathname(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return first && isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

/** Bir sayfanın tüm dillerdeki adresleri (hreflang için). */
export function alternatePaths(key: PageKey, practiceTr?: string): Record<Locale, string> {
  return {
    tr: pathFor("tr", key, practiceTr),
    en: pathFor("en", key, practiceTr),
    bs: pathFor("bs", key, practiceTr),
  };
}
