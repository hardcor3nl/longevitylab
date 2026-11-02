import type { AnchorHTMLAttributes, ReactNode } from "react";
import { affiliateAnchor } from "../lib/affiliateLinks";
import { resolveMerged } from "../lib/supplements";
type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string | { pathname?: string }; prefetch?: boolean; scroll?: boolean; replace?: boolean; children?: ReactNode };
/**
 * Static stand-in for next/link: a plain anchor, slashless internal hrefs. Every `/go/<id>` href passes through
 * affiliateAnchor(), so legacy pages get the same sponsored/plain rule as MDX (rehype-affiliates.mjs); hrefs to merged
 * pages resolve to their 301 target.
 */
export default function Link({ href, prefetch: _p, scroll: _s, replace: _r, ...rest }: Props) {
  const h = typeof href === "string" ? href : href.pathname ?? "/";
  const aff = affiliateAnchor(resolveMerged(h));
  return <a {...rest} href={aff.href} rel={aff.rel ?? rest.rel} />;
}
