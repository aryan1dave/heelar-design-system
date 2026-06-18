/* global React, Icon, CCClientData, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 10 · CLIENTS › OVERVIEW
// Owns: stat band + region breakdown + client list/search/filter/route.
// NOT the client 360 (screen 14) — rows just route there.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const CD = CCClientData;
const { PageHead, Avatar, StatusPill, DataTable, FilterBar, FilterPills, BulkBar } = CCPracUI;
const CFL = CCPracFlows;
const CFL2 = CCPracFlows2;

// derive an engagement segment from recency (mirrors the Engagement screen)
const segOf = (c) => {
  const ls = c.lastSeen;
  if (/mo ago|[2-9]w ago|months/.test(ls)) return "dormant";
  if (/[3-9]d ago|1w ago/.test(ls)) return "atrisk";
  return "active";
};

const pct = (n) => Math.round(n * 100) + "%";
const TierPill = ({ tier }) => tier === "hplus"
  ? <span className="cc-tier hplus"><Icon name="star2" size={10} fill="currentColor" color="currentColor" /> Heelar+</span>
  : <span className="cc-tier free">Free</span>;

// stat band tile
function StatTile({ label, value, sub, onClick, loading }) {
  if (loading) return <div className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 70, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 24, width: 90 }} /></div>;
  return (
    <div className={"cc-stat" + (onClick ? " click" : "")} onClick={onClick}>
      <div className="cc-stat-label">{label}</div>
      <div className="cc-stat-val">{value}</div>
      {sub && <div className="cc-stat-sub">{sub}</div>}
    </div>
  );
}

function RegionTable({ onNavigate }) {
  const CD = window.CCClientData || {};
  const [sort, setSort] = useState({ key: "total", dir: "desc" });
  const rows = useMemo(() => [...(CD.CLIENT_REGIONS || [])].sort((a, b) => {
    const m = sort.dir === "asc" ? 1 : -1;
    return typeof a[sort.key] === "string" ? a[sort.key].localeCompare(b[sort.key]) * m : (a[sort.key] - b[sort.key]) * m;
  }), [sort]);
  const th = (key, label, align) => (
    <button className={"cc-sortth" + (sort.key === key ? " on" : "")} style={{ justifyContent: align === "right" ? "flex-end" : "flex-start" }}
      onClick={() => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }))}>
      {label}{sort.key === key && <Icon name="chevronDown" size={13} style={{ transform: sort.dir === "asc" ? "rotate(180deg)" : "none" }} />}
    </button>
  );
  return (
    <div className="cc-card" style={{ padding: 0 }}>
      <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clients" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">By region</span></div>
      <div className="cc-dt" style={{ border: "none", borderRadius: 0 }}>
        <div className="cc-dt-head">
          <span className="cc-dt-cell" style={{ flex: 2 }}>{th("region", "Region")}</span>
          <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end" }}>{th("total", "Total", "right")}</span>
          <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end" }}>{th("active", "Active", "right")}</span>
          <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end" }}>{th("hplus", "Heelar+", "right")}</span>
        </div>
        {rows.map((r) => (
          <div key={r.region} className="cc-dt-row click" onClick={() => onNavigate("clients/overview")}>
            <span className="cc-dt-cell" style={{ flex: 2, fontWeight: 600, color: "var(--cc-text)" }}>{r.region}</span>
            <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums" }}>{r.total.toLocaleString()}</span>
            <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-text-2)" }}>{r.active.toLocaleString()}</span>
            <span className="cc-dt-cell" style={{ flex: 1, justifyContent: "flex-end", fontVariantNumeric: "tabular-nums", color: "var(--cc-accent)", fontWeight: 600 }}>{r.hplus}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientsOverview({ onNavigate }) {
  const CD = window.CCClientData || {};
  const [demoState, setDemoState] = useState("loaded");
  const [search, setSearch] = useState("");
  const [seg, setSeg] = useState(() => { const s = (window.__ccIntent && window.__ccIntent.seg) || ""; window.__ccIntent = null; return s; });
  const [sel, setSel] = useState([]);
  const [bulkMsg, setBulkMsg] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [region, setRegion] = useState("");
  const [tier, setTier] = useState("");
  const [sort, setSort] = useState("joined");
  const [page, setPage] = useState(1);
  const pageSize = 12;
  const loading = demoState === "loading";
  const error = demoState === "error";

  const scopeLabel = (() => {
    const parts = [];
    if (region) parts.push(region);
    if (tier) parts.push(tier === "hplus" ? "Heelar+" : "free");
    if (seg) parts.push(seg === "atrisk" ? "at-risk" : seg);
    if (search) parts.push(`“${search}”`);
    return parts.length ? parts.join(" ") + " clients" : null;
  })();

  const filtered = useMemo(() => {
    let rows = (CD.CLIENTS || []).filter((c) => {
      if (seg && segOf(c) !== seg) return false;
      if (region && CD.CLIENT_REGION_OF[c.country] !== region) return false;
      if (tier && c.tier !== tier) return false;
      if (search) { const q = search.toLowerCase(); return (c.firstName + " " + c.lastName).toLowerCase().includes(q) || c.email.toLowerCase().includes(q); }
      return true;
    });
    if (demoState === "empty") rows = [];
    rows = [...rows].sort((a, b) => sort === "name" ? (a.firstName + a.lastName).localeCompare(b.firstName + b.lastName)
      : sort === "lastseen" ? 0 : new Date(b.joined) - new Date(a.joined));
    return rows;
  }, [search, region, tier, sort, seg, demoState]);

  const total = filtered.length;
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(total / pageSize));

  const s = CD.CLIENT_STATS;
  const statTiles = [
    { label: "Total clients", value: s.totalClients.toLocaleString() },
    { label: "Active clients", value: s.activeClients.toLocaleString(), sub: pct(s.activeClients / s.totalClients) + " of base" },
    { label: "Heelar+ subscribers", value: s.hplusSubscribers.toLocaleString(), sub: "+24 this month" },
    { label: "New this month", value: s.newThisMonth.toLocaleString(), sub: "+12% vs last" },
    { label: "Retention rate", value: pct(s.retentionRate), sub: "rolling 90 days" },
  ];

  const columns = [
    { key: "name", label: "Client", flex: 2.4, render: (c) => (
      <div className="cc-cellname"><Avatar name={c.firstName} colour={c.colour} size={34} />
        <div style={{ minWidth: 0 }}><div className="cc-cellname-name">{c.firstName} {c.lastName}</div><div className="cc-cellname-sub">{c.email}</div></div>
      </div>
    )},
    { key: "country", label: "Country", flex: 1.3, render: (c) => <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{c.country}</span> },
    { key: "tier", label: "Tier", w: 110, render: (c) => <TierPill tier={c.tier} /> },
    { key: "status", label: "Status", w: 110, render: (c) => <StatusPill status={c.status} size="sm" /> },
    { key: "joined", label: "Joined", w: 110, render: (c) => <span style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}>{c.joined}</span> },
    { key: "lastSeen", label: "Last seen", w: 100, render: (c) => <span style={{ fontSize: 12.5, color: c.lastSeen.includes("ago") && (c.lastSeen.includes("mo") || c.lastSeen.includes("w")) ? "var(--cc-text-4)" : "var(--cc-text-2)" }}>{c.lastSeen}</span> },
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Clients" subtitle={`${s.totalClients.toLocaleString()} clients across ${CD.CLIENT_REGIONS.length} regions`}
        crumbs={[{ label: "People" }, { label: "Clients" }]} onNavigate={onNavigate}
        actions={<div className="cc-period" title="Preview state">{[["loaded", "Loaded"], ["loading", "Loading"], ["empty", "Empty"], ["error", "Error"]].map(([k, l]) => <button key={k} className={demoState === k ? "on" : ""} onClick={() => setDemoState(k)}>{l}</button>)}</div>} />

      {error && (
        <div className="cc-error-panel">
          <Icon name="alert" size={18} color="var(--cc-amber)" />
          <div style={{ flex: 1 }}><div className="cc-error-title">Some client data couldn't refresh</div><div className="cc-error-sub">Stats and list loaded from cache. The live count may be a few minutes behind.</div></div>
          <button className="cc-btn sm"><Icon name="return" size={14} /> Retry</button>
        </div>
      )}

      {/* 1 · stat band */}
      <div className="cc-statband">
        {statTiles.map((t, i) => <StatTile key={t.label} {...t} loading={loading} onClick={() => {}} />)}
      </div>

      {/* 2 · region breakdown + 3 · client list */}
      <div className="cc-clients-grid">
        <RegionTable onNavigate={onNavigate} />

        <div>
          <div style={{ marginBottom: 12 }}>
            <FilterPills value={seg} onChange={(v) => { setSeg(v); setPage(1); setSel([]); }} options={[
              { value: "", label: "All" },
              { value: "active", label: "Active", dot: "var(--cc-ok)" },
              { value: "atrisk", label: "At-risk", dot: "var(--cc-amber)" },
              { value: "dormant", label: "Dormant", dot: "var(--cc-text-4)" },
            ]} />
          </div>
          <FilterBar search={search} onSearch={(v) => { setSearch(v); setPage(1); }} placeholder="Search name or email…"
            selects={[
              { key: "region", label: "All regions", value: region, onChange: (v) => { setRegion(v); setPage(1); }, options: CD.CLIENT_REGIONS.map((r) => ({ value: r.region, label: r.region })) },
              { key: "tier", label: "All tiers", value: tier, onChange: (v) => { setTier(v); setPage(1); }, options: [{ value: "hplus", label: "Heelar+" }, { value: "free", label: "Free" }] },
            ]}
            right={<div style={{ display: "flex", gap: 8, alignItems: "center" }}><button className="cc-btn sm" onClick={() => setExportOpen(true)}><Icon name="doc" size={14} /> Export</button><div className="cc-period"><span style={{ fontSize: 11, color: "var(--cc-text-4)", alignSelf: "center", padding: "0 6px" }}>Sort</span>{[["joined", "Joined"], ["lastseen", "Last seen"], ["name", "Name"]].map(([k, l]) => <button key={k} className={sort === k ? "on" : ""} onClick={() => setSort(k)}>{l}</button>)}</div></div>} />

          <BulkBar count={sel.length} onClear={() => setSel([])} actions={[
            { label: "Message", onClick: () => setBulkMsg(true) },
            { label: "Export", onClick: () => setExportOpen(true) },
          ]} />

          {loading ? (
            <div className="cc-dt">{[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="cc-dt-row" style={{ padding: "13px 12px", gap: 14 }}>
                <div className="cc-skel" style={{ width: 34, height: 34, borderRadius: "50%" }} />
                <div style={{ flex: 1 }}><div className="cc-skel" style={{ height: 12, width: `${40 + i * 6}%`, marginBottom: 7 }} /><div className="cc-skel" style={{ height: 10, width: "55%" }} /></div>
                <div className="cc-skel" style={{ width: 80, height: 20, borderRadius: 100 }} />
              </div>
            ))}</div>
          ) : total === 0 ? (
            <div className="cc-wl-empty">
              <div className="ico"><Icon name="clients" size={22} /></div>
              <h3>No clients match these filters</h3>
              <p>Try a different region or tier, or clear the search.</p>
              <button className="cc-btn sm" onClick={() => { setSearch(""); setRegion(""); setTier(""); }}>Reset filters</button>
            </div>
          ) : (
            <>
              <DataTable columns={columns} rows={pageRows} rowKey={(c) => c._id} onRowClick={(c) => onNavigate("client/" + c._id)} selectable selected={sel} onSelect={setSel} empty="No clients." />
              <div className="cc-pager">
                <span className="cc-pager-info">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="cc-btn ghost sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)} style={{ opacity: page === 1 ? .4 : 1 }}><Icon name="chevron" size={14} style={{ transform: "rotate(180deg)" }} /></button>
                  <span className="cc-pager-page">{page} / {pages}</span>
                  <button className="cc-btn ghost sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)} style={{ opacity: page === pages ? .4 : 1 }}><Icon name="chevron" size={14} /></button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {bulkMsg && <CFL2.MessageComposerModal to={`${sel.length} selected clients`} onClose={() => setBulkMsg(false)} onDone={() => { setBulkMsg(false); setSel([]); }} />}
      {exportOpen && <CFL.ExportModal title="Export clients" scopeLabel={scopeLabel} onClose={() => setExportOpen(false)} />}
    </div>
  );
}

// ─── Client detail route stub (screen 14 lives elsewhere) ───
function ClientDetailStub({ id, onNavigate }) {
  const CD = window.CCClientData || {};
  const c = (CD.CLIENTS || []).find((x) => x._id === id) || (CD.CLIENTS || [])[0];
  return (
    <div className="cc-page cc-rise">
      <PageHead crumbs={[{ label: "People" }, { label: "Clients", route: "clients/overview" }, { label: `${c.firstName} ${c.lastName}` }]} onNavigate={onNavigate}
        title={`${c.firstName} ${c.lastName}`} subtitle={c.email}
        actions={<button className="cc-btn sm" onClick={() => onNavigate("clients/overview")}><Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> Back to clients</button>} />
      <div className="cc-prof-head" style={{ marginTop: 0 }}>
        <div className="cc-prof-top">
          <Avatar name={c.firstName} colour={c.colour} size={64} />
          <div style={{ flex: 1 }}>
            <div className="cc-prof-name">{c.firstName} {c.lastName} <StatusPill status={c.status} /> <TierPill tier={c.tier} /></div>
            <div className="cc-prof-meta" style={{ marginTop: 7 }}><span>{c.country}</span><span className="sep" /><span>{c.timezone}</span><span className="sep" /><span>Joined {c.joined}</span><span className="sep" /><span>Last seen {c.lastSeen}</span></div>
          </div>
        </div>
        <div style={{ padding: "18px 0 22px" }}>
          <div className="cc-stub-banner"><Icon name="bolt" size={16} />The full client 360 — bookings, sessions, financials, content, engagement — is screen 14. This is the route target from the overview list.</div>
        </div>
      </div>
    </div>
  );
}

window.CCClients = { ClientsOverview, ClientDetailStub };
