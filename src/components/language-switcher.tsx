"use client";

import { usePathname } from "next/navigation";
import { getChrome } from "@/i18n/chrome";
import { localeInfo, locales, translatePath } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

type LanguageSwitcherProps = {
  className?: string;
};

/**
 * Dil seçici. Aynı sayfanın diğer dildeki karşılığına gider.
 * Bilerek düz bağlantıdır (sayfa yeniden yüklenir): böylece sayfanın dil bilgisi
 * (html lang) her zaman doğru kalır.
 */
export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const current = useLocale();
  const chrome = getChrome(current);

  return (
    <nav aria-label={chrome.languageLabel} className={className}>
      <ul className="flex items-center">
        {locales.map((locale, index) => {
          const info = localeInfo[locale];
          const active = locale === current;

          return (
            <li key={locale} className="flex items-center">
              {index > 0 ? (
                <span aria-hidden="true" className="px-1.5 text-muted/60">
                  /
                </span>
              ) : null}
              {active ? (
                <span
                  className="kicker text-ink"
                  lang={info.htmlLang}
                  aria-current="true"
                  title={info.name}
                >
                  {info.label}
                </span>
              ) : (
                <a
                  href={translatePath(pathname, locale)}
                  lang={info.htmlLang}
                  hrefLang={info.htmlLang}
                  title={info.name}
                  className="kicker transition-colors hover:text-ink"
                >
                  <span aria-hidden="true">{info.label}</span>
                  <span className="sr-only">{info.name}</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
