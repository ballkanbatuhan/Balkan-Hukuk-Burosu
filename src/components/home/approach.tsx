import Image from "next/image";
import { SectionHeader, sectionBlockSpacing } from "@/components/section-header";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { media } from "@/lib/content";

export function Approach({ locale = defaultLocale }: { locale?: Locale }) {
  const t = getDictionary(locale).approach;

  return (
    <section
      id="yaklasim"
      aria-labelledby="yaklasim-baslik"
      className="relative overflow-hidden bg-night text-night-text"
    >
      <Image
        src={media.workspace.src}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        // Dar ekranda bölüm uzun olduğu için object-cover görseli ekrandan geniş çizer.
        sizes="(max-width: 767px) 200vw, 100vw"
        className="object-cover object-[58%_42%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-night/82 via-night/70 to-night/58 lg:via-night/58 lg:to-night/30"
      />

      <div className="section shell relative [&_.kicker]:text-[#e4d3b4]">
        <SectionHeader
          id="yaklasim-baslik"
          kicker={t.kicker}
          title={t.title}
        />

        <div className={sectionBlockSpacing}>
          <dl className="grid gap-10 md:gap-12 lg:grid-cols-3">
            {t.principles.map((principle) => (
              <div key={principle.title}>
                <dt className="kicker text-[#e4d3b4]">{principle.title}</dt>
                <dd className="mt-3 text-pretty text-base leading-7 text-night-text/90">{principle.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
