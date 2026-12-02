import { founder } from "@/content/founder";
import { kvkkNotice } from "@/content/legal";
import { media } from "@/content/media";
import { office } from "@/content/office";
import { practiceAreas } from "@/content/practice-areas";
import { publication } from "@/content/publication";
import { seoCopy } from "@/content/seo";
import { trChrome } from "@/i18n/chrome";
import type { Dictionary } from "@/i18n/types";

/**
 * Türkçe sözlük, mevcut içerik dosyalarından üretilir.
 * Türkçe metin yalnızca orada değişir; burada ikinci bir kopya tutulmaz.
 */
export const tr: Dictionary = {
  chrome: trChrome,
  back: "Ana sayfaya dön",
  media: {
    portraitAlt: media.portrait.alt,
    workspaceAlt: media.workspace.alt,
    bookCoverAlt: media.bookCover.alt,
  },
  seo: {
    homeTitle: seoCopy.homeTitle,
    home: seoCopy.home,
    founder: seoCopy.founder,
    practiceAreas: seoCopy.practiceAreas,
    publication: seoCopy.publication,
    contact: seoCopy.contact,
  },
  hero: {
    location: "İstanbul · Türkiye",
    slogan: office.slogan,
    intro: office.heroIntro,
    about: "Hakkımızda",
    contact: "İletişim",
  },
  approach: {
    kicker: "Büro",
    title: "Vizyonumuz, misyonumuz ve değerlerimiz.",
    principles: office.principles,
  },
  founder: {
    name: founder.name,
    role: founder.role,
    summary: founder.summary,
    kicker: "Kurucu",
    viewProfile: "Profili İncele",
    pageEyebrow: "Hakkımızda",
    facts: founder.facts,
    sections: founder.sections,
  },
  practice: {
    kicker: "Balkan Hukuk Bürosu",
    title: office.practiceTitle,
    intro: office.practiceIntro,
    more: "Daha Fazlası",
    eyebrow: "Faaliyet Alanlarımız",
    others: "Diğer faaliyet alanları",
    areas: practiceAreas,
  },
  publication: {
    eyebrow: publication.eyebrow,
    title: publication.title,
    author: publication.author,
    description: publication.description,
    view: "Yayını İncele",
    bookPage: "Kitabın sayfası",
    storeUrl: publication.storeUrl,
  },
  contact: {
    kicker: "Beyoğlu · İstanbul",
    title: office.contactTitle,
    intro: office.contactIntro,
    address: "Adres",
    phone: "Telefon",
    email: "E-Posta",
    sendEmail: "E-posta gönderin",
    privacyNotice: "Kişisel verilerin işlenmesine ilişkin aydınlatma metni",
    breadcrumb: "İletişim",
  },
  privacy: {
    eyebrow: "Yasal",
    title: kvkkNotice.title,
    description: kvkkNotice.description,
    updated: kvkkNotice.updated,
    sections: kvkkNotice.sections,
    rightsHeading: "Haklarınız",
    rightsIntro: kvkkNotice.rightsIntro,
    rights: kvkkNotice.rights,
    application: kvkkNotice.application,
    updatedNote: "Bu metin {date} tarihinde, sitenin bu tarihteki işleyişine göre yazılmıştır.",
  },
  structured: {
    description: seoCopy.home,
    founderJobTitle: "Avukat",
    homeBreadcrumb: "Ana sayfa",
    alumniOf: "Yeditepe Üniversitesi Hukuk Fakültesi",
  },
};
