import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";
import { RootDocument } from "@/components/root-document";
import { rootMetadata } from "@/lib/root-metadata";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "404 | Balkan Hukuk Bürosu",
  robots: { index: false, follow: true },
};

/**
 * Hiçbir adresle eşleşmeyen istekler. İki ayrı kök düzen olduğu için tam belge döndürür;
 * metin, açılan adrese göre tarayıcıda Türkçe, İngilizce veya Boşnakça olur.
 */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="tr">
      <NotFoundContent />
    </RootDocument>
  );
}
