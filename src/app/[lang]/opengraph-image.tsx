import { extraLocales } from "@/i18n/pages";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { createOgImage, ogContentType, ogSize } from "@/lib/og-card";

export const dynamic = "force-static";
export const alt = "Balkan Hukuk Bürosu";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return extraLocales.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const slogan = getDictionary(isLocale(lang) ? lang : "en").hero.slogan;
  const second = slogan[1].charAt(0).toLowerCase() + slogan[1].slice(1);

  return createOgImage(`${slogan[0]}, ${second}.`);
}
