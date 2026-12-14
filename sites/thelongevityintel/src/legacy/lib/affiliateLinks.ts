import data from "../../data/affiliates.json";
import aliasData from "../../data/affiliate-aliases.json";

type Entry = { id: string; url: string; network: string; status: "live" | "plain" };
const entries = data as unknown as Entry[];
const byId = new Map(entries.map((e) => [e.id, e]));
/** Retired duplicate ids mapped to the id that replaced them; `/go/<old>` 301s to `/go/<new>` in functions/go. */
export const affiliateAliases = aliasData as Record<string, string>;
const canonicalId = (slug: string) => affiliateAliases[slug] ?? slug;
export const affiliateLinks: Record<string, string> = Object.fromEntries(entries.map((e) => [e.id, e.url]));
export const goPath = (slug: string) => `/go/${canonicalId(slug)}`;
export const getAffiliateDestination = (slug: string) => byId.get(canonicalId(slug))?.url ?? null;
/**
 * True only for programmes marked `live` in the registry (Amazon Associates thelongevityintel-20, Awin, and the named
 * Oxford Healthspan / Sunlighten referral links). Plain brand links are not sponsored and carry no affiliate label.
 */
export const isAffiliateDestination = (slug: string) => byId.get(canonicalId(slug))?.status === "live";

/**
 * The same rule rehype-affiliates.mjs applies to MDX bodies, for the legacy React pages: a `/go/<id>` href for a
 * `live` programme stays on the tracked hop with rel="sponsored nofollow noopener"; a `plain` id links straight to
 * the vendor with rel="noopener". Non-/go/ hrefs and unknown ids come back unchanged (the link check reports those).
 */
export function affiliateAnchor(href: string): { href: string; rel?: string; sponsored: boolean; amazon?: boolean } {
  const m = /^\/go\/([a-z0-9-]+)\/?$/.exec(href);
  const e = m ? byId.get(canonicalId(m[1])) : undefined;
  if (!e) return { href, sponsored: false };
  return e.status === "live"
    ? { href: `/go/${e.id}`, rel: "sponsored nofollow noopener", sponsored: true, amazon: e.network === "Amazon Associates" }
    : { href: e.url, rel: "noopener", sponsored: false };
}
