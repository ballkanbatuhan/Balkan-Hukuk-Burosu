import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/arrow-link";
import { EditorialImage } from "@/components/editorial-image";
import { Approach } from "@/components/home/approach";
import { Contact } from "@/components/home/contact";
import { FounderSection } from "@/components/home/founder-section";
import { Hero } from "@/components/home/hero";
import { PracticeAreas } from "@/components/home/practice-areas";
import { Publication } from "@/components/home/publication";
import { JsonLd } from "@/components/json-ld";
import { sectionBodyClass } from "@/components/section-header";
import { SitePage } from "@/components/site-page";
import {
  defaultLocale,
  locales,
  pageSegments,
  parsePath,
  pathFor,
  practiceSlugs,
  type Locale,
  type ParsedPath,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatPracticeNumber, media, site } from "@/lib/content";
import { practiceDescription } from "@/content/practice-areas";
import {
  createMetadata,
  getBookJsonLd,
  getBreadcrumbHome,
  getBreadcrumbJsonLd,
  getFounderJsonLd,
  getLegalServiceJsonLd,
  getPracticeServiceJsonLd,
} from "@/lib/seo";

/** Türkçe dışındaki diller (Türkçe sayfalar kendi dosyalarında durur). */
export const extraLocales = locales.filter((locale) => locale !== defaultLocale);

/** `/en/...` ve `/bs/...` için üretilecek tüm sayfa adresleri (ana sayfa hariç). */
export function allSubPaths(): Array<{ lang: Locale; path: string[] }> {
  return extraLocales.flatMap((lang) => {
    const segments = pageSegments[lang];
    const simple = (["founder", "practice", "publication", "contact", "privacy"] as const).map(
      (key) => ({ lang, path: [segments[key]] }),
    );
    const areas = practiceSlugs[lang].map((slug) => ({
      lang,
      path: [segments.practice, slug],
    }));
    return [...simple, ...areas];
  });
}

export function resolvePage(lang: string, path: string[] = []): ParsedPath {
  const parsed = parsePath(`/${[lang, ...path].join("/")}`);
  if (!parsed || parsed.locale === defaultLocale || parsed.locale !== lang) notFound();
  return parsed;
}

export function pageMetadata(page: ParsedPath) {
  const { locale, key } = page;
  const t = getDictionary(locale);
  const path = pathFor(locale, key, page.practiceTr);

  switch (key) {
    case "home":
      return createMetadata({
        title: t.seo.homeTitle,
        description: t.seo.home,
        path,
        absoluteTitle: true,
      });
    case "founder":
      return createMetadata({ title: t.founder.name, description: t.seo.founder, path });
    case "practice": {
      const area = page.practiceTr ? areaFor(locale, page.practiceTr) : undefined;
      if (area) {
        return createMetadata({
          title: area.title,
          description: practiceDescription(area.body),
          path,
        });
      }
      return createMetadata({ title: t.practice.title, description: t.seo.practiceAreas, path });
    }
    case "publication":
      return createMetadata({
        title: t.publication.title,
        description: t.seo.publication,
        path,
      });
    case "contact":
      return createMetadata({ title: t.contact.title, description: t.seo.contact, path });
    case "privacy":
      return createMetadata({ title: t.privacy.title, description: t.privacy.description, path });
  }
}

function areaFor(locale: Locale, practiceTr: string) {
  const index = practiceSlugs.tr.indexOf(practiceTr);
  return index < 0 ? undefined : getDictionary(locale).practice.areas[index];
}

export function LocalizedPage({ page }: { page: ParsedPath }) {
  const { locale, key } = page;

  switch (key) {
    case "home":
      return <HomeView locale={locale} />;
    case "founder":
      return <FounderView locale={locale} />;
    case "practice":
      return page.practiceTr ? (
        <PracticeDetailView locale={locale} practiceTr={page.practiceTr} />
      ) : (
        <PracticeIndexView locale={locale} />
      );
    case "publication":
      return <PublicationView locale={locale} />;
    case "contact":
      return <ContactView locale={locale} />;
    case "privacy":
      return <PrivacyView locale={locale} />;
  }
}

function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={getLegalServiceJsonLd(locale)} />
      <Hero locale={locale} />
      <Approach locale={locale} />
      <FounderSection locale={locale} />
      <PracticeAreas locale={locale} />
      <Publication locale={locale} />
      <Contact layout="home" locale={locale} />
    </>
  );
}

function FounderView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const founder = t.founder;

  return (
    <SitePage
      locale={locale}
      eyebrow={founder.pageEyebrow}
      title={founder.name}
      description={founder.summary}
      aside={
        <figure className="w-full">
          <EditorialImage
            src={media.portrait.src}
            alt={t.media.portraitAlt}
            width={media.portrait.width}
            height={media.portrait.height}
            objectFit="contain"
            objectPosition="top center"
            eager
            sizes="(min-width: 458px) 20rem, 70vw"
            className="w-full bg-white"
          />
          <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
            <span className="kicker text-ink">{founder.name}</span>
            <span className="kicker">{founder.role}</span>
          </figcaption>
        </figure>
      }
    >
      <JsonLd data={getFounderJsonLd(locale)} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: founder.name, path: pathFor(locale, "founder") },
        ])}
      />
      <div className="space-y-10">
        {founder.sections.map((section) => (
          <section key={section.title}>
            <h2 className="item-title">{section.title}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={sectionBodyClass}>
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SitePage>
  );
}

function PracticeIndexView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).practice;

  return (
    <SitePage locale={locale} eyebrow={t.kicker} title={t.title} description={t.intro}>
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: t.title, path: pathFor(locale, "practice") },
        ])}
      />
      <ol className="border-t border-line">
        {t.areas.map((area, index) => (
          <li key={area.slug} className="border-b border-line">
            <Link
              href={pathFor(locale, "practice", practiceSlugs.tr[index])}
              className="flex items-baseline gap-4 py-5 md:py-6"
            >
              <span className="kicker w-8 tabular-nums">{formatPracticeNumber(index)}</span>
              <span className="item-title">{area.title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </SitePage>
  );
}

function PracticeDetailView({ locale, practiceTr }: { locale: Locale; practiceTr: string }) {
  const t = getDictionary(locale).practice;
  const index = practiceSlugs.tr.indexOf(practiceTr);
  const area = t.areas[index];
  if (!area) notFound();

  const related = Array.from({ length: 3 }, (_, step) => {
    const relatedIndex = (index + step + 1) % t.areas.length;
    return { area: t.areas[relatedIndex], practiceTr: practiceSlugs.tr[relatedIndex] };
  });

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: t.title, path: pathFor(locale, "practice") },
          { name: area.title, path: pathFor(locale, "practice", practiceTr) },
        ])}
      />
      <JsonLd
        data={getPracticeServiceJsonLd(
          {
            title: area.title,
            slug: practiceTr,
            description: practiceDescription(area.body),
          },
          locale,
        )}
      />
      <SitePage locale={locale} eyebrow={t.eyebrow} title={area.title} description={area.body}>
        <nav aria-label={t.others} className="border-t border-line pt-8">
          <p className="kicker">{t.others}</p>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.practiceTr}>
                <Link
                  href={pathFor(locale, "practice", item.practiceTr)}
                  className="item-title"
                >
                  {item.area.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SitePage>
    </>
  );
}

function PublicationView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const publication = t.publication;

  return (
    <SitePage
      locale={locale}
      eyebrow={publication.eyebrow}
      title={publication.title}
      description={publication.description}
      aside={
        <figure className="w-full">
          <Image
            src={media.bookCover.src}
            alt={t.media.bookCoverAlt}
            width={media.bookCover.width}
            height={media.bookCover.height}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 458px) 20rem, 70vw"
            className="h-auto w-full shadow-[0_28px_50px_-32px_rgba(23,26,31,0.55)]"
          />
          <figcaption className="mt-3.5 kicker text-ink">{publication.author}</figcaption>
        </figure>
      }
    >
      <JsonLd data={getBookJsonLd(locale)} />
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: publication.title, path: pathFor(locale, "publication") },
        ])}
      />
      <ArrowLink href={publication.storeUrl}>{publication.bookPage}</ArrowLink>
    </SitePage>
  );
}

function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: t.breadcrumb, path: pathFor(locale, "contact") },
        ])}
      />
      <Contact heading="h1" locale={locale} />
    </>
  );
}

function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).privacy;
  const [controller, ...others] = t.sections;

  return (
    <SitePage locale={locale} eyebrow={t.eyebrow} title={t.title} description={t.description}>
      <JsonLd
        data={getBreadcrumbJsonLd([
          getBreadcrumbHome(locale),
          { name: t.title, path: pathFor(locale, "privacy") },
        ])}
      />
      <div className="space-y-10 text-base leading-7 text-ink-soft">
        <section aria-labelledby={controller.id}>
          <h2 id={controller.id} className="font-serif text-[1.65rem] leading-tight text-ink">
            {controller.heading}
          </h2>
          <p className="mt-4">{controller.paragraphs[0]}</p>
          <address className="mt-4 not-italic text-ink">
            {site.address.street}
            <br />
            {site.address.district} / {site.address.city} {site.address.postalCode}
            <br />
            <a href={site.phoneHref} className="transition-colors hover:text-accent">
              {site.phoneDisplay}
            </a>
            <br />
            <a
              href={`mailto:${site.email}`}
              className="break-all transition-colors hover:text-accent sm:break-normal"
            >
              {site.email}
            </a>
          </address>
        </section>

        {others.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id} className="font-serif text-[1.65rem] leading-tight text-ink">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="haklariniz">
          <h2 id="haklariniz" className="font-serif text-[1.65rem] leading-tight text-ink">
            {t.rightsHeading}
          </h2>
          <p className="mt-4">{t.rightsIntro}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            {t.rights.map((right) => (
              <li key={right}>{right}</li>
            ))}
          </ul>
          <div className="mt-4 space-y-4">
            {t.application.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <div className="space-y-2 text-sm leading-6 text-muted">
          <p>{t.updatedNote.replace("{date}", t.updated)}</p>
          {t.translationNote ? <p>{t.translationNote}</p> : null}
        </div>
      </div>
    </SitePage>
  );
}
