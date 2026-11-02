import merged from "../../data/merged-routes.json";
import data from "../../data/supplements.json";

export type EvidenceLevel = "Strong" | "Moderate" | "Emerging" | "Weak";
export type Goal = string;
export type Category = string;
export interface Supplement {
  id: string;
  name: string;
  aliases: string[];
  category: Category;
  goals: Goal[];
  evidenceLevel: EvidenceLevel;
  summary: string;
  mechanism: string;
  dosage: string;
  timing: string;
  stacksWith: string[];
  avoid: string[];
  affiliateUrl: string;
  reviewSlug?: string;
  [k: string]: unknown;
}
export const supplements = data as unknown as Supplement[];
export const evidenceBadge: Record<EvidenceLevel, string> = {
  Strong: "bg-green/10 text-green-bright border-green/25",
  Moderate: "bg-amber/10 text-amber border-amber/25",
  Emerging: "bg-blue-500/10 text-blue-500 border-blue-500/25",
  Weak: "bg-red-500/10 text-red-400 border-red-500/25",
};
export const getSupplementById = (id: string) => supplements.find((s) => s.id === id) ?? null;
export const getSupplementsByGoal = (g: Goal) => supplements.filter((s) => s.goals.includes(g));
export const getSupplementsByCategory = (c: Category) => supplements.filter((s) => s.category === c);

/**
 * The 12 /database/<id> evidence cards were merged into the rewritten supplement guides (Nov 2026, content-ledger.csv)
 * and 301 there. Any internal href that names a merged URL resolves to its final target, so no page links into a redirect.
 */
export const mergedRoutes = merged as Record<string, string>;
/** Cards still built (noindex) because wave-1 MDX links to them; site-generated links already go to the guide. */
export const pendingMerges: Record<string, string> = {
  "/database/nmn": "/supplements/best-nmn-supplements-2024",
  "/database/creatine": "/supplements/best-creatine-supplements",
};
export const resolveMerged = (href: string) => { const h = href.replace(/\/$/, ""); return mergedRoutes[h] ?? pendingMerges[h] ?? href; };
export const supplementHref = (id: string) => resolveMerged(`/database/${id}`);
