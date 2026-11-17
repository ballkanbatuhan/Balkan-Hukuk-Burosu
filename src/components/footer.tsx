"use client";

import Link from "next/link";
import { getChrome } from "@/i18n/chrome";
import { pathFor } from "@/i18n/config";
import { useLocale } from "@/i18n/use-locale";
import { site } from "@/lib/content";

export function Footer() {
  const locale = useLocale();
  const chrome = getChrome(locale);
  const navItems = [
    { href: pathFor(locale, "founder"), label: chrome.nav.founder },
    { href: pathFor(locale, "practice"), label: chrome.nav.practice },
    { href: pathFor(locale, "publication"), label: chrome.nav.publication },
    { href: pathFor(locale, "contact"), label: chrome.nav.contact },
  ];
  const copyright = <p>{`© ${site.copyrightYear} ${site.name}. ${chrome.rights}`}</p>;
  const legalItems = [{ href: pathFor(locale, "privacy"), label: chrome.privacyLink }];

  return (
    <footer className="bg-night text-night-text">
      <div className="shell grid gap-12 border-t border-white/10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <p className="font-serif text-[0.95rem] font-medium tracking-[0.16em]">BALKAN</p>
          <p className="kicker mt-1.5 text-night-text/60">{chrome.brandSub}</p>
          <p className="mt-6 max-w-xs text-base leading-7 text-night-text/70">
            {chrome.footerIntro}
          </p>
        </div>
        <nav className="md:col-span-4" aria-label={chrome.footerNavLabel}>
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-base text-night-text/80 transition-colors hover:text-night-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="md:col-span-4" aria-label={chrome.footerLegalLabel}>
          <ul className="space-y-3">
            {legalItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-base text-night-text/80 transition-colors hover:text-night-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs tracking-wide text-night-text/50 sm:flex-row sm:items-end sm:justify-between">
          {chrome.scopeNote ? (
            <div className="flex flex-col gap-1">
              {copyright}
              <p>{chrome.scopeNote}</p>
            </div>
          ) : (
            copyright
          )}
          <div className="flex flex-col gap-1 sm:items-end">
            <p>
              {site.address.street}, {site.address.district} / {site.address.city}
            </p>
            <a href={site.phoneHref} className="transition-colors hover:text-night-text">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
