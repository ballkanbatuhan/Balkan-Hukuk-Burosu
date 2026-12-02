"use client";

import manifest from "./image-manifest.json";

/**
 * Statik export'ta Next.js görsel sunucusu çalışmadığı için `next/image`,
 * `npm run images` ile önceden üretilen AVIF dosyalarına yönlendirilir.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const name = /^\/images\/([^/]+)\.(?:png|jpe?g)$/.exec(src)?.[1];
  const id = name ? (manifest as Record<string, string>)[name] : undefined;
  return id ? `/images/opt/${id}-${width}.avif` : src;
}
