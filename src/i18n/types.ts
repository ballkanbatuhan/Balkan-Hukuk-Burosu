/** Tarayıcıya giden (istemci) bileşenlerin kullandığı kısa metinler. */
export type Chrome = {
  brandSub: string;
  /** Ana menü, sırayla: kurucu, faaliyet alanları, yayın, iletişim */
  nav: { founder: string; practice: string; publication: string; contact: string };
  cta: string;
  openMenu: string;
  closeMenu: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  languageLabel: string;
  footerNavLabel: string;
  footerLegalLabel: string;
  privacyLink: string;
  footerIntro: string;
  notFound: { title: string; text: string; back: string };
  rights: string;
  /** Yalnızca yabancı dil sürümlerinde: hizmetin kapsamı */
  scopeNote?: string;
  map: {
    consent: string;
    load: string;
    open: string;
    titleSuffix: string;
  };
};

export type Fact = { label: string; value: string };
export type Section = { title: string; paragraphs: readonly string[] };
export type PracticeAreaText = { slug: string; title: string; body: string };

export type Dictionary = {
  chrome: Chrome;
  back: string;
  media: {
    portraitAlt: string;
    workspaceAlt: string;
    bookCoverAlt: string;
  };
  seo: {
    homeTitle: string;
    home: string;
    founder: string;
    practiceAreas: string;
    publication: string;
    contact: string;
  };
  hero: {
    location: string;
    slogan: readonly [string, string];
    intro: string;
    about: string;
    contact: string;
  };
  approach: {
    kicker: string;
    title: string;
    principles: readonly { title: string; text: string }[];
  };
  founder: {
    name: string;
    role: string;
    summary: string;
    kicker: string;
    viewProfile: string;
    pageEyebrow: string;
    facts: readonly Fact[];
    sections: readonly Section[];
  };
  practice: {
    kicker: string;
    title: string;
    intro: string;
    more: string;
    eyebrow: string;
    others: string;
    areas: readonly PracticeAreaText[];
  };
  publication: {
    eyebrow: string;
    title: string;
    author: string;
    description: string;
    view: string;
    bookPage: string;
    storeUrl: string;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    address: string;
    phone: string;
    email: string;
    sendEmail: string;
    privacyNotice: string;
    breadcrumb: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    description: string;
    updated: string;
    sections: readonly { id: string; heading: string; paragraphs: readonly string[] }[];
    rightsHeading: string;
    rightsIntro: string;
    rights: readonly string[];
    application: readonly string[];
    /** `{date}` yer tutucusu güncelleme tarihiyle değiştirilir */
    updatedNote: string;
    translationNote?: string;
  };
  structured: {
    description: string;
    founderJobTitle: string;
    homeBreadcrumb: string;
    alumniOf: string;
  };
};
