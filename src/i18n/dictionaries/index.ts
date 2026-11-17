import type { Locale } from "@/i18n/config";
import { bs } from "@/i18n/dictionaries/bs";
import { en } from "@/i18n/dictionaries/en";
import { tr } from "@/i18n/dictionaries/tr";
import type { Dictionary } from "@/i18n/types";

const dictionaries: Record<Locale, Dictionary> = { tr, en, bs };

/** Yalnızca sunucu bileşenleri kullanır. İstemci bileşenleri `@/i18n/chrome` kullanır. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
