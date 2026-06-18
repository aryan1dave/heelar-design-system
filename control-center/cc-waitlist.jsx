/* global React, Icon, StarMark, CCWaitlistData, CCPracUI, CCPracFlows */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 11 · CLIENTS › WAITLIST
// Owns: waitlist list + growth stats + the launch-email composer.
// Send is deliberate · previewable · confirmed · honest about failures.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const WD = CCWaitlistData;
const { PageHead, FilterBar, DataTable } = CCPracUI;
const WMODAL = CCPracFlows.Modal;

const WField = ({ label, children }) => (
  <label className="cc-field"><span className="cc-field-label">{label}</span>{children}</label>
);

// ─── Live email preview (what the recipient sees) ───
function EmailPreview({ v }) {
  return (
    <div className="cc-email">
      <div className="cc-email-inner">
        <div className="cc-email-brand"><StarMark size={20} color="#0F4E29" /><span>Heelar</span></div>
        <div className="cc-email-h1">{v.heading || "Your heading"}</div>
        <div className="cc-email-body">{v.body || "Your message to the waitlist appears here."}</div>
        {(v.features || []).filter(Boolean).length > 0 && (
          <div className="cc-email-features">
            {v.featureListTitle && <div className="cc-email-feat-title">{v.featureListTitle}</div>}
            {v.features.filter(Boolean).map((f, i) => (
              <div key={i} className="cc-email-feat"><span className="cc-email-check"><Icon name="check" size={11} /></span>{f}</div>
            ))}
          </div>
        )}
        <div className="cc-email-cta">{v.ctaText || "Get started"}</div>
        {v.closingText && <div className="cc-email-close">{v.closingText}</div>}
        <div className="cc-email-foot">You're receiving this because you joined the Heelar waitlist · Unsubscribe</div>
      </div>
    </div>
  );
}

// ─── Compose launch email (multi-step) ───
function ComposeLaunchModal({ recipientCount, onClose, pushToast }) {
  const [v, setV] = useState({ ...WD.LAUNCH_TEMPLATE });
  const [recipients, setRecipients] = useState("all"); // all | filtered
  const [step, setStep] = useState("compose"); // compose | confirm | sending | results
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const setFeature = (i, val) => setV((s) => { const f = [...s.features]; f[i] = val; return { ...s, features: f }; });
  const count = recipients === "all" ? recipientCount : Math.round(recipientCount * 0.34);
  const ready = v.subject.trim() && v.heading.trim() && v.body.trim() && v.ctaText.trim();

  const doSend = () => { setStep("sending"); setTimeout(() => setStep("results"), 1800); };

  if (step === "results") {
    const r = WD.SEND_RESULT;
    return (
      <WMODAL icon="check" title="Launch email sent" sub="Here's exactly what happened — including anything that didn't land." onClose={onClose}
        foot={<button className="cc-btn primary" onClick={onClose}>Done</button>}>
        <div className="cc-result-stats">
          <div className="cc-result-stat"><div className="cc-result-num">{r.totalEmails.toLocaleString()}</div><div className="cc-result-lbl">Sent</div></div>
          <div className="cc-result-stat"><div className="cc-result-num" style={{ color: "var(--cc-ok)" }}>{r.successCount.toLocaleString()}</div><div className="cc-result-lbl">Delivered</div></div>
          <div className="cc-result-stat"><div className="cc-result-num" style={{ color: r.failedCount ? "var(--cc-amber)" : "var(--cc-text)" }}>{r.failedCount}</div><div className="cc-result-lbl">Failed</div></div>
        </div>
        {r.failedCount > 0 && (
          <div style={{ marginTop: 16 }}>
            <div className="cc-2fa-label" style={{ marginTop: 0 }}><Icon name="alert" size={14} color="var(--cc-amber)" /> {r.failedCount} addresses couldn't be reached</div>
            <div className="cc-failed-list">
              {r.failedEmails.map((e) => <div key={e} className="cc-failed-item"><Icon name="close" size={12} color="var(--cc-amber)" />{e}</div>)}
            </div>
            <button className="cc-btn sm" style={{ marginTop: 10 }} onClick={() => pushToast("Failed addresses exported")}><Icon name="doc" size={13} /> Export failed list</button>
          </div>
        )}
      </WMODAL>
    );
  }
  if (step === "sending") {
    return (
      <WMODAL title="Sending…" sub={`Delivering to ${count.toLocaleString()} people`} onClose={() => {}}>
        <div style={{ padding: "10px 0 4px", textAlign: "center" }}>
          <div className="cc-progress" style={{ marginTop: 0 }}><span style={{ animationDuration: "1.8s" }} /></div>
          <div style={{ fontSize: 12.5, color: "var(--cc-text-3)", marginTop: 14 }}>Queuing in batches — this won't take long.</div>
        </div>
      </WMODAL>
    );
  }
  if (step === "confirm") {
    return (
      <WMODAL icon="messages" title={`Send to ${count.toLocaleString()} people?`} sub="This goes to real inboxes and can't be unsent. Take a last look at the preview." onClose={() => setStep("compose")}
        foot={<><button className="cc-btn ghost" onClick={() => setStep("compose")}>Back to edit</button>
          <button className="cc-btn primary" onClick={doSend}><Icon name="arrowRight" size={15} /> Send launch email</button></>}>
        <div className="cc-kv"><span className="cc-kv-k">Recipients</span><span className="cc-kv-v">{count.toLocaleString()} {recipients === "all" ? "waitlist signups" : "filtered signups"}</span></div>
        <div className="cc-kv"><span className="cc-kv-k">Subject</span><span className="cc-kv-v" style={{ maxWidth: 280, textAlign: "right" }}>{v.subject}</span></div>
        <div className="cc-kv"><span className="cc-kv-k">From</span><span className="cc-kv-v">Heelar · hello@heelar.com</span></div>
        <div className="cc-audit-note"><Icon name="doc" size={15} />Logged to the audit trail with the recipient count and your name. Failures are reported honestly after sending.</div>
      </WMODAL>
    );
  }
  // compose
  return (
    <WMODAL wide title="Compose launch email" sub="Write it, preview it exactly as recipients will see it, then confirm." onClose={onClose}
      foot={<><button className="cc-btn ghost" onClick={onClose}>Cancel</button>
        <button className="cc-btn primary" disabled={!ready} style={{ opacity: ready ? 1 : .5 }} onClick={() => setStep("confirm")}>Continue to send</button></>}>
      <div className="cc-compose-grid">
        <div className="cc-compose-form">
          <WField label="Recipients">
            <div className="cc-seg2">
              <button type="button" className={recipients === "all" ? "on" : ""} onClick={() => setRecipients("all")}>All signups · {recipientCount.toLocaleString()}</button>
              <button type="button" className={recipients === "filtered" ? "on" : ""} onClick={() => setRecipients("filtered")}>Current filter</button>
            </div>
          </WField>
          <div className="cc-form-row">
            <WField label="Subject"><input className="cc-input" value={v.subject} onChange={set("subject")} /></WField>
          </div>
          <WField label="Preheader"><input className="cc-input" value={v.preheader} onChange={set("preheader")} /></WField>
          <WField label="Heading"><input className="cc-input" value={v.heading} onChange={set("heading")} /></WField>
          <WField label="Body"><textarea className="cc-textarea" rows={3} value={v.body} onChange={set("body")} /></WField>
          <WField label="Feature list title"><input className="cc-input" value={v.featureListTitle} onChange={set("featureListTitle")} /></WField>
          <WField label="Features">
            {v.features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                <input className="cc-input" value={f} onChange={(e) => setFeature(i, e.target.value)} />
                <button className="cc-btn ghost sm" onClick={() => setV((s) => ({ ...s, features: s.features.filter((_, j) => j !== i) }))}><Icon name="close" size={13} /></button>
              </div>
            ))}
            <button className="cc-btn ghost sm" onClick={() => setV((s) => ({ ...s, features: [...s.features, ""] }))}>+ Add feature</button>
          </WField>
          <WField label="Closing text"><input className="cc-input" value={v.closingText} onChange={set("closingText")} /></WField>
          <div className="cc-form-row">
            <WField label="CTA text"><input className="cc-input" value={v.ctaText} onChange={set("ctaText")} /></WField>
            <WField label="CTA url"><input className="cc-input" value={v.ctaUrl} onChange={set("ctaUrl")} /></WField>
          </div>
        </div>
        <div className="cc-compose-preview">
          <div className="cc-preview-label">Live preview</div>
          <EmailPreview v={v} />
        </div>
      </div>
    </WMODAL>
  );
}

function Waitlist({ onNavigate, pushToast }) {
  const [demoState, setDemoState] = useState("loaded");
  const [search, setSearch] = useState("");
  const [interest, setInterest] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);
  const [compose, setCompose] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const pageSize = 12;
  const loading = demoState === "loading";
  const error = demoState === "error";
  const s = WD.WAITLIST_STATS;

  const filtered = useMemo(() => {
    let rows = WD.WAITLIST.filter((w) => {
      if (interest && w.interest !== interest) return false;
      if (search) { const q = search.toLowerCase(); return w.email.toLowerCase().includes(q) || w.name.toLowerCase().includes(q); }
      return true;
    });
    if (demoState === "empty") rows = [];
    return rows;
  }, [search, interest, demoState]);

  const total = filtered.length;
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const maxW = Math.max(...s.weeklyGrowthData.map((d) => d.count));

  const columns = [
    { key: "email", label: "Email", flex: 2.2, render: (w) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{w.email}</span> },
    { key: "name", label: "Name", flex: 1.4, render: (w) => w.name ? <span style={{ color: "var(--cc-text-2)" }}>{w.name}</span> : <span style={{ color: "var(--cc-text-4)" }}>—</span> },
    { key: "interest", label: "Interest", w: 160, render: (w) => <span className="cc-sesschip" style={{ background: "var(--cc-surface-3)", color: "var(--cc-text-2)" }}>{w.interest}</span> },
    { key: "date", label: "Signed up", w: 120, render: (w) => <span style={{ fontSize: 12.5, color: "var(--cc-text-3)" }}>{w.date}</span> },
  ];

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Waitlist" subtitle={`${s.totalSignups.toLocaleString()} pre-launch signups`}
        crumbs={[{ label: "People" }, { label: "Clients", route: "clients/overview" }, { label: "Waitlist" }]} onNavigate={onNavigate}
        actions={<>
          <div className="cc-period" title="Preview state">{[["loaded", "Loaded"], ["loading", "Loading"], ["empty", "Empty"], ["error", "Error"]].map(([k, l]) => <button key={k} className={demoState === k ? "on" : ""} onClick={() => setDemoState(k)}>{l}</button>)}</div>
          <button className="cc-btn sm primary" onClick={() => setCompose(true)}><Icon name="messages" size={14} /> Compose launch email</button>
        </>} />

      {error && (
        <div className="cc-error-panel"><Icon name="alert" size={18} color="var(--cc-amber)" />
          <div style={{ flex: 1 }}><div className="cc-error-title">Live signup count couldn't refresh</div><div className="cc-error-sub">Showing the last synced figures — the total may be a little behind.</div></div>
          <button className="cc-btn sm"><Icon name="return" size={14} /> Retry</button></div>
      )}

      {/* growth band */}
      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4, 1fr) 1.6fr" }}>
        {[
          { label: "Total signups", value: s.totalSignups.toLocaleString() },
          { label: "This week", value: s.currentWeekSignups, sub: "new signups" },
          { label: "Previous week", value: s.previousWeekSignups, sub: "for comparison" },
          { label: "Growth", value: "+" + s.growthPercentage + "%", tone: "var(--cc-ok)", sub: "week over week" },
        ].map((t) => loading
          ? <div key={t.label} className="cc-stat"><div className="cc-skel" style={{ height: 11, width: 70, marginBottom: 12 }} /><div className="cc-skel" style={{ height: 24, width: 80 }} /></div>
          : <div key={t.label} className="cc-stat"><div className="cc-stat-label">{t.label}</div><div className="cc-stat-val" style={t.tone ? { color: t.tone } : null}>{t.value}</div>{t.sub && <div className="cc-stat-sub">{t.sub}</div>}</div>
        )}
        <div className="cc-stat">
          <div className="cc-stat-label">Weekly signups · 12 weeks</div>
          <div className="cc-spark" style={{ height: 38, marginTop: 12 }}>
            {s.weeklyGrowthData.map((d, i) => <span key={i} className={"cc-spark-bar" + (i === s.weeklyGrowthData.length - 1 ? " last" : "")} style={{ height: `${(d.count / maxW) * 100}%` }} title={`${d.date}: ${d.count}`} />)}
          </div>
        </div>
      </div>

      {/* signups list */}
      <FilterBar search={search} onSearch={(v) => { setSearch(v); setPage(1); }} placeholder="Search email or name…"
        selects={[
          { key: "interest", label: "All interests", value: interest, onChange: (v) => { setInterest(v); setPage(1); }, options: WD.INTERESTS.map((i) => ({ value: i, label: i })) },
          { key: "year", label: "All years", value: year, onChange: setYear, options: [{ value: "2024", label: "2024" }, { value: "2023", label: "2023" }] },
        ]}
        right={<button className="cc-btn sm" onClick={() => setExportOpen(true)}><Icon name="doc" size={14} /> Export to Excel</button>} />

      {loading ? (
        <div className="cc-dt">{[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="cc-dt-row" style={{ padding: "14px 12px", gap: 14 }}>
            <div className="cc-skel" style={{ height: 12, width: "38%" }} /><div className="cc-skel" style={{ height: 12, width: "20%", marginLeft: "auto" }} />
          </div>
        ))}</div>
      ) : total === 0 ? (
        <div className="cc-wl-empty">
          <div className="ico"><Icon name="inbox" size={22} /></div>
          <h3>{search || interest ? "No signups match these filters" : "No signups yet"}</h3>
          <p>{search || interest ? "Try a different interest or clear the search." : "Pre-launch signups will appear here as they arrive."}</p>
          {(search || interest) && <button className="cc-btn sm" onClick={() => { setSearch(""); setInterest(""); }}>Reset filters</button>}
        </div>
      ) : (
        <>
          <DataTable columns={columns} rows={pageRows} rowKey={(w) => w._id} empty="No signups." />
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

      {compose && <ComposeLaunchModal recipientCount={s.totalSignups} onClose={() => setCompose(false)} pushToast={pushToast} />}
      {exportOpen && <CCPracFlows.ExportModal title="Export waitlist" onClose={() => setExportOpen(false)} />}
    </div>
  );
}

window.CCWaitlist = { Waitlist };
