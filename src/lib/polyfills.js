// next.config.ts, Next.js'in `polyfill-module` dosyası yerine bunu kullanır.
// Next.js güncellenirken node_modules/next/dist/build/polyfills/polyfill-module.js ile karşılaştırın;
// oraya eklenen yeni bir yama bu alias yüzünden pakete girmez.
// Desteklenen tarayıcılarda (Chrome 111+, Safari 16.4+) eksik olabilecek tek özellik URL.canParse.
if (!("canParse" in URL)) {
  URL.canParse = (url, base) => {
    try {
      return Boolean(new URL(url, base));
    } catch {
      return false;
    }
  };
}
