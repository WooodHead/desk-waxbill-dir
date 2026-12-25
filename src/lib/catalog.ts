import rawCatalog from "../data/catalog.json";
export type CategoryId = "space-ops" | "desk-rooms" | "access-wifi" | "billing-crm" | "oss-workspace";
export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";
export interface MemberTier { maxMembers: number; annualMonthly: number; monthlyRate: number; }
export interface RateCard {
  unit: "member_tier" | "per_member" | "per_location" | "location_plus_member" | "flat_tier";
  planName: string; annualMonthly: number; monthlyRate: number;
  includedMembers?: number;
  extraMemberAnnual?: number; extraMemberMonthly?: number; tiers?: MemberTier[]; freeTier?: boolean;
  note: string; sourceUrl: string; verifiedDate: string;
}
export interface OssInfo { repo: string; license: string; stars: number; pushedAt: string; archived?: boolean; }
export interface CoworkTool {
  slug: string; name: string; cat: CategoryId; model: PricingModel;
  desc: string; url: string; pricingUrl: string; rate: RateCard | null; oss?: OssInfo | null;
}
export interface EstimateInputs { members: number; locations: number; cycle: BillingCycle; }
export const CATEGORIES: CategoryId[] = ["space-ops", "desk-rooms", "access-wifi", "billing-crm", "oss-workspace"];
const catalogData = rawCatalog as { verifiedDate: string; items: CoworkTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: CoworkTool[] = catalogData.items;
export const pricedItems: CoworkTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, CoworkTool>(items.map((it) => [it.slug, it]));
export function estimateMonthly(item: CoworkTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate; if (!r) return null;
  const mem = Math.max(1, Math.round(input.members || 1));
  const loc = Math.max(1, Math.round(input.locations || 1));
  if (r.unit === "member_tier" && r.tiers && r.tiers.length > 0) {
    const matched = r.tiers.find((t) => mem <= t.maxMembers) || r.tiers[r.tiers.length - 1];
    return Math.round((input.cycle === "annual" ? matched.annualMonthly : matched.monthlyRate) * 100) / 100;
  }
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  const extra = input.cycle === "annual" ? (r.extraMemberAnnual ?? r.extraMemberMonthly ?? 0) : (r.extraMemberMonthly ?? r.extraMemberAnnual ?? 0);
  if (r.unit === "location_plus_member") {
    const billableMem = Math.max(0, mem - (r.includedMembers ?? 0));
    return Math.round((base * loc + billableMem * extra) * 100) / 100;
  }
  if (r.unit === "per_member") return Math.round(base * mem * 100) / 100;
  if (r.unit === "per_location") return Math.round(base * loc * 100) / 100;
  return Math.round(base * 100) / 100;
}
export function formatMoney(n: number): string { return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`; }
export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items.map((it) => estimateMonthly(it, input)).filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  return { low: vals[Math.floor(vals.length * 0.2)], high: vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))], sampleCount: vals.length };
}
export function logoPath(slug: string): string { return `/media/items/logos/${slug}.png`; }
export function previewPath(slug: string): string { return `/media/items/previews/${slug}.jpg`; }
