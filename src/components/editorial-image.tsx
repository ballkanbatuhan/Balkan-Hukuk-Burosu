import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  sizes: string;
  width?: number;
  height?: number;
  /** Sayfanın ilk ekranında görünen görseller için: hemen ve yüksek öncelikle yüklenir. */
  eager?: boolean;
  className?: string;
  zoom?: boolean;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
};

export function EditorialImage({
  src,
  alt,
  sizes,
  width,
  height,
  eager = false,
  className = "",
  zoom = false,
  objectFit = "cover",
  objectPosition = "center",
}: EditorialImageProps) {
  const aspectStyle =
    width && height ? { aspectRatio: `${width} / ${height}` } : undefined;

  const backgroundClass =
    objectFit === "contain" ? "bg-white" : "bg-cream-deep";

  return (
    <div
      className={`group relative overflow-hidden ${backgroundClass} ${className}`}
      style={aspectStyle}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes={sizes}
        style={{ objectFit, objectPosition }}
        className={
          zoom
            ? "transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]"
            : undefined
        }
      />
    </div>
  );
}
