import { notFound } from "next/navigation";
import { RootDocument } from "@/components/root-document";
import { defaultLocale, isLocale, localeInfo } from "@/i18n/config";
import { rootMetadata } from "@/lib/root-metadata";

export const metadata = rootMetadata;

/** /en ve /bs sayfalarının kök düzeni. Türkçe sayfalar `app/(tr)` altındadır. */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === defaultLocale) notFound();

  return <RootDocument lang={localeInfo[lang].htmlLang}>{children}</RootDocument>;
}
