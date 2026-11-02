import { heroSrcSet, heroFallback, heroDims } from "../lib/heroes";
const KNOWN: Record<string, [number, number]> = { "/experts/andrew-huberman.webp": [800, 845], "/experts/bryan-johnson.webp": [800, 1199], "/experts/david-sinclair.webp": [800, 800] };
type Props = { src?: string; alt: string; fill?: boolean; priority?: boolean; sizes?: string; className?: string; width?: number; height?: number; quality?: number; style?: Record<string, string | number> };
/** Static stand-in for next/image: hero ids resolve to the self-hosted, pre-resized webp set. */
export default function Image({ src, alt, fill, priority, sizes, className, width, height, quality: _q, style }: Props) {
  // entries without an image: render nothing, the card's tinted frame stays (an <img> with no src is a broken image and a CLS warning)
  if (!src) return null;
  const set = heroSrcSet(src);
  const fillStyle = fill ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%", ...style } : style;
  return (
    <img
      src={set ? heroFallback(src) : src}
      srcSet={set ?? undefined}
      sizes={set ? sizes ?? "100vw" : undefined}
      alt={alt}
      width={width ?? (set ? heroDims(src).width : KNOWN[src]?.[0])}
      height={height ?? (set ? heroDims(src).height : KNOWN[src]?.[1])}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className={className}
      style={fillStyle}
    />
  );
}
