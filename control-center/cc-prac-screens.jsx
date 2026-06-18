/* global React, Icon, CCPracData, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — practitioner LIST screens
// 02 Management · 03 Onboarding & Applications · 06 Insurance ·
// 07 Performance · 08 Activity Log
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const PD = CCPracData;
const PD2 = CCPracData2;
const FL = CCPracFlows;
const FL2 = CCPracFlows2;
const { PageHead, Avatar, StatusPill, SessChip, KpiRow, Tabs, FilterPills, FilterBar, RowMenu, DataTable, BulkBar, ConfirmAudit } = CCPracUI;

const compTone = (s) => s === "ok" ? "var(--cc-ok)" : s === "warn" ? "var(--cc-warn)" : "var(--cc-amber)";
const compTitle = (s) => s === "ok" ? "Insurance valid" : s === "warn" ? "Expiring soon" : "Insurance expired";

// ─────────────────────────────────────────────────────────────
// 02 · MANAGEMENT
// ─────────────────────────────────────────────────────────────
function Management({ onNavigate, pushToast }) {
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [sess, setSess] = useState("");
  const [sel, setSel] = useState([]);
  const [statusModal, setStatusModal] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [message, setMessage] = useState(null);
  const [bulkSuspend, setBulkSuspend] = useState(false);
  const [bulkLevel, setBulkLevel] = useState("PRACTITIONER");
  const [bulkReason, setBulkReason] = useState("");

  const rows = useMemo(() => PD.APPROVED.filter((p) => {
    if (status !== "all" && p.status !== status) return false;
    if (region && p.region !== region) return false;
    if (sess && !p.sessions.includes(sess)) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [status, region, sess, search]);

  const counts = {
    all: PD.APPROVED.length,
    active: PD.APPROVED.filter((p) => p.status === "active").length,
    suspended: PD.APPROVED.filter((p) => p.status === "suspended").length,
    cancelled: PD.APPROVED.filter((p) => p.status === "cancelled").length,
  };

  const columns = [
    { key: "name", label: "Practitioner", flex: 2.2, render: (r) => (
      <div className="cc-cellname"><Avatar name={r.name} colour={r.colour} />
        <div style={{ minWidth: 0 }}><div className="cc-cellname-name">{r.name}</div><div className="cc-cellname-sub">{r.country}</div></div>
      </div>
    )},
    { key: "status", label: "Status", w: 110, render: (r) => <StatusPill status={r.status} /> },
    { key: "sessions", label: "Sessions", flex: 1.5, render: (r) => (
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {r.sessions.slice(0, 2).map((s) => <SessChip key={s} type={s} />)}
        {r.sessions.length > 2 && <span style={{ fontSize: 11, color: "var(--cc-text-4)" }}>+{r.sessions.length - 2}</span>}
      </div>
    )},
    { key: "joined", label: "Joined", w: 110, render: (r) => <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{r.joined}</span> },
    { key: "clients", label: "Clients", align: "right", w: 80, render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.clients}</span> },
    { key: "revenue", label: "Revenue", align: "right", w: 100, render: (r) => <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>£{r.revenue.toLocaleString()}</span> },
    { key: "insurance", label: "Cover", align: "center", w: 70, render: (r) => <span className="cc-comp-dot" style={{ background: compTone(r.insurance) }} title={compTitle(r.insurance)} /> },
  ];

  const withMenu = rows.map((r) => ({ ...r, __menu: (
    <RowMenu items={[
      { label: "View profile", icon: "user", onClick: () => onNavigate("prac/" + r.id) },
      { label: "View credentials", icon: "shield", onClick: () => onNavigate("practitioners/insurance") },
      { label: "Message", icon: "messages", onClick: () => setMessage(r.name) },
      { divider: true },
      { label: "Status action…", icon: "lock", danger: r.status !== "suspended",
        onClick: () => setStatusModal(r) },
    ]} />
  )}));

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Practitioner management" subtitle="Approved practitioners across all regions"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Management" }]} onNavigate={onNavigate}
        actions={<>
          <button className="cc-btn sm" onClick={() => setContactsOpen(true)}><Icon name="messages" size={14} /> Contacts</button>
          <button className="cc-btn sm" onClick={() => setExportOpen(true)}><Icon name="doc" size={14} /> Export</button>
          <button className="cc-btn sm primary" onClick={() => setCreateOpen(true)}><Icon name="user" size={14} /> Add practitioner</button>
        </>} />

      <KpiRow items={[
        { label: "Total practitioners", value: counts.all, sub: "+23 this month" },
        { label: "Total revenue", value: "£92,100", sub: "+14.2% vs last month" },
        { label: "Avg / practitioner", value: "£" + Math.round(92100 / counts.all).toLocaleString(), sub: "−2.1% vs last month", subWarn: true },
        { label: "Insurance compliance", value: "94%", sub: "5 expiring · 2 expired", subWarn: true, onClick: () => onNavigate("practitioners/insurance") },
      ]} />

      <FilterPills value={status} onChange={setStatus} options={[
        { value: "all", label: "All", count: counts.all },
        { value: "active", label: "Active", dot: "var(--cc-ok)", count: counts.active },
        { value: "suspended", label: "Suspended", dot: "var(--cc-amber)", count: counts.suspended },
        { value: "cancelled", label: "Cancelled", dot: "var(--cc-text-4)", count: counts.cancelled },
      ]} />

      <FilterBar search={search} onSearch={setSearch} placeholder="Search by name…" selects={[
        { key: "region", label: "All regions", value: region, onChange: setRegion, options: [
          { value: "UK", label: "UK" }, { value: "EU", label: "EU" }, { value: "UAE", label: "UAE" }, { value: "US", label: "US" }, { value: "APAC", label: "APAC" }, { value: "MENA", label: "MENA" } ] },
        { key: "sess", label: "All session types", value: sess, onChange: setSess, options: [
          { value: "healing", label: "Healing" }, { value: "course", label: "Course" }, { value: "workshop", label: "Workshop" }, { value: "circle", label: "Circle" } ] },
      ]} />

      <BulkBar count={sel.length} onClear={() => setSel([])} actions={[
        { label: "Message", onClick: () => setMessage(`${sel.length} selected practitioners`) },
        { label: "Export", onClick: () => setExportOpen(true) },
        { label: "Suspend", danger: true, onClick: () => setBulkSuspend(true) },
      ]} />

      <DataTable columns={columns} rows={withMenu} rowKey={(r) => r.id} onRowClick={(r) => onNavigate("prac/" + r.id)}
        selectable selected={sel} onSelect={setSel}
        empty={search ? `No practitioners match “${search}”.` : "No practitioners in this view."} />

      {statusModal && <FL.StatusActionModal practitioner={statusModal} onClose={() => setStatusModal(null)}
        onDone={({ op }) => { pushToast(`${statusModal.name} — ${op.label.toLowerCase()} · logged to audit`); setStatusModal(null); }} />}
      {exportOpen && <FL.ExportModal title="Export practitioners" onClose={() => setExportOpen(false)} />}
      {createOpen && <FL.AdminCreateModal onClose={() => setCreateOpen(false)} onDone={(v) => { pushToast(v.invite ? `Invitation sent to ${v.email}` : `${v.first} ${v.last} created`); setCreateOpen(false); }} />}
      {contactsOpen && <FL.ContactsModal onClose={() => setContactsOpen(false)} pushToast={pushToast} />}
      {message && <FL2.MessageComposerModal to={message} onClose={() => setMessage(null)} onDone={() => { pushToast(`Message sent to ${message}`); setMessage(null); }} />}
      {bulkSuspend && <FL.Modal icon="lock" danger title={`Suspend ${sel.length} practitioners?`}
        sub="Bulk suspensions are temporary and can be lifted. Cancelling or making a suspension final is done per practitioner." onClose={() => setBulkSuspend(false)}
        foot={<><button className="cc-btn ghost" onClick={() => setBulkSuspend(false)}>Cancel</button>
          <button className="cc-btn danger" disabled={bulkReason.trim().length < 10} style={{ opacity: bulkReason.trim().length >= 10 ? 1 : .5 }} onClick={() => { pushToast(`${sel.length} practitioners suspended (${bulkLevel.toLowerCase()}) · ${sel.length} audit entries written`); setBulkSuspend(false); setSel([]); setBulkReason(""); }}>Suspend {sel.length}</button></>}>
        <label className="cc-field"><span className="cc-field-label">Apply at level</span>
          <div className="cc-seg2">{[["PRACTITIONER", "Practitioner"], ["APPLICATION", "Application only"]].map(([v, l]) => <button key={v} type="button" className={bulkLevel === v ? "on" : ""} onClick={() => setBulkLevel(v)}>{l}</button>)}</div></label>
        <label className="cc-field"><span className="cc-field-label">Reason (required)</span>
          <textarea className="cc-textarea" rows={3} value={bulkReason} onChange={(e) => setBulkReason(e.target.value)} placeholder="Applied to all selected; recorded against each practitioner." />
          <div className="cc-char" style={{ color: bulkReason.trim().length >= 10 ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{bulkReason.trim().length >= 10 ? `${bulkReason.length} characters` : `${10 - bulkReason.trim().length} more needed`}</div></label>
        <div className="cc-audit-note"><Icon name="doc" size={15} />Each suspension is written to the audit trail individually, with this reason.</div></FL.Modal>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 03 · ONBOARDING & APPLICATIONS
// ─────────────────────────────────────────────────────────────
function Onboarding({ onNavigate, pushToast }) {
  const AD = window.CCPracAD2;
  const [tab, setTab] = useState("queue");
  const [claims, setClaims] = useState({});
  const [period, setPeriod] = useState("GLOBALLY");
  const [createOpen, setCreateOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [messageOb, setMessageOb] = useState(null);
  const [taxRows, setTaxRows] = useState(AD.TAXONOMY_PROPOSALS);
  const [taxReview, setTaxReview] = useState(null);
  const ageOf = (applied) => Math.max(0, 12 - parseInt(applied, 10)); // sample world: today = 12 Jun
  const f = PD.FUNNEL;
  const fx = PD2.FUNNEL_EXTRA;

  const queueRows = PD.APPLICANTS.map((a) => ({ ...a, reviewer: claims[a.id] || a.reviewer }))
    .sort((a, b) => ({ PENDING: 0, INTERVIEW: 1, IN_REVIEW: 2, NEW: 3 }[a.status] - { PENDING: 0, INTERVIEW: 1, IN_REVIEW: 2, NEW: 3 }[b.status]));

  const columns = [
    { key: "name", label: "Applicant", flex: 2, render: (r) => (
      <div className="cc-cellname"><Avatar name={r.name} colour={r.colour} size={32} />
        <div style={{ minWidth: 0 }}><div className="cc-cellname-name">{r.name}</div><div className="cc-cellname-sub">{r.country}</div></div>
      </div>
    )},
    { key: "modalities", label: "Modalities", flex: 1.6, render: (r) => <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{r.modalities.join(", ")}</span> },
    { key: "applied", label: "Applied", w: 120, render: (r) => (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
        <span style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}>{r.applied}</span>
        <AD.AgeChip days={ageOf(r.applied)} sla={r.status === "INTERVIEW" ? 7 : 5} />
      </span>
    )},
    { key: "status", label: "Stage", w: 140, render: (r) => <StatusPill status={r.status} /> },
    { key: "reviewer", label: "Reviewer", w: 140, render: (r) => r.viewing && r.viewing !== "Aryan"
      ? <span className="cc-presence"><span className="cc-presence-dot cc-breathe" />{r.viewing} reviewing</span>
      : r.reviewer
      ? <span style={{ fontSize: 12.5, color: "var(--cc-text-2)", fontWeight: 600 }}>{r.reviewer}</span>
      : <button className="cc-btn sm" onClick={(e) => { e.stopPropagation(); setClaims((c) => ({ ...c, [r.id]: "Aryan" })); pushToast(`Claimed ${r.name} — you're the reviewer`); }}>Claim</button> },
  ];
  const withMenu = queueRows.map((r) => ({ ...r, __menu: (
    <RowMenu items={[
      { label: "Open review", icon: "doc", onClick: () => onNavigate("review/" + r.id) },
      { label: "Message", icon: "messages", onClick: () => setMessageOb(r.name) },
    ]} />
  )}));

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Onboarding & applications" subtitle="The vetting pipeline — the moat"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Onboarding & applications" }]} onNavigate={onNavigate}
        actions={<button className="cc-btn sm primary" onClick={() => setCreateOpen(true)}><Icon name="user" size={14} /> Add practitioner</button>} />

      <Tabs active={tab} onChange={setTab} tabs={[
        { key: "queue", label: "Queue", count: PD.APPLICANTS.length },
        { key: "taxonomy", label: "Taxonomy", count: taxRows.length },
        { key: "funnel", label: "Supply funnel" },
      ]} />

      {tab === "taxonomy" && (
        <div style={{ marginTop: 18 }}>
          <div className="cc-card" style={{ padding: 0 }}>
            {taxRows.length === 0 && <div style={{ padding: 24, textAlign: "center", fontSize: 12.5, color: "var(--cc-text-3)" }}>No proposed modalities waiting — the taxonomy is settled.</div>}
            {taxRows.map((t) => (
              <div key={t.id} className="cc-listrow" style={{ padding: "13px 18px", gap: 14, flexWrap: "wrap" }}>
                <div className="cc-listrow-main" style={{ minWidth: 220 }}>
                  <span className="cc-listrow-t" style={{ fontWeight: 600 }}>{t.name} <span className="cc-sesschip" style={{ marginLeft: 6, background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{t.pillar}?</span></span>
                  <span className="cc-listrow-s">{t.applicant} · <button className="cc-reflink" onClick={() => pushToast("Opening evidence · " + t.evidence)}>{t.evidence}</button>{t.similar && <> · similar existing: <b style={{ color: "var(--cc-warn)" }}>{t.similar}</b></>}</span>
                </div>
                <AD.AgeChip days={t.age} sla={4} />
                <button className="cc-btn sm" onClick={() => setTaxReview(t)}>Review</button>
              </div>
            ))}
          </div>
          <p className="cc-privacy-note" style={{ marginTop: 12 }}>The modality list is the platform's vocabulary — every approve, merge, and decline is recorded with its actor. Merging keeps the list findable; a long tail helps no one.</p>
        </div>
      )}

      {tab === "queue" ? (
        <div style={{ marginTop: 18 }}>
          <div className="cc-pipe-grid">
            {f.pipeline.slice(0, 4).map((p) => (
              <div key={p.label} className={"cc-pipe" + (p.urgent ? " urgent" : "")}>
                <div className="cc-pipe-label"><span className="cc-kpi-dot" style={{ background: p.dot }} />{p.label}</div>
                <div className="cc-pipe-val">{p.value}</div>
                {p.urgent && <div className="cc-pipe-sub urgent">Awaiting your decision</div>}
              </div>
            ))}
          </div>
          <DataTable columns={columns} rows={withMenu} rowKey={(r) => r.id} onRowClick={(r) => onNavigate("review/" + r.id)}
            empty="No applications in the queue." />
        </div>
      ) : tab === "taxonomy" ? null : (
        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, gap: 12, flexWrap: "wrap" }}>
            <div className="cc-period">{fx.periods.map((p) => <button key={p.id} className={period === p.id ? "on" : ""} onClick={() => setPeriod(p.id)}>{p.label}</button>)}</div>
            <button className="cc-btn sm" onClick={() => setExportOpen(true)}><Icon name="doc" size={14} /> Location report (.xlsx)</button>
          </div>
          <div className="cc-pipe-grid" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
            {f.pipeline.map((p) => (
              <div key={p.label} className="cc-pipe" style={{ padding: "13px 14px" }}>
                <div className="cc-pipe-label" style={{ fontSize: 10 }}><span className="cc-kpi-dot" style={{ background: p.dot }} />{p.label}</div>
                <div className="cc-pipe-val" style={{ fontSize: 22 }}>{p.value}</div>
              </div>
            ))}
          </div>

          <div className="cc-card-grid-2">
            <div className="cc-card">
              <div className="cc-section-title">Applications over time</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 110 }}>
                {fx.chronological.map((m, i) => {
                  const max = Math.max(...fx.chronological.map((x) => x.total));
                  return (
                    <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }} title={`${m.month}: ${m.accepted} accepted · ${m.rejected} rejected · ${m.dropped} dropped`}>
                      <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: 84 }}>
                        <div style={{ height: `${(m.dropped / max) * 84}px`, background: "var(--cc-text-4)", borderRadius: "3px 3px 0 0" }} />
                        <div style={{ height: `${(m.rejected / max) * 84}px`, background: "var(--cc-amber)" }} />
                        <div style={{ height: `${(m.accepted / max) * 84}px`, background: "var(--cc-accent)" }} />
                      </div>
                      <span style={{ fontSize: 10, color: "var(--cc-text-4)" }}>{m.month}</span>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 14, marginTop: 10, fontSize: 11, color: "var(--cc-text-3)" }}>
                <span><span className="cc-kpi-dot" style={{ background: "var(--cc-accent)", display: "inline-block", marginRight: 5 }} />Accepted</span>
                <span><span className="cc-kpi-dot" style={{ background: "var(--cc-amber)", display: "inline-block", marginRight: 5 }} />Rejected</span>
                <span><span className="cc-kpi-dot" style={{ background: "var(--cc-text-4)", display: "inline-block", marginRight: 5 }} />Dropped</span>
              </div>
            </div>
            <div className="cc-card">
              <div className="cc-section-title">By region <span style={{ fontWeight: 400, color: "var(--cc-text-4)", fontSize: 12 }}>· growth vs last period</span></div>
              {fx.regions.map((r) => (
                <div key={r.region} className="cc-listrow">
                  <div className="cc-listrow-main"><span className="cc-listrow-t">{r.region}</span><span className="cc-listrow-s">{r.pctOfTotal}% of all applications</span></div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--cc-text)", fontVariantNumeric: "tabular-nums", marginRight: 12 }}>{r.count}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: r.status === "up" ? "var(--cc-ok)" : r.status === "down" ? "var(--cc-amber)" : "var(--cc-text-4)" }}>{r.pctChange > 0 ? "+" : ""}{r.pctChange}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cc-card-grid-2">
            <div className="cc-card">
              <div className="cc-section-title">By country</div>
              {f.byCountry.map((c) => (
                <div key={c.country} className="cc-rbar">
                  <span className="cc-rbar-k" style={{ width: 110, textAlign: "left", color: "var(--cc-text-2)" }}>{c.country}</span>
                  <span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${c.pct}%`, background: "var(--cc-accent)" }} /></span>
                  <span className="cc-rbar-v">{c.n}</span>
                </div>
              ))}
            </div>
            <div className="cc-card">
              <div className="cc-section-title">Five-year intake</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 90 }}>
                {fx.fiveYear.map((y) => {
                  const max = Math.max(...fx.fiveYear.map((x) => x.total));
                  return <div key={y.year} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--cc-text-2)" }}>{y.total}</div>
                    <div style={{ width: "100%", height: `${(y.total / max) * 60}px`, background: "var(--cc-accent-soft)", borderRadius: "4px 4px 0 0", borderTop: "2px solid var(--cc-accent)" }} />
                    <span style={{ fontSize: 10, color: "var(--cc-text-4)" }}>{y.year}</span>
                  </div>;
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      {createOpen && <FL.AdminCreateModal onClose={() => setCreateOpen(false)} onDone={(v) => { pushToast(v.invite ? `Invitation sent to ${v.email}` : `${v.first} ${v.last} created`); setCreateOpen(false); }} />}
      {exportOpen && <FL.ExportModal title="Applications location report" onClose={() => setExportOpen(false)} />}
      {messageOb && <FL2.MessageComposerModal to={messageOb} onClose={() => setMessageOb(null)} onDone={() => { pushToast(`Message sent to ${messageOb}`); setMessageOb(null); }} />}
      {taxReview && <AD.TaxonomyReviewSheet row={taxReview} onClose={() => setTaxReview(null)} onDone={({ mode, pillar, mergeTo, reason, row }) => {
        setTaxRows((p) => p.filter((x) => x.id !== row.id)); setTaxReview(null);
        pushToast(mode === "approve" ? `“${row.name}” approved into ${pillar} · by Aryan · trail updated`
          : mode === "merge" ? `“${row.name}” merged into ${mergeTo} · by Aryan · ${row.applicant} notified`
          : `Proposal declined kindly · by Aryan · ${row.applicant} keeps their application`);
      }} />}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 06 · INSURANCE & CREDENTIALS
// ─────────────────────────────────────────────────────────────
function Insurance({ onNavigate, pushToast }) {
  const [tab, setTab] = useState("insurance");
  const [confirm, setConfirm] = useState(null);
  const c = PD.INSURANCE_COUNTS;
  const rows = [...PD.INSURANCE].sort((a, b) => a.days - b.days);

  const columns = [
    { key: "name", label: "Practitioner", flex: 1.8, render: (r) => <span style={{ fontSize: 13, fontWeight: 600, color: "var(--cc-text)" }}>{r.name}</span> },
    { key: "doc", label: "Document", flex: 1.4, render: (r) => <span style={{ fontSize: 12.5, color: "var(--cc-text-2)" }}>{r.doc}</span> },
    { key: "provider", label: "Provider", w: 110, render: (r) => <span style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}>{r.provider}</span> },
    { key: "expiry", label: "Expiry", w: 130, render: (r) => <span style={{ fontSize: 12.5, fontWeight: 600, color: r.status === "VALID" ? "var(--cc-text-2)" : "var(--cc-amber)" }}>{r.expiry}</span> },
    { key: "status", label: "Status", w: 110, render: (r) => <StatusPill status={r.status} /> },
    { key: "act", label: "", w: 100, align: "right", render: (r) => <button className="cc-btn sm" onClick={(e) => { e.stopPropagation(); setConfirm(r); }}>Review</button> },
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Insurance & credentials" subtitle="Cover expires — this list keeps practitioners able to practise"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Insurance & credentials" }]} onNavigate={onNavigate} />

      <div className="cc-care"><Icon name="insurance" size={18} />
        Expired cover means a practitioner <b>can't currently practise</b> — their sessions are paused until renewed. Handle with care, not as policing: the goal is to get them back to work safely.</div>

      <KpiRow items={[
        { label: "Expiring · 30 days", value: c.d30, dot: "var(--cc-workshop)" },
        { label: "Expiring · 15 days", value: c.d15, dot: "var(--cc-warn)" },
        { label: "Expiring · 5 days", value: c.d5, dot: "var(--cc-amber)", subWarn: true },
        { label: "Expired", value: c.expired, dot: "var(--cc-amber)", sub: "sessions paused", subWarn: true },
      ]} />

      <Tabs active={tab} onChange={setTab} tabs={[{ key: "insurance", label: "Insurance compliance" }, { key: "credentials", label: "Modality credentials" }]} />
      <div style={{ marginTop: 16 }}>
        {tab === "insurance" ? (
          <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} empty="All cover is valid." />
        ) : (
          <div className="cc-dt-empty" style={{ background: "var(--cc-surface)", border: "1px solid var(--cc-border)", borderRadius: 13 }}>
            Modality-credential verification lives inside each <b>application review</b> and the practitioner profile.
          </div>
        )}
      </div>

      {confirm && (
        <ConfirmAudit icon={confirm.status === "EXPIRED" ? "alert" : "insurance"} danger={false}
          title={`${confirm.name} · ${confirm.doc}`}
          body={`${confirm.provider} · ${confirm.expiry}. Verify the renewed certificate, or send a renewal reminder.`}
          confirmLabel="Mark verified"
          onConfirm={() => { pushToast(`${confirm.name}'s ${confirm.doc} verified · sessions resumed`); setConfirm(null); }}
          onClose={() => setConfirm(null)} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 07 · PERFORMANCE
// ─────────────────────────────────────────────────────────────
function Performance({ onNavigate, pushToast }) {
  const [period, setPeriod] = useState("90d");
  const [sample, setSample] = useState("healthy");
  const [pillOpen, setPillOpen] = useState(false);
  const toast = pushToast || (() => {});
  const rows = [...PD.PERFORMANCE].sort((a, b) => (b.support ? 0 : 1) - (a.support ? 0 : 1) || b.sessions - a.sessions);

  const meter = (v, good) => (
    <span className="cc-meter">
      <span className="cc-meter-track"><span className="cc-meter-fill" style={{ width: `${v * 100}%`, background: v >= 0.6 ? "var(--cc-ok)" : v >= 0.4 ? "var(--cc-warn)" : "var(--cc-amber)" }} /></span>
      <span style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", color: "var(--cc-text-2)" }}>{Math.round(v * 100)}%</span>
    </span>
  );

  const columns = [
    { key: "name", label: "Practitioner", flex: 2, render: (r) => (
      <div className="cc-cellname"><Avatar name={r.name} colour="#0F4E29" size={30} />
        <div className="cc-cellname-name">{r.name}{r.support && <span className="cc-support" style={{ marginLeft: 8 }}><Icon name="alert" size={11} /> needs support</span>}</div>
      </div>
    )},
    { key: "sessions", label: "Sessions", w: 90, align: "right", render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.sessions}</span> },
    { key: "completion", label: "Completion", w: 150, render: (r) => meter(r.completion) },
    { key: "retention", label: "Retention", w: 150, render: (r) => meter(r.retention) },
    { key: "satisfaction", label: "Satisfaction", w: 110, render: (r) => <span style={{ fontWeight: 600 }}>★ {r.satisfaction}</span> },
    { key: "revenue", label: "Contribution", w: 110, align: "right", render: (r) => <span style={{ color: "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>£{r.revenue.toLocaleString()}</span> },
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Practitioner performance" subtitle="Platform-health and support — not a leaderboard"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Performance" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">{["30d", "90d", "12m"].map((p) => <button key={p} className={period === p ? "on" : ""} onClick={() => setPeriod(p)}>{p === "30d" ? "30 days" : p === "90d" ? "90 days" : "12 months"}</button>)}</div>} />

      <div className="cc-care"><Icon name="user" size={18} />
        Sorted to surface <b>who might need support</b> first — completion, retention and satisfaction over pure revenue. Two practitioners are flagged for a check-in, not a ranking.</div>

      {window.CCQualityGrid && <window.CCQualityGrid.WholePicture onNavigate={onNavigate} pushToast={toast} attention={sample === "attention"} />}

      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} onRowClick={(r) => onNavigate("prac/" + r.id)} empty="No performance data for this period." />

      <div className="cc-statebar" style={{ padding: "5px 6px" }}>
        <button className={pillOpen ? "on" : ""} style={{ borderRadius: 100 }} onClick={() => setPillOpen((o) => !o)}>Sample</button>
        {pillOpen && [["healthy", "Healthy sample"], ["attention", "Attention sample"]].map(([k, l]) => <button key={k} className={sample === k ? "on" : ""} onClick={() => { setSample(k); setPillOpen(false); }}>{l}</button>)}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 08 · ACTIVITY LOG
// ─────────────────────────────────────────────────────────────
function Activity({ onNavigate }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const rows = PD.PRAC_ACTIVITY.filter((a) => {
    if (type && a.type !== type) return false;
    if (search) { const q = search.toLowerCase(); return a.who.toLowerCase().includes(q) || a.target.toLowerCase().includes(q) || a.action.toLowerCase().includes(q); }
    return true;
  });
  const sevTone = (s) => s === "high" ? "var(--cc-amber)" : s === "medium" ? "var(--cc-warn)" : "var(--cc-ok)";

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Practitioner activity log" subtitle="Every practitioner + admin-on-practitioner action — accountability infrastructure"
        crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Activity log" }]} onNavigate={onNavigate} />

      <FilterBar search={search} onSearch={setSearch} placeholder="Search by who, practitioner, or action…" selects={[
        { key: "type", label: "All actions", value: type, onChange: setType, options: [
          { value: "status", label: "Status changes" }, { value: "credential", label: "Credential" }, { value: "interview", label: "Interview" }, { value: "review", label: "Review" }, { value: "system", label: "System" } ] },
      ]} />

      <div className="cc-alog">
        {rows.length === 0 ? <div className="cc-dt-empty">No matching activity.</div> : rows.map((a, i) => (
          <div key={i} className="cc-alog-item">
            <span className="cc-alog-dot" style={{ background: sevTone(a.sev) }} />
            <div className="cc-alog-main">
              <div className="cc-alog-text"><b>{a.who}</b> {a.action} · <button style={{ border: "none", background: "none", color: "var(--cc-accent)", fontWeight: 600, fontSize: 13, padding: 0, whiteSpace: "nowrap" }} onClick={() => onNavigate("prac/" + (PD.APPROVED.find((p) => p.name === a.target)?.id || "p-maya"))}>{a.target}</button></div>
            </div>
            <span className="cc-alog-type">{a.type}</span>
            <span className="cc-alog-time">{a.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.CCPracScreens = { Management, Onboarding, Insurance, Performance, Activity };
