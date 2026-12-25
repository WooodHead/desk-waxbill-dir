import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { unzipSync, strFromU8 } from "fflate";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { bySlug, estimateMonthly, items, pricedItems } from "../src/lib/catalog";
import { buildCoworkWorkbook } from "../src/lib/workbook";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";

test("catalog has unique slugs and >= 140 verified coworking tools", () => {
  assert.ok(items.length >= 140, `Expected >= 140 items, got ${items.length}`);
  assert.equal(new Set(items.map((it) => it.slug)).size, items.length);
  assert.ok(pricedItems.length >= 35, `Expected >= 35 modeled tools, got ${pricedItems.length}`);
});
test("every catalog item has matching local logo and preview image", () => {
  const root = path.resolve(import.meta.dirname, "..");
  for (const it of items) {
    assert.ok(fs.existsSync(path.join(root, "public/media/items/logos", `${it.slug}.png`)), `Missing logo: ${it.slug}`);
    assert.ok(fs.existsSync(path.join(root, "public/media/items/previews", `${it.slug}.jpg`)), `Missing preview: ${it.slug}`);
  }
});
test("member_tier pricing matches published Proximity bands", () => {
  const px = bySlug.get("proximity"); assert.ok(px);
  assert.equal(estimateMonthly(px, { members: 40, locations: 1, cycle: "monthly" }), 209);
  assert.equal(estimateMonthly(px, { members: 100, locations: 1, cycle: "monthly" }), 329);
  assert.equal(estimateMonthly(px, { members: 300, locations: 1, cycle: "monthly" }), 559);
  const ox = bySlug.get("optix"); assert.ok(ox);
  assert.equal(estimateMonthly(ox, { members: 50, locations: 1, cycle: "annual" }), 197);
  assert.equal(estimateMonthly(ox, { members: 100, locations: 1, cycle: "annual" }), 283);
});
test("per_location pricing scales cleanly across multiple spaces", () => {
  const sk = bySlug.get("skedda"); assert.ok(sk);
  assert.equal(estimateMonthly(sk, { members: 100, locations: 1, cycle: "annual" }), 99);
  assert.equal(estimateMonthly(sk, { members: 100, locations: 3, cycle: "annual" }), 297);
});
test("open source items estimate at $0 and carry clean SPDX licenses", () => {
  const oss = items.filter((it) => it.model === "oss"); assert.ok(oss.length >= 8);
  for (const it of oss) {
    assert.equal(estimateMonthly(it, { members: 200, locations: 3, cycle: "monthly" }), 0);
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION" && !it.oss.archived);
  }
});
test("compare pairs, budget scenarios, and guides resolve cleanly", () => {
  assert.ok(COMPARE_PAIRS.length >= 24);
  for (const p of COMPARE_PAIRS) { assert.ok(bySlug.has(p.a), `Missing ${p.a}`); assert.ok(bySlug.has(p.b), `Missing ${p.b}`); }
  assert.ok(BUDGET_SCENARIOS.length >= 20); assert.equal(GUIDES.length, 4);
});
test("workbook generates valid xlsx zip with nested member/location formulas", () => {
  const bytes = buildCoworkWorkbook({ mode: "pro", inputs: { members: 150, locations: 2, cycle: "annual" } });
  const zip = unzipSync(bytes); assert.ok(zip["xl/workbook.xml"]);
  const xml = strFromU8(zip["xl/worksheets/sheet2.xml"]);
  assert.ok(xml.includes("Inputs!$B$3") && xml.includes("Inputs!$B$4") && xml.includes("Inputs!$B$5"));
});
test("sample workbook caps rows at 12", () => {
  const bytes = buildCoworkWorkbook({ mode: "sample", inputs: { members: 100, locations: 1, cycle: "annual" } });
  assert.ok(strFromU8(unzipSync(bytes)["xl/worksheets/sheet1.xml"]).includes("<v>12</v>"));
});
test("en and zh locale dictionaries have identical keys and placeholder parity", () => {
  const enKeys = Object.keys(en).sort(); assert.deepEqual(Object.keys(zh).sort(), enKeys);
  const ph = (s: string) => (s.match(/\{\w+\}/g) || []).sort();
  for (const k of enKeys) assert.deepEqual(ph((zh as Record<string, string>)[k]), ph((en as Record<string, string>)[k]), k);
});
