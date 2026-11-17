import { legalNav, mainNav } from "@/content/site";
import { office } from "@/content/office";
import type { Locale } from "@/i18n/config";
import type { Chrome } from "@/i18n/types";

/**
 * Tarayıcıya giden bileşenlerin (menü, alt bilgi, harita) kullandığı kısa metinler.
 * Uzun sayfa metinleri bu dosyaya girmez; onlar yalnızca sunucuda kullanılır.
 */
const navLabel = (href: string) => mainNav.find((item) => item.href === href)?.label ?? "";

export const trChrome: Chrome = {
  brandSub: "Hukuk Bürosu",
  nav: {
    founder: navLabel("/av-zeynep-balkan"),
    practice: navLabel("/faaliyet-alanlari"),
    publication: navLabel("/yayin"),
    contact: navLabel("/iletisim"),
  },
  cta: "İLETİŞİME GEÇ",
  openMenu: "Menüyü aç",
  closeMenu: "Menüyü kapat",
  mainNavLabel: "Ana menü",
  mobileNavLabel: "Mobil menü",
  languageLabel: "Dil seçimi",
  footerNavLabel: "Alt menü",
  footerLegalLabel: "Yasal bağlantılar",
  privacyLink: legalNav[0].label,
  footerIntro: office.practiceIntro,
  notFound: {
    title: "Sayfa bulunamadı.",
    text: "Aradığınız sayfa taşınmış veya henüz yayımlanmamış olabilir.",
    back: "Ana sayfaya dön",
  },
  rights: "Tüm hakları saklıdır.",
  map: {
    consent:
      "Harita, siz isteyince Google Haritalar’dan yüklenir. Yüklediğinizde IP adresiniz Google’a iletilir.",
    load: "Haritayı yükle",
    open: "Haritada aç",
    titleSuffix: "konumu",
  },
};

export const enChrome: Chrome = {
  brandSub: "Hukuk Bürosu",
  nav: {
    founder: "AV. ZEYNEP BALKAN",
    practice: "PRACTICE AREAS",
    publication: "PUBLICATION",
    contact: "CONTACT",
  },
  cta: "CONTACT US",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavLabel: "Main menu",
  mobileNavLabel: "Mobile menu",
  languageLabel: "Language",
  footerNavLabel: "Footer menu",
  footerLegalLabel: "Legal links",
  privacyLink: "Privacy Notice",
  footerIntro: "A trusted address for your legal needs.",
  notFound: {
    title: "Page not found.",
    text: "The page you are looking for may have been moved or may not have been published yet.",
    back: "Back to the home page",
  },
  rights: "All rights reserved.",
  scopeNote: "Legal services are provided under Turkish law.",
  map: {
    consent:
      "The map is loaded from Google Maps only when you choose to. When you load it, your IP address is transmitted to Google.",
    load: "Load map",
    open: "Open in maps",
    titleSuffix: "location",
  },
};

export const bsChrome: Chrome = {
  brandSub: "Hukuk Bürosu",
  nav: {
    founder: "AV. ZEYNEP BALKAN",
    practice: "OBLASTI RADA",
    publication: "PUBLIKACIJA",
    contact: "KONTAKT",
  },
  cta: "KONTAKTIRAJTE NAS",
  openMenu: "Otvorite meni",
  closeMenu: "Zatvorite meni",
  mainNavLabel: "Glavni meni",
  mobileNavLabel: "Mobilni meni",
  languageLabel: "Jezik",
  footerNavLabel: "Meni u podnožju",
  footerLegalLabel: "Pravne veze",
  privacyLink: "Obavijest o privatnosti",
  footerIntro: "Pouzdana adresa za vaše pravne potrebe.",
  notFound: {
    title: "Stranica nije pronađena.",
    text: "Stranica koju tražite možda je premještena ili još nije objavljena.",
    back: "Povratak na početnu stranicu",
  },
  rights: "Sva prava zadržana.",
  scopeNote: "Pravne usluge pružaju se prema turskom pravu.",
  map: {
    consent:
      "Karta se s Google Maps učitava tek kada to odaberete. Prilikom učitavanja vaša IP adresa prosljeđuje se Googleu.",
    load: "Učitajte kartu",
    open: "Otvorite na karti",
    titleSuffix: "lokacija",
  },
};

const chromes: Record<Locale, Chrome> = { tr: trChrome, en: enChrome, bs: bsChrome };

export function getChrome(locale: Locale): Chrome {
  return chromes[locale];
}
