export type Screenshot = {
  label: string;
  alt: string;
  width: number;
  height: number;
  sources: { width: number; avif: string; webp: string }[];
};

export function ScreenPicture({
  shot,
  sizes,
  full = false,
  priority = false,
  lazy = false,
  className,
}: {
  shot: Screenshot;
  sizes: string;
  full?: boolean;
  priority?: boolean;
  lazy?: boolean;
  className?: string;
}) {
  const sources = full ? shot.sources.slice(-1) : shot.sources;
  const srcSet = (type: "avif" | "webp") => sources.map((s) => s[type] + " " + s.width + "w").join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        className={className}
        src={sources[0].webp}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        decoding="async"
        loading={lazy ? "lazy" : undefined}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
