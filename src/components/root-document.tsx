import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "@/app/globals.css";

const sans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["400", "500", "600"],
});

const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-source-serif",
  weight: ["400", "500"],
});

// İtalik yalnızca 400 ağırlıkta kullanılıyor; tek ağırlık, değişken dosyadan çok daha küçük.
// `subsets` yalnızca ön yüklemeyi belirler: Türkçe/Boşnakça karakterler gerektiğinde yine iner.
const serifItalic = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-serif-italic",
  style: "italic",
  weight: "400",
});

/**
 * Tüm sayfaların `<html>` iskeleti. Dil bilgisi sunucuda yazılsın diye Türkçe sayfalar
 * (`app/(tr)`) ile `/en` ve `/bs` sayfaları (`app/[lang]`) ayrı kök düzen kullanır.
 */
export function RootDocument({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${serifItalic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
