/* global React, Icon, CCEngageData, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 12 · CLIENTS › ENGAGEMENT
// DAU/WAU/MAU as health-for-action (not vanity) + actionable segments.
// Owns the aggregate lens; segments route to a filtered client list.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const EG = CCEngageData.ENGAGEMENT;
const { PageHead } = CCPracUI;

function AreaTrend({ data, height = 90 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${100 - ((v - min) / range) * 86 - 7}`).join(" ");
  return (
    <svg className="cc-trend" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height }}>
      <polyline points={`0,100 ${pts} 100,100`} fill="var(--cc-accent-soft)" stroke="none" />
      <polyline points={pts} fill="none" stroke="var(--cc-accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Engagement({ onNavigate }) {
  const [demoState, setDemoState] = useState("loaded");
  const [range, setRange] = useState("30d");
  const loading = demoState === "loading";
  const error = demoState === "error";
  const sparse = demoState === "sparse";

  const band = [
    { label: "Daily active", value: EG.dau, sub: "distinct clients today" },
    { label: "Weekly active", value: EG.wau, sub: `${Math.round(EG.wau / EG.totalClients * 100)}% of base` },
    { label: "Monthly active", value: EG.mau, sub: `${Math.round(EG.mau / EG.totalClients * 100)}% of base` },
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Engagement" subtitle="How active the client base is — for decisions, not a scoreboard"
        crumbs={[{ label: "People" }, { label: "Clients", route: "clients/overview" }, { label: "Engagement" }]} onNavigate={onNavigate}
        actions={<>
          <div className="cc-period" title="Preview state">{[["loaded", "Loaded"], ["loading", "Loading"], ["sparse", "Sparse"], ["error", "Error"]].map(([k, l]) => <button key={k} className={demoState === k ? "on" : ""} onClick={() => setDemoState(k)}>{l}</button>)}</div>
          <div className="cc-period">{[["7d", "7 days"], ["30d", "30 days"], ["90d", "90 days"]].map(([k, l]) => <button key={k} className={range === k ? "on" : ""} onClick={() => setRange(k)}>{l}</button>)}</div>
        </>} />

      {error && (
        <div className="cc-error-panel"><Icon name="alert" size={18} color="var(--cc-amber)" />
          <div style={{ flex: 1 }}><div className="cc-error-title">Engagement data couldn't fully refresh</div><div className="cc-error-sub">Showing the last computed figures for this range.</div></div>
          <button className="cc-btn sm"><Icon name="return" size={14} /> Retry</button></div>
      )}

      {sparse ? (
        <div className="cc-wl-empty" style={{ marginTop: 8 }}>
          <div className="ico"><Icon name="trend" size={22} /></div>
          <h3>Not enough data yet</h3>
          <p>Engagement needs a few weeks of activity before the numbers mean anything. Check back once the base has settled.</p>
        </div>
      ) : (<>
        {/* activity band */}
        <div className="cc-statband" style={{ gridTemplateColumns: "repeat(3, 1fr) 1.4fr" }}>
          {band.map((t) => loading
            ? <div key={t.label} className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 80, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 24, width: 70 }} /></div>
            : <div key={t.label} className="cc-stat"><div className="cc-stat-label">{t.label}</div><div className="cc-stat-val">{t.value.toLocaleString()}</div><div className="cc-stat-sub">{t.sub}</div></div>
          )}
          <div className="cc-stat">
            <div className="cc-stat-label">Daily active · 14 days</div>
            {loading ? <div className="cc-skel" style={{ height: 50, marginTop: 12 }} /> : <AreaTrend data={EG.dauTrend} height={56} />}
          </div>
        </div>

        {/* segments — the actionable part */}
        <div className="cc-section-title" style={{ marginTop: 6 }}>Engagement segments</div>
        <div className="cc-segments">
          {EG.segments.map((seg) => (
            <div key={seg.id} className={"cc-segment" + (seg.actionable ? " prom" : "")}>
              <div className="cc-segment-top">
                <span className="cc-segment-dot" style={{ background: seg.tone }} />
                <span className="cc-segment-label">{seg.label}</span>
                {seg.change && <span className="cc-segment-change">{seg.change}</span>}
              </div>
              {loading ? <div className="cc-skel" style={{ height: 30, width: 90, margin: "10px 0" }} /> : (
                <div className="cc-segment-val">{seg.count.toLocaleString()} <span className="cc-segment-share">· {seg.share}%</span></div>
              )}
              <div className="cc-segment-bar"><span style={{ width: `${seg.share}%`, background: seg.tone }} /></div>
              <div className="cc-segment-desc">{seg.desc}</div>
              {seg.action && (
                <div className="cc-segment-actions">
                  <button className={"cc-btn sm" + (seg.actionable ? " primary" : "")} onClick={() => { window.__ccIntent = { seg: seg.id }; onNavigate("clients/overview"); }}>{seg.action}</button>
                  <button className="cc-btn ghost sm" onClick={() => { window.__ccIntent = { seg: seg.id }; onNavigate("clients/overview"); }}>View cohort <Icon name="arrowRight" size={13} /></button>
                </div>
              )}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 11.5, color: "var(--cc-text-4)", margin: "12px 2px 0", display: "flex", alignItems: "center", gap: 7 }}><Icon name="clients" size={13} color="var(--cc-text-4)" />These are people, not a funnel — at-risk and dormant are prompts to care, never to chase.</p>

        {/* trend (secondary) */}
        <div className="cc-card" style={{ marginTop: 16 }}>
          <div className="cc-card-head"><span className="cc-card-title">Active clients · {range === "7d" ? "7 days" : range === "30d" ? "30 days" : "90 days"}</span><span className="cc-listrow-s">distinct clients with a view or booking</span></div>
          {loading ? <div className="cc-skel" style={{ height: 90 }} /> : <AreaTrend data={EG.rangeTrend[range]} height={120} />}
        </div>
      </>)}
    </div>
  );
}

window.CCEngage = { Engagement };
