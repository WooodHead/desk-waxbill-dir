import { useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug, estimateMonthly, formatMoney, items, logoPath, previewPath } from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_MEMBERS, VERIFIED_DATE } from "../lib/constants";
import type { GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const it = bySlug.get(slug); if (!it) return null;
  const estAnn = estimateMonthly(it, { members: DEFAULT_MEMBERS, locations: DEFAULT_LOCATIONS, cycle: "annual" });
  const estMo = estimateMonthly(it, { members: DEFAULT_MEMBERS, locations: DEFAULT_LOCATIONS, cycle: "monthly" });
  const related = COMPARE_PAIRS.filter((p) => p.a === slug || p.b === slug).slice(0, 6);
  return (
    <main className="dw-main">
      <p style={{ margin: "0 0 14px" }}><a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath("/", locale)}>← {m.backDirectory}</a></p>
      <div className="dw-detail-hero">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <img src={logoPath(it.slug)} alt="" width={40} height={40} style={{ borderRadius: 6, background: "var(--dw-mist)", objectFit: "contain" }} />
            <div><span className="dw-pill">{catLabel(it.cat, m)}</span> <span className="dw-pill dw-pill-steel">{modelLabel(it.model, m)}</span></div>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 3vw, 38px)", marginBottom: 10 }}>{it.name}</h1>
          <p style={{ color: "var(--dw-ink-muted)", fontSize: 15.5, margin: "0 0 18px" }}>{it.desc}</p>
          <div className="dw-kpi-row">
            <div className="dw-kpi-box"><span>{m.toolAnnualLabel}</span><strong>{estAnn === null ? m.modelQuote : formatMoney(estAnn)}</strong></div>
            <div className="dw-kpi-box"><span>{m.toolMonthlyLabel}</span><strong>{estMo === null ? m.modelQuote : formatMoney(estMo)}</strong></div>
            <div className="dw-kpi-box"><span>{m.colBilling}</span><strong style={{ fontSize: 15 }}>{unitLabel(it.rate, it.model, m)}</strong></div>
          </div>
          {it.rate && <div className="dw-panel" style={{ marginBottom: 16 }}><h2 style={{ fontSize: 18, marginBottom: 8 }}>{m.toolPlanLabel}: {it.rate.planName}</h2><p style={{ margin: "0 0 10px", color: "var(--dw-ink-muted)" }}>{it.rate.note}</p><span className="dw-pill dw-pill-steel">{fmt(m.toolVerifiedOn, { date: it.rate.verifiedDate })}</span></div>}
          {it.oss && <div className="dw-panel" style={{ marginBottom: 16 }}><h2 style={{ fontSize: 18, marginBottom: 10 }}>{it.oss.repo}</h2><div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: 14 }}><span><strong>{m.toolOssLicense}:</strong> {it.oss.license}</span><span className="dw-mono"><strong>{m.toolOssStars}:</strong> {it.oss.stars.toLocaleString("en-US")}</span><span className="dw-mono"><strong>{m.toolOssUpdated}:</strong> {it.oss.pushedAt}</span></div></div>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a className="dw-btn dw-btn-brass" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{m.pricingPage}</a>
            <a className="dw-btn dw-btn-outline" href={it.url} target="_blank" rel="noopener noreferrer">{m.visitSite}</a>
          </div>
          <div className="dw-disclaimer-bar">{m.calcDisclaimer}</div>
        </div>
        <div className="dw-detail-shot"><img src={previewPath(it.slug)} alt={`${it.name} website preview`} width={720} height={450} /></div>
      </div>
      {related.length > 0 && <section className="dw-band"><div className="dw-section-head"><h2>{m.toolRelated}</h2></div><div className="dw-grid-3">{related.map((p) => <a key={p.slug} className="dw-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div></section>}
    </main>
  );
}
export function CompareIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [a, setA] = useState(items[0]?.slug || "optix"); const [b, setB] = useState(items[1]?.slug || "proximity");
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.compareTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 22px" }}>{m.compareSub}</p>
      <div className="dw-panel" style={{ marginBottom: 28 }}>
        <div className="dw-form-grid">
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.comparePickA}</span><select className="dw-select" value={a} onChange={(e) => setA(e.target.value)}>{items.map((it) => <option key={it.slug} value={it.slug}>{it.name}</option>)}</select></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.comparePickB}</span><select className="dw-select" value={b} onChange={(e) => setB(e.target.value)}>{items.map((it) => <option key={it.slug} value={it.slug}>{it.name}</option>)}</select></label>
        </div>
        <a className="dw-btn dw-btn-brass" href={localizePath(`/compare/${a}-vs-${b}`, locale)}>{m.openCompare}</a>
      </div>
      <h2 style={{ fontSize: 22, marginBottom: 14 }}>{m.comparePopular}</h2>
      <div className="dw-grid-3">{COMPARE_PAIRS.map((p) => <a key={p.slug} className="dw-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div>
    </main>
  );
}
export function ComparePairView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const parts = slug.split("-vs-"); const ta = bySlug.get(parts[0]); const tb = bySlug.get(parts[1]); if (!ta || !tb) return null;
  const bands = [25, 50, 100, 200, 500];
  return (
    <main className="dw-main">
      <p style={{ margin: "0 0 12px" }}><a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath("/compare", locale)}>← {m.navCompare}</a></p>
      <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 10 }}>{ta.name} vs {tb.name}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 22px" }}>{fmt(m.toolVerifiedOn, { date: VERIFIED_DATE })}</p>
      <div className="dw-table-wrap" style={{ marginBottom: 24 }}>
        <table className="dw-table">
          <thead><tr><th>{m.calcMembers}</th><th>{ta.name} ({m.cycleAnnual})</th><th>{tb.name} ({m.cycleAnnual})</th></tr></thead>
          <tbody>{bands.map((mem) => { const va = estimateMonthly(ta, { members: mem, locations: 1, cycle: "annual" }); const vb = estimateMonthly(tb, { members: mem, locations: 1, cycle: "annual" }); return <tr key={mem}><td className="dw-mono">{mem}</td><td className="dw-mono">{va === null ? m.modelQuote : formatMoney(va)}</td><td className="dw-mono">{vb === null ? m.modelQuote : formatMoney(vb)}</td></tr>; })}</tbody>
        </table>
      </div>
      <div className="dw-grid-2">{[ta, tb].map((t) => <div key={t.slug} className="dw-panel"><h2 style={{ fontSize: 20, marginBottom: 8 }}>{t.name}</h2><p style={{ color: "var(--dw-ink-muted)", margin: "0 0 12px" }}>{t.rate?.note || t.desc}</p><div style={{ display: "flex", gap: 8 }}><a className="dw-btn dw-btn-brass dw-btn-sm" href={localizePath(`/tools/${t.slug}`, locale)}>{m.details}</a><a className="dw-btn dw-btn-outline dw-btn-sm" href={t.pricingUrl} target="_blank" rel="noopener noreferrer">{m.pricingPage}</a></div></div>)}</div>
    </main>
  );
}
export function BudgetIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.budgetTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 24px" }}>{m.budgetSub}</p>
      <div className="dw-grid-3">{BUDGET_SCENARIOS.map((s) => <a key={s.slug} className="dw-card" href={localizePath(`/budget/${s.slug}`, locale)}><span className="dw-pill dw-pill-brass" style={{ alignSelf: "flex-start" }}>{s.members}M · {s.locations}L · {s.cycle}</span><h3>{s.title}</h3><p>{s.persona}</p></a>)}</div>
    </main>
  );
}
export function BudgetScenarioView({ slug, locale, m }: { slug: string; locale: SiteLocale; m: Messages }) {
  const s = BUDGET_SCENARIOS.find((x) => x.slug === slug); if (!s) return null;
  const modeled = items.filter((it) => it.rate !== null || it.model === "oss");
  return (
    <main className="dw-main">
      <p style={{ margin: "0 0 12px" }}><a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath("/budget", locale)}>← {m.navBudget}</a></p>
      <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 8 }}>{s.title}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 18px" }}>{s.persona}</p>
      <div className="dw-kpi-row">
        <div className="dw-kpi-box"><span>{m.budgetMetricMembers}</span><strong>{s.members}</strong></div>
        <div className="dw-kpi-box"><span>{m.budgetMetricLoc}</span><strong>{s.locations}</strong></div>
        <div className="dw-kpi-box"><span>{m.budgetMetricCycle}</span><strong style={{ fontSize: 16 }}>{s.cycle}</strong></div>
      </div>
      <p style={{ margin: "0 0 18px" }}><a className="dw-btn dw-btn-brass" href={localizePath(`/?members=${s.members}&locations=${s.locations}&cycle=${s.cycle}`, locale)}>{m.budgetApply}</a></p>
      <div className="dw-table-wrap"><table className="dw-table"><thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colBilling}</th><th>{m.colEstimate}</th></tr></thead><tbody>{modeled.map((it) => { const est = estimateMonthly(it, { members: s.members, locations: s.locations, cycle: s.cycle }); return <tr key={it.slug}><td><a style={{ fontWeight: 600 }} href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a></td><td>{catLabel(it.cat, m)}</td><td>{unitLabel(it.rate, it.model, m)}</td><td className="dw-mono">{est === null ? m.modelQuote : formatMoney(est)}</td></tr>; })}</tbody></table></div>
    </main>
  );
}
export function GuidesIndexView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const gl: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.guidesTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 24px" }}>{m.guidesSub}</p>
      <div className="dw-grid-2">{GUIDES.map((g) => <a key={g.slug} className="dw-card" href={localizePath(`/guides/${g.slug}`, gl)}><h3>{g.title}</h3><p>{g.summary}</p><span style={{ fontSize: 13, fontWeight: 700, color: "var(--dw-brass)" }}>{m.guideRead} →</span></a>)}</div>
    </main>
  );
}
export function GuideArticleView({ doc, locale, m }: { doc: GuideDoc; locale: SiteLocale; m: Messages }) {
  const gl: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  return (
    <main className="dw-main">
      <article className="dw-prose">
        <p style={{ margin: "0 0 12px" }}><a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath("/guides", gl)}>← {m.navGuides}</a></p>
        <span className="dw-eyebrow">{fmt(m.guidePublished, { date: doc.publishedDate })}</span>
        <h1 style={{ fontSize: "clamp(28px, 3.2vw, 38px)", lineHeight: 1.16, marginBottom: 12 }}>{doc.title}</h1>
        {doc.subtitle && <p style={{ fontSize: 16.5, color: "var(--dw-ink-muted)" }}>{doc.subtitle}</p>}
        {doc.disclaimer && <div className="dw-disclaimer-bar">{doc.disclaimer}</div>}
        {doc.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, pi) => <p key={pi}>{p}</p>)}
            {sec.bullets && <ul>{sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul>}
            {sec.table && <div className="dw-table-wrap" style={{ margin: "16px 0 22px" }}><table className="dw-table"><thead><tr>{sec.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr></thead><tbody>{sec.table.rows.map((row, ri) => <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>)}</tbody></table></div>}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 && <section><h2>{m.guideFaq}</h2>{doc.faqs.map((fq, fi) => <div key={fi} style={{ marginBottom: 16 }}><h3 style={{ fontSize: 16.5, marginBottom: 4 }}>{fq.q}</h3><p style={{ color: "var(--dw-ink-muted)" }}>{fq.a}</p></div>)}</section>}
        {doc.sources && doc.sources.length > 0 && <section><h2>{m.guideSources}</h2><ul>{doc.sources.map((src, si) => <li key={si}><a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--dw-steel)", textDecoration: "underline" }}>{src.label}</a></li>)}</ul></section>}
      </article>
    </main>
  );
}
