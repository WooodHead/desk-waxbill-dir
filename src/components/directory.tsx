import { useEffect, useMemo, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  CATEGORIES, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath, pricedItems,
  type BillingCycle, type CategoryId, type CoworkTool, type PricingModel,
} from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_MEMBERS, PRO_PRICE_USD, VERIFIED_DATE } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem { slug: string; name: string; githubUrl: string; description: string; stars: number; license: string; }
const PAGE_SIZE = 20;

export function DirectoryView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [model, setModel] = useState<PricingModel | "all">("all");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [page, setPage] = useState(1);
  const [members, setMembers] = useState(DEFAULT_MEMBERS);
  const [locations, setLocations] = useState(DEFAULT_LOCATIONS);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [presetLabel, setPresetLabel] = useState("");
  const [presetMsg, setPresetMsg] = useState("");
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const mem = Number(sp.get("members")); const loc = Number(sp.get("locations"));
    const cy = sp.get("cycle"); const q = sp.get("q"); const ca = sp.get("cat") as CategoryId | null;
    if (Number.isFinite(mem) && mem >= 1 && mem <= 10000) setMembers(Math.round(mem));
    if (Number.isFinite(loc) && loc >= 1 && loc <= 100) setLocations(Math.round(loc));
    if (cy === "monthly" || cy === "annual") setCycle(cy);
    if (q) setQuery(q);
    if (ca && CATEGORIES.includes(ca)) setCat(ca);
  }, []);
  useEffect(() => {
    fetch("/api/discovery/items").then((r) => r.json()).then((d: unknown) => {
      const obj = d as { ok?: boolean; items?: DiscoveredItem[] };
      if (obj.ok && Array.isArray(obj.items)) setDiscovered(obj.items.slice(0, 6));
    }).catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ members, locations, cycle }), [members, locations, cycle]);
  const band = useMemo(() => middleRange(inputs), [inputs]);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);
  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (model !== "all" && it.model !== model) return false;
      if (q && !`${it.name} ${it.desc} ${it.cat} ${it.rate?.note || ""} ${it.oss?.repo || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, cat, model]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  const toggleCompare = (slug: string) => setCompareSlugs((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 3 ? [...prev.slice(1), slug] : [...prev, slug]);
  const savePreset = async () => {
    const label = presetLabel.trim() || `${members} mem · ${locations} site`; setPresetMsg("");
    try {
      const resp = await fetch("/api/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label, members, locations, cycle }) });
      if (resp.status === 401) { setPresetMsg(m.calcPresetAuth); return; }
      if (!resp.ok) { setPresetMsg(m.submitErr); return; }
      setPresetLabel(""); setPresetMsg(m.calcPresetSaved);
    } catch { setPresetMsg(m.calcPresetAuth); }
  };
  const priceTag = (it: CoworkTool) => {
    const est = estimateMonthly(it, inputs);
    if (it.model === "oss") return { text: "$0", oss: true };
    if (est === null) return { text: m.modelQuote, oss: false };
    return { text: `${formatMoney(est)}/mo`, oss: est === 0 };
  };

  return (
    <main className="dw-main">
      <div className="dw-layout">
        {/* LEFT Compact Vertical Filter & Estimator Sidebar */}
        <aside className="dw-sidebar" aria-label={m.sidebarTitle}>
          <h2>{m.sidebarTitle}</h2>
          <div className="dw-sb-group">
            <div className="dw-cat-list" role="group" aria-label={m.colCategory}>
              <button type="button" className="dw-cat-btn" aria-pressed={cat === "all"} onClick={() => { setCat("all"); setPage(1); }}><span>{m.catAll}</span><span className="dw-mono">{catCounts.all}</span></button>
              {CATEGORIES.map((cid) => (
                <button key={cid} type="button" className="dw-cat-btn" aria-pressed={cat === cid} onClick={() => { setCat(cid); setPage(1); }}>
                  <span>{catLabel(cid, m)}</span><span className="dw-mono">{catCounts[cid]}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="dw-sb-group">
            <label className="dw-sb-label" htmlFor="dw-model">{m.filterAll}</label>
            <select id="dw-model" className="dw-select" value={model} onChange={(e) => { setModel(e.target.value as PricingModel | "all"); setPage(1); }}>
              <option value="all">{m.filterAll}</option>
              <option value="commercial">{m.filterCommercial}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
          </div>
          <div className="dw-sb-group">
            <div className="dw-sb-label"><label htmlFor="dw-mem">{m.calcMembers}</label><span className="dw-mono">{members}</span></div>
            <input id="dw-mem" className="dw-range" type="range" min={10} max={1000} step={10} value={Math.min(1000, members)} onChange={(e) => setMembers(Number(e.target.value))} />
            <div className="dw-sb-label" style={{ marginTop: 10 }}><label htmlFor="dw-loc">{m.calcLocations}</label><span className="dw-mono">{locations}</span></div>
            <input id="dw-loc" className="dw-range" type="range" min={1} max={12} step={1} value={Math.min(12, locations)} onChange={(e) => setLocations(Number(e.target.value))} />
            <div className="dw-sb-label" style={{ marginTop: 10 }}><span>{m.calcCycle}</span></div>
            <div className="dw-cycle-switch">
              <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
              <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
            </div>
          </div>
          <div className="dw-sb-group">
            <div style={{ fontSize: 11.5, color: "var(--dw-ink-muted)", marginBottom: 4 }}>{fmt(m.calcRangeLabel, { count: band.sampleCount })}</div>
            <div className="dw-sb-readout">{formatMoney(band.low)}–{formatMoney(band.high)} {m.estPerMonth}</div>
            <div className="dw-sb-ctas">
              <a className="dw-btn dw-btn-outline dw-btn-sm" href={`/api/export/workbook?mode=sample&members=${members}&locations=${locations}&cycle=${cycle}`}>{m.calcSampleBtn}</a>
              <a className="dw-btn dw-btn-brass dw-btn-sm" href={localizePath("/export", locale)}>{fmt(m.calcProBtn, { price: `$${PRO_PRICE_USD}` })}</a>
            </div>
          </div>
          <div className="dw-sb-group">
            <input type="text" className="dw-input" style={{ marginBottom: 6 }} placeholder={m.calcPresetPlaceholder} aria-label={m.calcPresetPlaceholder} value={presetLabel} onChange={(e) => setPresetLabel(e.target.value)} />
            <button type="button" className="dw-btn dw-btn-outline dw-btn-sm" style={{ width: "100%" }} onClick={savePreset}>{m.calcSavePreset}</button>
            {presetMsg && <p className="dw-note-muted" style={{ color: "var(--dw-brass)" }}>{presetMsg}</p>}
            <p className="dw-note-muted">{m.calcDisclaimer}</p>
          </div>
        </aside>

        {/* RIGHT Main Column */}
        <div className="dw-content">
          <section className="dw-hero">
            <span className="dw-eyebrow">{fmt(m.heroEyebrow, { date: VERIFIED_DATE, count: items.length })}</span>
            <h1>{m.heroTitle}</h1>
            <p className="dw-hero-sub">{m.heroSub}</p>
            <div className="dw-kpis">
              <div className="dw-kpi-item"><strong>{items.length}</strong><span>{m.statTotal}</span></div>
              <div className="dw-kpi-item"><strong>{pricedItems.length}</strong><span>{m.statModeled}</span></div>
              <div className="dw-kpi-item"><strong>{ossCount}</strong><span>{m.statOss}</span></div>
              <div className="dw-kpi-item"><strong>{formatMoney(band.low)}–{formatMoney(band.high)}</strong><span>{m.statBand}</span></div>
            </div>
          </section>

          <div className="dw-topbar-controls">
            <div className="dw-search-box">
              <input type="search" className="dw-input" value={query} placeholder={m.searchPlaceholder} aria-label={m.searchPlaceholder} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
            </div>
            <span style={{ fontSize: 13, color: "var(--dw-ink-muted)" }}>{fmt(m.resultsCount, { count: filtered.length })}</span>
            {(query || cat !== "all" || model !== "all") && (
              <button type="button" className="dw-btn dw-btn-ghost dw-btn-sm" onClick={() => { setQuery(""); setCat("all"); setModel("all"); setPage(1); }}>{m.resetFilters}</button>
            )}
            <div className="dw-view-toggle" role="group" aria-label="View mode">
              <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>{m.viewCards}</button>
              <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>{m.viewTable}</button>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="dw-panel" style={{ textAlign: "center" }}><p style={{ margin: 0, color: "var(--dw-ink-muted)" }}>{m.emptyResults}</p></div>
          ) : view === "cards" ? (
            <div className="dw-spec-grid">
              {pageItems.map((it) => {
                const pt = priceTag(it); const selected = compareSlugs.includes(it.slug);
                return (
                  <article key={it.slug} className="dw-spec-card">
                    <a className="dw-spec-thumb" href={localizePath(`/tools/${it.slug}`, locale)}>
                      <img src={previewPath(it.slug)} alt={`${it.name} preview`} loading="lazy" width={480} height={270} />
                    </a>
                    <div className="dw-spec-body">
                      <div className="dw-spec-head">
                        <a className="dw-spec-brand" href={localizePath(`/tools/${it.slug}`, locale)}>
                          <img className="dw-item-logo" src={logoPath(it.slug)} alt="" loading="lazy" width={24} height={24} />
                          <span className="dw-item-name">{it.name}</span>
                        </a>
                        <span className={`dw-spec-price${pt.oss ? " is-oss" : ""}`}>{pt.text}</span>
                      </div>
                      <div className="dw-pill-row">
                        <span className="dw-pill">{catLabel(it.cat, m)}</span>
                        <span className={`dw-pill ${it.model === "oss" || it.rate?.freeTier ? "dw-pill-steel" : "dw-pill-brass"}`}>{unitLabel(it.rate, it.model, m)}</span>
                        {it.oss && <span className="dw-pill dw-pill-steel dw-mono">{it.oss.stars.toLocaleString("en-US")} ★</span>}
                      </div>
                      <p className="dw-spec-desc">{it.rate?.note || it.desc}</p>
                      <div className="dw-spec-foot">
                        <button type="button" className={`dw-btn dw-btn-sm ${selected ? "dw-btn-brass" : "dw-btn-outline"}`} onClick={() => toggleCompare(it.slug)}>{selected ? m.comparedBtn : m.compareBtn}</button>
                        <a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details} →</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="dw-table-wrap">
              <table className="dw-table">
                <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colBilling}</th><th>{m.colEstimate}</th><th>{m.colAction}</th></tr></thead>
                <tbody>{pageItems.map((it) => {
                  const pt = priceTag(it); const selected = compareSlugs.includes(it.slug);
                  return (<tr key={it.slug}><td><a style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }} href={localizePath(`/tools/${it.slug}`, locale)}><img className="dw-item-logo" src={logoPath(it.slug)} alt="" loading="lazy" width={22} height={22} /><span>{it.name}</span></a></td><td>{catLabel(it.cat, m)}</td><td>{unitLabel(it.rate, it.model, m)}</td><td className="dw-mono" style={{ fontWeight: 700, color: pt.oss ? "var(--dw-steel)" : "var(--dw-brass)" }}>{pt.text}</td><td><button type="button" className={`dw-btn dw-btn-sm ${selected ? "dw-btn-brass" : "dw-btn-outline"}`} onClick={() => toggleCompare(it.slug)}>{selected ? m.comparedBtn : m.compareBtn}</button></td></tr>);
                })}</tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="dw-pagination">
              <button type="button" className="dw-btn dw-btn-outline dw-btn-sm" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>←</button>
              <span className="dw-mono" style={{ fontSize: 13 }}>{safePage} / {totalPages}</span>
              <button type="button" className="dw-btn dw-btn-outline dw-btn-sm" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>→</button>
            </div>
          )}

          {discovered.length > 0 && (
            <section className="dw-band">
              <div className="dw-section-head"><div><h2>{m.discoveryTitle}</h2><p>{m.discoverySub}</p></div></div>
              <div className="dw-grid-3">{discovered.map((r) => (
                <a key={r.slug} className="dw-card" href={r.githubUrl} target="_blank" rel="noopener noreferrer">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="dw-pill dw-pill-steel">{r.license}</span><span className="dw-mono" style={{ fontSize: 12, color: "var(--dw-ink-muted)" }}>{r.stars.toLocaleString("en-US")} ★</span></div>
                  <h3>{r.name}</h3><p>{r.description}</p>
                </a>
              ))}</div>
            </section>
          )}

          <section className="dw-band">
            <div className="dw-section-head"><div><h2>{m.featuredCompareTitle}</h2><p>{m.featuredCompareSub}</p></div><a className="dw-btn dw-btn-outline dw-btn-sm" href={localizePath("/compare", locale)}>{m.viewAll}</a></div>
            <div className="dw-grid-2">{COMPARE_PAIRS.slice(0, 6).map((p) => <a key={p.slug} className="dw-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div>
          </section>

          <section className="dw-band">
            <div className="dw-section-head"><div><h2>{m.featuredBudgetTitle}</h2><p>{m.featuredBudgetSub}</p></div><a className="dw-btn dw-btn-outline dw-btn-sm" href={localizePath("/budget", locale)}>{m.viewAll}</a></div>
            <div className="dw-grid-2">{BUDGET_SCENARIOS.slice(0, 6).map((s) => <a key={s.slug} className="dw-card" href={localizePath(`/budget/${s.slug}`, locale)}><span className="dw-pill dw-pill-brass" style={{ alignSelf: "flex-start" }}>{s.members}M · {s.locations}L · {s.cycle}</span><h3>{s.title}</h3><p>{s.persona}</p></a>)}</div>
          </section>

          <section className="dw-band">
            <div className="dw-section-head"><div><h2>{m.featuredGuidesTitle}</h2><p>{m.featuredGuidesSub}</p></div><a className="dw-btn dw-btn-outline dw-btn-sm" href={localizePath("/guides", guideLoc)}>{m.viewAll}</a></div>
            <div className="dw-grid-2">{GUIDES.map((g) => <a key={g.slug} className="dw-card" href={localizePath(`/guides/${g.slug}`, guideLoc)}><h3>{g.title}</h3><p>{g.summary}</p></a>)}</div>
          </section>
        </div>
      </div>

      {compareSlugs.length > 0 && (
        <div className="dw-compare-tray" role="status">
          <span>{fmt(m.compareTray, { count: compareSlugs.length })}</span>
          {compareSlugs.length >= 2 && <a className="dw-btn dw-btn-brass dw-btn-sm" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>{m.openCompare}</a>}
          <button type="button" className="dw-btn dw-btn-outline dw-btn-sm" onClick={() => setCompareSlugs([])}>{m.clearCompare}</button>
        </div>
      )}
    </main>
  );
}
