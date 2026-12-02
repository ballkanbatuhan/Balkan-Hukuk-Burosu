import type { NextConfig } from "next";
import imageWidths from "./src/lib/image-widths.json";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    ...imageWidths,
  },
  experimental: {
    // Tailwind çıktısı küçük olduğu için HTML'e gömülür; ilk boyama ayrı bir CSS isteğini beklemez.
    inlineCss: true,
    // İki kök düzen olduğu için eşleşmeyen adreslerin 404 sayfası `app/global-not-found.tsx`.
    globalNotFound: true,
  },
  turbopack: {
    resolveAlias: {
      // Next.js'in eski tarayıcı yamaları yerine yalnızca hedef tarayıcılarda eksik olanı koy.
      "../build/polyfills/polyfill-module": "./src/lib/polyfills.js",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
