import { CATEGORIES, items, type CoworkTool, type EstimateInputs } from "./catalog";
import { buildXlsxBytes, type Cell, type Sheet } from "./xlsx";
const s = (v: string, st?: number): Cell => ({ v, s: st });
const n = (v: number, st?: number): Cell => ({ v, s: st });
const f = (fm: string, st?: number): Cell => ({ f: fm, s: st });

function buildMemberTierFormula(tiers: NonNullable<CoworkTool["rate"]>["tiers"]): string {
  if (!tiers || tiers.length === 0) return "0";
  const last = tiers[tiers.length - 1];
  let expr = `IF(Inputs!$B$5="annual",${last.annualMonthly},${last.monthlyRate})`;
  for (let i = tiers.length - 2; i >= 0; i--) {
    const t = tiers[i];
    expr = `IF(Inputs!$B$3<=${t.maxMembers},IF(Inputs!$B$5="annual",${t.annualMonthly},${t.monthlyRate}),${expr})`;
  }
  return expr;
}
function rowFormula(t: CoworkTool, row: number): string | null {
  if (t.model === "oss") return "0";
  const r = t.rate; if (!r) return null;
  if (r.unit === "member_tier" && r.tiers?.length) return buildMemberTierFormula(r.tiers);
  if (r.unit === "location_plus_member") {
    const memExpr = r.includedMembers && r.includedMembers > 0 ? `MAX(0,Inputs!$B$3-${r.includedMembers})` : `MAX(1,Inputs!$B$3)`;
    return `IF(Inputs!$B$5="annual",D${row}*MAX(1,Inputs!$B$4)+${memExpr}*F${row},E${row}*MAX(1,Inputs!$B$4)+${memExpr}*G${row})`;
  }
  if (r.unit === "per_member") return `IF(Inputs!$B$5="annual",D${row}*MAX(1,Inputs!$B$3),E${row}*MAX(1,Inputs!$B$3))`;
  if (r.unit === "per_location") return `IF(Inputs!$B$5="annual",D${row}*MAX(1,Inputs!$B$4),E${row}*MAX(1,Inputs!$B$4))`;
  return `IF(Inputs!$B$5="annual",D${row},E${row})`;
}
export function buildCoworkWorkbook(opts: { mode: "sample" | "pro"; inputs: EstimateInputs }): Uint8Array {
  const { mode, inputs } = opts;
  const priced = items.filter((it) => it.rate !== null);
  const oss = items.filter((it) => it.model === "oss");
  const modelRows = mode === "pro" ? [...priced, ...oss] : priced.slice(0, 12);
  const inputsSheet: Sheet = {
    name: "Inputs", widths: [30, 20, 74],
    rows: [
      [s("DeskWaxbill 2026 Coworking & Flex Office Software Cost Model", 1), s("", 1), s("", 1)],
      [s("Parameter", 2), s("Value", 2), s("Notes", 2)],
      [s("Active members / seats"), n(inputs.members), s("Drives member-tier, per-member, and location+member rates")],
      [s("Space locations"), n(inputs.locations), s("Multiplies per-location and location+member base fees")],
      [s("Billing cycle"), s(inputs.cycle), s("Enter annual or monthly")],
      [s("Modeled rows"), n(modelRows.length), s("Verified USD rate cards plus clean-SPDX OSS in Pro mode")],
      [s("Lowest monthly estimate"), f(`MIN('Model'!J3:J${modelRows.length + 2})`, 4), s("USD per month (includes $0 OSS if Pro)")],
      [s("Highest monthly estimate"), f(`MAX('Model'!J3:J${modelRows.length + 2})`, 4), s("USD per month")],
      [s("Notice"), s("Informational only"), s("Not commercial lease or real-estate legal advice, fire or occupancy building-code certification, network-security compliance certification, or PCI-DSS sign-off.")],
    ],
  };
  const mRows: Cell[][] = [
    [s("Platform Monthly Total Estimate (Member-Tier, Location+Member, Per-Member, Per-Location & Flat)", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1), s("", 1)],
    [s("Platform", 2), s("Category", 2), s("Unit", 2), s("Annual Base", 2), s("Monthly Base", 2), s("Extra Mem Ann", 2), s("Extra Mem Mo", 2), s("Free Tier", 2), s("Plan / Band", 2), s("Est. / mo", 2)],
  ];
  modelRows.forEach((it, idx) => {
    const row = idx + 3; const fm = rowFormula(it, row);
    const bandNote = it.rate?.tiers?.length ? it.rate.tiers.map((t) => `<=${t.maxMembers >= 99999 ? "max" : t.maxMembers}:$${inputs.cycle === "annual" ? t.annualMonthly : t.monthlyRate}`).join(" | ") : it.rate?.planName || "Open source ($0)";
    mRows.push([s(it.name), s(it.cat), s(it.rate ? it.rate.unit : "oss"), n(it.rate ? it.rate.annualMonthly : 0, 3), n(it.rate ? it.rate.monthlyRate : 0, 3), n(it.rate?.extraMemberAnnual ?? 0, 3), n(it.rate?.extraMemberMonthly ?? 0, 3), s(it.rate?.freeTier ? "YES" : "NO"), s(bandNote), fm ? f(fm, 3) : n(0, 3)]);
  });
  const cRows: Cell[][] = [[s("Complete Verified Directory Catalog", 1), s("", 1), s("", 1), s("", 1), s("", 1)], [s("Platform", 2), s("Category", 2), s("Model", 2), s("Official URL", 2), s("Notes", 2)]];
  for (const it of items) cRows.push([s(it.name), s(it.cat), s(it.model), s(it.url), s(it.rate ? it.rate.note : it.oss ? `${it.oss.repo} (${it.oss.license}, ${it.oss.stars} stars)` : "Custom sales quote")]);
  const oRows: Cell[][] = [[s("Clean-SPDX Open-Source Coworking, Booking & Wi-Fi Repositories", 1), s("", 1), s("", 1), s("", 1), s("", 1)], [s("Repository", 2), s("SPDX", 2), s("Stars", 2), s("Last Push", 2), s("Archived", 2)]];
  for (const it of oss) { if (!it.oss) continue; oRows.push([s(it.oss.repo), s(it.oss.license), n(it.oss.stars), s(it.oss.pushedAt), s(it.oss.archived ? "YES" : "NO")]); }
  oRows.push([s("Total Stars", 2), s("", 2), f(`SUM(C3:C${oRows.length})`, 2), s("", 2), s("", 2)]);
  const sRows: Cell[][] = [[s("Category Breakdown Summary", 1), s("", 1), s("", 1), s("", 1)], [s("Category", 2), s("Total Listed", 2), s("Modeled USD", 2), s("OSS ($0)", 2)]];
  for (const cat of CATEGORIES) sRows.push([s(cat), f(`COUNTIF('Catalog'!B3:B${items.length + 2},"${cat}")`), f(`COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"commercial")+COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"freemium")`), f(`COUNTIFS('Catalog'!B3:B${items.length + 2},"${cat}",'Catalog'!C3:C${items.length + 2},"oss")`)]);
  sRows.push([s("Total", 2), f(`SUM(B3:B${2 + CATEGORIES.length})`, 2), f(`SUM(C3:C${2 + CATEGORIES.length})`, 2), f(`SUM(D3:D${2 + CATEGORIES.length})`, 2)]);
  return buildXlsxBytes([inputsSheet, { name: "Model", widths: [24, 15, 21, 13, 13, 14, 14, 10, 34, 14], rows: mRows }, { name: "Catalog", widths: [24, 15, 14, 38, 72], rows: cRows }, { name: "OSS", widths: [38, 14, 12, 14, 10], rows: oRows }, { name: "Summary", widths: [20, 15, 15, 12], rows: sRows }]);
}
