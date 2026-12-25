import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";
export function catLabel(cat: CategoryId, m: Messages): string {
  if (cat === "space-ops") return m.catSpaceOps;
  if (cat === "desk-rooms") return m.catDeskRooms;
  if (cat === "access-wifi") return m.catAccessWifi;
  if (cat === "billing-crm") return m.catBillingCrm;
  return m.catOss;
}
export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}
export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.filterOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "member_tier") return m.unitMemberTier;
  if (rate.unit === "location_plus_member") return m.unitLocPlusMember;
  if (rate.unit === "per_member") return m.unitPerMember;
  if (rate.unit === "per_location") return m.unitPerLocation;
  return m.unitFlatTier;
}
