import type { Metadata } from "next";
import { seoCopy } from "@/content/seo";
import { site } from "@/lib/content";

/** İki kök düzenin ortak üst bilgisi; her sayfa kendi başlık ve açıklamasını yazar. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: seoCopy.home,
  applicationName: site.name,
  authors: [{ name: "Av. Zeynep Balkan" }],
  creator: site.name,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.name,
    description: seoCopy.home,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};
