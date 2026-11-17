"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { defaultLocale, localeFromPathname, parsePath, type Locale } from "@/i18n/config";

const subscribe = () => () => {};

/**
 * Sayfanın dilini adresten okur.
 *
 * Bilinmeyen bir adreste (404) sunucu, tek bir ortak 404 sayfası üretir ve onu Türkçe
 * çizer. Tarayıcı ise gerçek adresi görür. İlk çizimde sunucuyla aynı sonucu (Türkçe)
 * kullanıp hemen ardından gerçek dile geçmek, hidrasyon hatasını önler.
 */
export function useLocale(): Locale {
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!hydrated && parsePath(pathname) === null) return defaultLocale;
  return localeFromPathname(pathname);
}
