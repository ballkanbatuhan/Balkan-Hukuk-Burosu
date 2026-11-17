import { extraLocales, LocalizedPage, pageMetadata, resolvePage } from "@/i18n/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return extraLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return pageMetadata(resolvePage(lang));
}

export default async function LocaleHomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return <LocalizedPage page={resolvePage(lang)} />;
}
