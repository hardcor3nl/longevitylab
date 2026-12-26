import { heroSrcSet, heroFallback, heroDims } from "../lib/heroes";
const KNOWN: Record<string, [number, number]> = { "/experts/andrew-huberman.webp": [800, 845], "/experts/bryan-johnson.webp": [800, 1199], "/experts/david-sinclair.webp": [800, 800] };
type Props = { src?: string; alt: string; fill?: boolean; priority?: boolean; sizes?: string; className?: string; width?: number; height?: number; quality?: number; style?: Record<string, string | number> };
/** Guides without a photo get the ribbon drawing from the page mastheads, shaped by the title so no two cards match. */
function LoopArt({ seed }: { seed: string }) {
  const h = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const lobes = 2 + (h % 5), twist = 20 + ((h >>> 4) % 50), squash = 0.6 + ((h >>> 9) % 25) / 100, hue = 178 + ((h >>> 13) % 40), tilt = -40 + ((h >>> 18) % 50);
  const N = 60;
  return (
    <svg viewBox="-300 -170 600 340" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", background: "radial-gradient(circle at 65% 30%, #0f3a5c, #051928 70%)" }}>
      <g transform={`rotate(${tilt}) scale(.74)`} strokeWidth="1.3">
        {Array.from({ length: N }, (_, i) => {
          const a = (i * 2 * Math.PI) / N, r = 150 + 20 * Math.cos(lobes * a);
          const x = r * Math.cos(a), y = r * Math.sin(a) * squash + 30 * Math.sin(2 * a + 0.35);
          return <ellipse key={i} rx="56" ry={(30 + 24 * (1 + Math.sin(lobes * a + 0.9))).toFixed(1)} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((180 * a) / Math.PI + twist * Math.sin(2 * a)).toFixed(1)})`} stroke={`hsl(${Math.round(hue + 30 * Math.sin(a + 0.3))} 92% ${Math.round(66 + 11 * Math.cos(3 * a))}%)`} opacity=".75" />;
        })}
      </g>
    </svg>
  );
}
/** Static stand-in for next/image: hero ids resolve to the self-hosted, pre-resized webp set. */
export default function Image({ src, alt, fill, priority, sizes, className, width, height, quality: _q, style }: Props) {
 if (!src) return <LoopArt seed={alt} />;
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
