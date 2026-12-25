import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, items, pricedItems } from "../lib/catalog";
import { DEFAULT_LOCATIONS, DEFAULT_MEMBERS, FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_ORIGIN, PRODUCT_ID, WINDSEED_ORIGIN } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel } from "../lib/labels";
interface AccountOverview { loggedIn: boolean; email?: string | null; active?: boolean; }
interface PresetItem { id: string; label: string; members: number; locations: number; cycle: string; createdAt: string; }
async function startCheckout(planSlug: "pro" | "featured", setErr: (msg: string) => void) {
  setErr("");
  try {
    const resp = await fetch(`${WINDSEED_ORIGIN}/api/account/guest-checkout`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: PRODUCT_ID, planSlug }) });
    const data = (await resp.json().catch(() => ({}))) as { checkoutUrl?: string; url?: string };
    const dest = data.checkoutUrl || data.url;
    if (resp.ok && dest) window.location.href = dest; else setErr("Unable to open checkout. Please try again from your account page.");
  } catch { setErr("Network error starting checkout."); }
}
export function PricingView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [err, setErr] = useState("");
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 38px)", marginBottom: 8 }}>{m.pricingTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 28px" }}>{m.pricingSub}</p>
      {err && <div className="dw-disclaimer-bar">{err}</div>}
      <div className="dw-grid-3">
        <div className="dw-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}><span className="dw-pill dw-pill-steel" style={{ alignSelf: "flex-start" }}>$0</span><h2 style={{ fontSize: 21 }}>{m.pricingFreeTitle}</h2><p style={{ margin: 0, color: "var(--dw-ink-muted)", flex: 1 }}>{fmt(m.pricingFreeDesc, { total: items.length })}</p><a className="dw-btn dw-btn-outline" href={`/api/export/workbook?mode=sample&members=${DEFAULT_MEMBERS}&locations=${DEFAULT_LOCATIONS}&cycle=annual`}>{m.pricingFreeCta}</a></div>
        <div className="dw-panel" style={{ display: "flex", flexDirection: "column", gap: 12, borderColor: "var(--dw-brass)" }}><span className="dw-pill dw-pill-brass" style={{ alignSelf: "flex-start" }}>${PRO_PRICE_USD} · {m.pricingOneTime}</span><h2 style={{ fontSize: 21 }}>{m.pricingProTitle}</h2><p style={{ margin: 0, color: "var(--dw-ink-muted)", flex: 1 }}>{fmt(m.pricingProDesc, { count: pricedItems.length })}</p><button type="button" className="dw-btn dw-btn-brass" onClick={() => startCheckout("pro", setErr)}>{fmt(m.pricingProCta, { price: `$${PRO_PRICE_USD}` })}</button></div>
        <div className="dw-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}><span className="dw-pill" style={{ alignSelf: "flex-start" }}>${FEATURED_PRICE_USD} · {m.pricingOneTime}</span><h2 style={{ fontSize: 21 }}>{m.pricingFeatTitle}</h2><p style={{ margin: 0, color: "var(--dw-ink-muted)", flex: 1 }}>{m.pricingFeatDesc}</p><button type="button" className="dw-btn dw-btn-outline" onClick={() => startCheckout("featured", setErr)}>{fmt(m.pricingFeatCta, { price: `$${FEATURED_PRICE_USD}` })}</button></div>
      </div>
      <p className="dw-note-muted" style={{ marginTop: 20 }}><a href={localizePath("/submit", locale)} style={{ color: "var(--dw-steel)", textDecoration: "underline" }}>{m.submitTitle}</a></p>
    </main>
  );
}
export function ExportView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [mem, setMem] = useState(DEFAULT_MEMBERS); const [loc, setLoc] = useState(DEFAULT_LOCATIONS);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual"); const [active, setActive] = useState(false); const [err, setErr] = useState("");
  useEffect(() => { fetch("/api/account/me").then((r) => r.json()).then((d: unknown) => setActive(Boolean((d as AccountOverview).active))).catch(() => {}); }, []);
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.exportTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 24px" }}>{m.exportSub}</p>
      {err && <div className="dw-disclaimer-bar">{err}</div>}
      <div className="dw-panel" style={{ marginBottom: 24 }}>
        <div className="dw-form-grid">
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.calcMembers}</span><input type="number" className="dw-input dw-mono" min={1} max={10000} value={mem} onChange={(e) => setMem(Math.max(1, Math.min(10000, Number(e.target.value) || 1)))} /></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.calcLocations}</span><input type="number" className="dw-input dw-mono" min={1} max={100} value={loc} onChange={(e) => setLoc(Math.max(1, Math.min(100, Number(e.target.value) || 1)))} /></label>
        </div>
        <div className="dw-cycle-switch" style={{ maxWidth: 260 }}><button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button><button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button></div>
      </div>
      <div className="dw-grid-2">
        <div className="dw-panel"><h2 style={{ fontSize: 20, marginBottom: 8 }}>{m.exportSampleHeading}</h2><p style={{ color: "var(--dw-ink-muted)", margin: "0 0 14px" }}>{m.exportSampleBody}</p><a className="dw-btn dw-btn-outline" href={`/api/export/workbook?mode=sample&members=${mem}&locations=${loc}&cycle=${cycle}`}>{m.calcSampleBtn}</a></div>
        <div className="dw-panel" style={{ borderColor: "var(--dw-brass)" }}><h2 style={{ fontSize: 20, marginBottom: 8 }}>{fmt(m.exportProHeading, { count: pricedItems.length })}</h2><p style={{ color: "var(--dw-ink-muted)", margin: "0 0 14px" }}>{m.exportProBody}</p>{active ? <a className="dw-btn dw-btn-brass" href={`/api/export/workbook?mode=pro&members=${mem}&locations=${loc}&cycle=${cycle}`}>{m.exportDownloadPro}</a> : <button type="button" className="dw-btn dw-btn-brass" onClick={() => startCheckout("pro", setErr)}>{fmt(m.exportUnlockPro, { price: `$${PRO_PRICE_USD}` })}</button>}</div>
      </div>
      <p className="dw-note-muted" style={{ marginTop: 18 }}><a href={localizePath("/pricing", locale)} style={{ color: "var(--dw-steel)", textDecoration: "underline" }}>{m.navPricing}</a></p>
    </main>
  );
}
export function SubmitView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [form, setForm] = useState({ toolName: "", website: "https://", category: "space-ops", pricingModel: "commercial", startingPrice: "", contactEmail: "", summary: "", tier: "free" });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault(); setMsg(null);
    try {
      const resp = await fetch("/api/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = (await resp.json()) as { ok?: boolean; id?: string };
      if (resp.ok && data.ok) setMsg({ ok: true, text: fmt(m.submitOk, { id: data.id || "ok" }) }); else setMsg({ ok: false, text: m.submitErr });
    } catch { setMsg({ ok: false, text: m.submitErr }); }
  };
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.submitTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 24px" }}>{m.submitSub}</p>
      <form className="dw-panel" onSubmit={onSubmit} style={{ maxWidth: 720 }}>
        <div className="dw-form-grid">
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitName}</span><input required className="dw-input" value={form.toolName} onChange={(e) => setForm({ ...form, toolName: e.target.value })} /></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitUrl}</span><input required type="url" className="dw-input" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitCategory}</span><select className="dw-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c} value={c}>{catLabel(c, m)}</option>)}</select></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitModel}</span><select className="dw-select" value={form.pricingModel} onChange={(e) => setForm({ ...form, pricingModel: e.target.value })}><option value="commercial">{m.modelCommercial}</option><option value="freemium">{m.modelFreemium}</option><option value="oss">{m.modelOss}</option><option value="quote">{m.modelQuote}</option></select></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitPrice}</span><input className="dw-input" value={form.startingPrice} onChange={(e) => setForm({ ...form, startingPrice: e.target.value })} /></label>
          <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitEmail}</span><input required type="email" className="dw-input" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></label>
        </div>
        <label className="dw-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitSummary}</span><textarea required minLength={10} rows={3} className="dw-input" style={{ height: "auto", padding: 10 }} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></label>
        <label className="dw-field" style={{ maxWidth: 320 }}><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitTier}</span><select className="dw-select" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}><option value="free">{m.submitTierFree}</option><option value="featured">{fmt(m.submitTierFeatured, { price: `$${FEATURED_PRICE_USD}` })}</option></select></label>
        <button type="submit" className="dw-btn dw-btn-brass">{m.submitBtn}</button>
        {msg && <p style={{ marginTop: 12, color: msg.ok ? "var(--dw-steel)" : "var(--dw-brass)", fontWeight: 600 }}>{msg.text}</p>}
      </form>
      <p style={{ marginTop: 16 }}><a className="dw-btn dw-btn-ghost dw-btn-sm" href={localizePath("/", locale)}>← {m.backDirectory}</a></p>
    </main>
  );
}
export function AccountView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [ov, setOv] = useState<AccountOverview | null>(null); const [presets, setPresets] = useState<PresetItem[]>([]);
  useEffect(() => {
    fetch("/api/account/me").then((r) => r.json()).then((d: unknown) => setOv(d as AccountOverview)).catch(() => setOv({ loggedIn: false }));
    fetch("/api/presets").then((r) => r.json()).then((d: unknown) => { const obj = d as { presets?: PresetItem[] }; if (Array.isArray(obj.presets)) setPresets(obj.presets); }).catch(() => {});
  }, []);
  const signOut = async () => { await fetch("/api/account/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); window.location.reload(); };
  const signInUrl = `${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/account", locale)}`)}`;
  return (
    <main className="dw-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.accountTitle}</h1>
      <p style={{ color: "var(--dw-ink-muted)", margin: "0 0 24px" }}>{m.accountSub}</p>
      <div className="dw-panel" style={{ maxWidth: 680, marginBottom: 24 }}>
        {!ov || !ov.loggedIn ? (<><p style={{ margin: "0 0 14px" }}>{m.accountSignedOut}</p><a className="dw-btn dw-btn-brass" href={signInUrl}>{m.accountSignIn}</a></>) : (
          <><p style={{ margin: "0 0 8px" }}><strong>{ov.email}</strong></p><p style={{ margin: "0 0 14px", color: ov.active ? "var(--dw-steel)" : "var(--dw-ink-muted)" }}>{ov.active ? m.accountActive : m.accountInactive}</p><div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><a className="dw-btn dw-btn-brass" href={localizePath("/export", locale)}>{m.navExport}</a><button type="button" className="dw-btn dw-btn-outline" onClick={signOut}>{m.accountSignOut}</button></div></>
        )}
      </div>
      <h2 style={{ fontSize: 20, marginBottom: 12 }}>{m.accountPresets}</h2>
      {presets.length === 0 ? <p style={{ color: "var(--dw-ink-muted)" }}>{m.accountNoPresets}</p> : <div className="dw-grid-3">{presets.map((p) => <a key={p.id} className="dw-card" href={localizePath(`/?members=${p.members}&locations=${p.locations}&cycle=${p.cycle}`, locale)}><h3>{p.label}</h3><p className="dw-mono">{p.members}M · {p.locations}L · {p.cycle}</p></a>)}</div>}
    </main>
  );
}
export function InfoPageView({ kind, locale, m }: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const map = {
    privacy: { title: m.footerPrivacy, body: "DeskWaxbill stores minimal operational logs, optional saved budget presets for signed-in users, and vendor submission records. Authentication and payment processing are handled securely by windseed.app and Dodo Payments. We do not sell user email addresses." },
    terms: { title: m.footerTerms, body: "DeskWaxbill publishes informational software pricing data compiled from public vendor pricing pages and GitHub repositories. Information does not constitute commercial lease or real-estate legal advice, fire or occupancy building-code certification, network-security compliance certification, or PCI-DSS sign-off." },
    refund: { title: m.footerRefund, body: "One-time workbook purchases and featured placement orders are eligible for a refund request within 14 days if downloaded files are defective or a vendor listing cannot be reviewed. Contact support through windseed.app with your order receipt email." },
    "media-credits": { title: m.footerMediaCredits, body: "Product logos and homepage thumbnails are fetched directly from official vendor domains and active GitHub repositories strictly for informational directory identification. All trademarks remain the property of their respective owners." },
  };
  const doc = map[kind];
  return <main className="dw-main"><div className="dw-panel dw-prose"><h1 style={{ fontSize: 30, marginBottom: 14 }}>{doc.title}</h1><p>{doc.body}</p><p style={{ marginTop: 20 }}><a className="dw-btn dw-btn-outline dw-btn-sm" href={localizePath("/", locale)}>{m.infoBack}</a></p></div></main>;
}
