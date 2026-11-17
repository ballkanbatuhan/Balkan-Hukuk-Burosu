import { notFound } from "next/navigation";
import { defaultLocale, isLocale, localeInfo } from "@/i18n/config";

/**
 * /en ve /bs sayfalarının ortak düzeni. Türkçe sayfalar bu klasörün dışındadır.
 * Kök düzen `<html lang="tr">` yazar; burada, sayfa açılırken dil bilgisi düzeltilir.
 */

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === defaultLocale) notFound();

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(localeInfo[lang].htmlLang)};`,
        }}
      />
      {children}
    </>
  );
}
