import { allSubPaths, LocalizedPage, pageMetadata, resolvePage } from "@/i18n/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSubPaths();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[...path]">) {
  const { lang, path } = await params;
  return pageMetadata(resolvePage(lang, path));
}

export default async function LocaleSubPage({ params }: PageProps<"/[lang]/[...path]">) {
  const { lang, path } = await params;
  return <LocalizedPage page={resolvePage(lang, path)} />;
}
