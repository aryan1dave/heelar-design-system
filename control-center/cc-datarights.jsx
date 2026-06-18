/* global React, Icon, CCData, CCPracUI, CCOpsData, CCOpsKit */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — OPERATIONS · DATA RIGHTS (the GDPR queue)
// The statutory clock leads. Export cases show the assembly timeline +
// the secure-link row. Deletion cases show the deletion-map checklist —
// the Close button is gated until every collection resolves. All logged.
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const { PageHead } = CCPracUI;
const { fName, fFull, StatusDot, StateChip, Basis, ClockChip, ReasonSheet } = CCOpsKit;
const { GDPR_CASES } = CCOpsData;

const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };

const TYPE_TONE = {
  Export: { fg: "var(--cc-circle)", soft: "var(--cc-circle-soft)" },
  Deletion: { fg: "var(--cc-course)", soft: "var(--cc-course-soft)" },
  Rectification: { fg: "var(--cc-workshop)", soft: "var(--cc-workshop-soft)" },
};
function TypeChip({ type }) {
  const t = TYPE_TONE[type] || TYPE_TONE.Export;
  return <span className="ob-chip" style={{ background: t.soft, color: t.fg }}>{type}</span>;
}
const caseState = (c) => c.day >= 26 ? "crit" : c.day >= 21 ? "attn" : "ok";

// ── Export detail ──
function ExportDetail({ c, onResend, pushToast }) {
  return (
    <>
      <div className="ob-dr-strip">
        {c.timeline.map((s, i) => (
          <div key={s.step} className={"ob-step" + (s.done ? " done" : "")}>
            <span className="ob-step-dot">{s.done ? <Icon name="check" size={11} /> : i + 1}</span>
            <span className="ob-step-label">{s.step}</span>
            <span className="ob-step-at">{s.at}</span>
            {i < c.timeline.length - 1 && <span className="ob-step-line" />}
          </div>
        ))}
      </div>
      <div className="ob-link-row">
        <Icon name="chain" size={15} color="var(--cc-text-3)" />
        <span className="ob-link-line">{c.link.line}</span>
        <button className="cc-btn sm" onClick={onResend}><Icon name="refresh" size={13} /> Resend link</button>
      </div>
    </>
  );
}

// ── Deletion detail (the deletion-map checklist) ──
function DeletionDetail({ c, setCase, founder, pushToast, onClose }) {
  const outstanding = c.map.filter((m) => !m.done).length;
  const resolveRow = (col) => {
    setCase((cur) => ({ ...cur, map: cur.map.map((m) => m.col === col ? { ...m, done: true, by: founder, at: nowHM() } : m) }));
    pushToast(`${col} resolved · executed by ${fName(founder)} · logged`);
  };
  return (
    <>
      <div className="ob-delmap">
        <div className="ob-delmap-head"><Icon name="database" size={14} color="var(--cc-text-3)" /> Deletion map · {c.map.length} collections</div>
        {c.map.map((m) => (
          <div key={m.col} className={"ob-delrow" + (m.done ? " done" : "")}>
            <span className={"ob-check" + (m.done ? " on" : "")}>{m.done && <Icon name="check" size={12} />}</span>
            <span className="ob-delrow-col mono">{m.col}</span>
            <span className="ob-delrow-action">{m.action}</span>
            {m.done
              ? <span className="ob-delrow-by">{fName(m.by)} · {m.at}</span>
              : <button className="cc-btn sm" onClick={() => resolveRow(m.col)}><Icon name="play" size={12} /> Run</button>}
          </div>
        ))}
      </div>
      {c.sealed ? (
        <div className="ob-dr-sealed"><Icon name="check" size={15} color="var(--cc-ok)" />Deletion verified · executed by {fName(c.sealedBy)} · case sealed</div>
      ) : (
        <button className="cc-btn primary block ob-dr-close" disabled={outstanding > 0} style={{ opacity: outstanding ? .5 : 1 }} onClick={onClose}>
          {outstanding > 0 ? <><Icon name="lock" size={14} /> <span>{outstanding} collection{outstanding === 1 ? "" : "s"} outstanding</span></> : <><Icon name="check" size={14} /> <span>Verify &amp; seal the deletion</span></>}
        </button>
      )}
    </>
  );
}

function RectificationDetail({ c, setCase, founder, pushToast }) {
  return (
    <div className="ob-rect">
      <p className="ob-rect-body">A correction to the practitioner display name was requested. Review the change against the records, then mark it corrected — the edit and your name are written to the trail.</p>
      {c.sealed ? (
        <div className="ob-dr-sealed"><Icon name="check" size={15} color="var(--cc-ok)" />Corrected · verified by {fName(c.sealedBy)} · logged</div>
      ) : (
        <button className="cc-btn primary" onClick={() => { setCase((cur) => ({ ...cur, sealed: true, sealedBy: founder, state: "Corrected" })); pushToast(`Rectification applied · ${fName(founder)} · logged`); }}>
          <Icon name="check" size={14} /> Mark corrected
        </button>
      )}
    </div>
  );
}

// ── Case detail card ──
function CaseDetail({ c, setCase, founder, pushToast }) {
  const [closeSheet, setCloseSheet] = useState(false);
  const st = caseState(c);
  return (
    <div className="ob-dr-detail">
      <div className="ob-dr-detail-head">
        <div className="cc-pavatar" style={{ width: 40, height: 40, fontSize: 15, background: "var(--cc-accent)" }}>{c.name[0]}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="ob-dr-detail-name">{c.name}</div>
          <div className="ob-dr-detail-meta"><span className="ob-region">{c.region}</span> · <TypeChip type={c.type} /></div>
        </div>
        <ClockChip day={c.day} due={c.due} />
      </div>

      <div className="ob-dr-detail-body">
        {c.type === "Export" && <ExportDetail c={c} pushToast={pushToast} onResend={() => pushToast("Secure link resent · single-notify · logged")} />}
        {c.type === "Deletion" && <DeletionDetail c={c} setCase={setCase} founder={founder} pushToast={pushToast} onClose={() => setCloseSheet(true)} />}
        {c.type === "Rectification" && <RectificationDetail c={c} setCase={setCase} founder={founder} pushToast={pushToast} />}
      </div>

      {/* the full trail */}
      <div className="ob-trail">
        <div className="ob-trail-head">Case trail</div>
        {(c.trail || []).map((t, i) => (
          <div key={i} className="ob-trail-row">
            <span className="ob-trail-dot" />
            <span className="ob-trail-text"><b>{t.who}</b> {t.what}</span>
            <span className="ob-trail-at">{t.at}</span>
          </div>
        ))}
        {c.sealed && (
          <div className="ob-trail-row fresh">
            <span className="ob-trail-dot" style={{ background: "var(--cc-ok)" }} />
            <span className="ob-trail-text"><b>{fName(c.sealedBy)}</b> {c.type === "Deletion" ? "verified and sealed the deletion" : "applied the correction"}</span>
            <span className="ob-trail-at">just now</span>
          </div>
        )}
      </div>

      {closeSheet && (
        <ReasonSheet icon="check" title="Verify & seal this deletion?"
          body="Every collection has resolved. Sealing writes the final verification — the case can't reopen."
          confirmLabel="Seal the case" minLen={4}
          onClose={() => setCloseSheet(false)}
          onConfirm={() => { setCase((cur) => ({ ...cur, sealed: true, sealedBy: founder, state: "Sealed" })); pushToast(`Deletion verified · executed by ${fName(founder)} · case sealed`); setCloseSheet(false); }} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
function DataRights({ onNavigate, pushToast, founder }) {
  const [cases, setCases] = useState(GDPR_CASES.map((c) => ({ ...c })));
  const [selId, setSelId] = useState(GDPR_CASES[0].id);
  const sel = cases.find((c) => c.id === selId);
  const setCase = (updater) => setCases((cs) => cs.map((c) => c.id === selId ? updater(c) : c));

  const open = cases.filter((c) => !c.sealed);
  const oldest = Math.max(...open.map((c) => c.day), 0);
  const summary = open.length ? `${open.length} open · oldest at day ${oldest}` : "No open requests · all resolved";

  return (
    <div className="cc-page ob-page cc-rise">
      <PageHead title="Data rights" subtitle={summary}
        crumbs={[{ label: "Operations" }, { label: "Data rights" }]} onNavigate={onNavigate} />

      <div className="ob-rights-grid">
        {/* case list */}
        <div className="ob-caselist">
          {cases.map((c) => {
            const st = caseState(c);
            return (
              <button key={c.id} className={"ob-caserow" + (c.id === selId ? " on" : "") + (c.sealed ? " sealed" : "")} onClick={() => setSelId(c.id)}>
                <div className="ob-caserow-top">
                  <span className="ob-caserow-name">{c.name}</span>
                  <span className="ob-region">{c.region}</span>
                </div>
                <div className="ob-caserow-mid">
                  <TypeChip type={c.type} />
                  {c.sealed
                    ? <span className="ob-chip" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-ok)" }}><Icon name="check" size={11} />Sealed</span>
                    : <ClockChip day={c.day} due={c.due} />}
                </div>
                <div className="ob-caserow-foot">
                  <StateChip state={c.sealed ? "ok" : st}>{c.sealed ? "Sealed" : c.state}</StateChip>
                  <span className="ob-assignee"><span className="cc-pavatar" style={{ width: 18, height: 18, fontSize: 9, background: CCData.FOUNDERS[c.assignee]?.colour }}>{fName(c.assignee)[0]}</span>{fName(c.assignee)}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* detail */}
        {sel && <CaseDetail c={sel} setCase={setCase} founder={founder} pushToast={pushToast} />}
      </div>
    </div>
  );
}

window.CCDataRights = { DataRights };
