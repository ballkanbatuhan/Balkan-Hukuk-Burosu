"use client";

import { ArrowLink } from "@/components/arrow-link";
import { pageHeadingClass, sectionLedeClass } from "@/components/section-header";
import { getChrome } from "@/i18n/chrome";
import { pathFor } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";

/** 404 sayfası; ziyaretçinin açtığı adrese göre Türkçe, İngilizce veya Boşnakça görünür. */
export function NotFoundContent() {
  const locale = useLocale();
  const t = getChrome(locale).notFound;

  return (
    <article className="section shell">
      <p className="kicker">404</p>
      <h1 className={`mt-4 ${pageHeadingClass}`}>{t.title}</h1>
      <p className={sectionLedeClass}>{t.text}</p>
      <div className="mt-10">
        <ArrowLink href={pathFor(locale, "home")}>{t.back}</ArrowLink>
      </div>
    </article>
  );
}
