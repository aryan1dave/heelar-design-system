/* global React, Icon, CCData, ReactDOM */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — OPS BOARD · shared kit
// StatusDot · StateChip · Basis · Sparkline · ClockChip · SidePanel
// (right-drawer on desktop, bottom-sheet on mobile) · founder helpers.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useRef } = React;
const obPortal = (node) => ReactDOM.createPortal(node, document.body);

// founder id → first name (Aryan / Niki / Rajiv)
const fName = (id) => (CCData.FOUNDERS[id]?.first) || id;
const fFull = (id) => (CCData.FOUNDERS[id]?.name) || id;

// persisted-per-admin little state
const obLoad = (k, d) => { try { const v = JSON.parse(localStorage.getItem("heelar-ob:" + k)); return v ?? d; } catch { return d; } };
const obSave = (k, v) => { try { localStorage.setItem("heelar-ob:" + k, JSON.stringify(v)); } catch {} };

// ── status colour map ──
const STATE_TONE = {
  ok:   { dot: "var(--cc-ok)",    fg: "var(--cc-ok)",    soft: "var(--cc-accent-soft)" },
  attn: { dot: "var(--cc-amber)", fg: "var(--cc-amber)", soft: "var(--cc-amber-soft)" },
  crit: { dot: "var(--ob-deep)",  fg: "var(--ob-deep)",  soft: "var(--ob-deep-soft)" },
};

function StatusDot({ state, size = 9, breathe }) {
  const t = STATE_TONE[state] || STATE_TONE.ok;
  return <span className={"ob-dot" + (breathe && state === "ok" ? " cc-breathe" : "")}
    style={{ width: size, height: size, background: t.dot }} />;
}

// a state chip (pill) — sage / amber / deep-warning
function StateChip({ state, children }) {
  const t = STATE_TONE[state] || STATE_TONE.ok;
  return <span className="ob-chip" style={{ background: t.soft, color: t.fg }}>
    <StatusDot state={state} size={6} />{children}
  </span>;
}

// the basis line — small muted arithmetic, never a bare alarm
function Basis({ children, tone }) {
  return <span className="ob-basis" style={tone ? { color: tone } : null}>{children}</span>;
}

// tiny sparkline (line + soft fill)
function Sparkline({ data, color = "var(--cc-accent)", w = 76, h = 24, rising }) {
  if (!data || !data.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const span = max - min || 1;
  const stepX = w / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, h - 3 - ((v - min) / span) * (h - 6)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L${w} ${h} L0 ${h} Z`;
  const c = rising ? "var(--cc-amber)" : color;
  const gid = "obg" + Math.round(data[0] * 97 + data.length);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c} stopOpacity="0.22" /><stop offset="1" stopColor={c} stopOpacity="0" />
      </linearGradient></defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2.1" fill={c} />
    </svg>
  );
}

// statutory clock chip — quiet / amber (day 21+) / deep-warning (day 26+)
function ClockChip({ day, total = 30, due }) {
  const state = day >= 26 ? "crit" : day >= 21 ? "attn" : "ok";
  const t = STATE_TONE[state];
  let label;
  if (state === "crit") label = `Day ${day} · ${due || "statutory breach"}`;
  else if (state === "attn") label = `Day ${day} of ${total}${due ? " · " + due : ""}`;
  else label = `Day ${day} of ${total}`;
  return (
    <span className="ob-clock" style={{ color: t.fg, background: state === "ok" ? "transparent" : t.soft, border: state === "ok" ? "1px solid var(--cc-border)" : "1px solid transparent" }}>
      <Icon name={state === "crit" ? "alert" : "clock"} size={12} />{label}
    </span>
  );
}

// ── SidePanel: right drawer (desktop) / bottom sheet (mobile) ──
function SidePanel({ title, sub, onClose, foot, children, wide }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return obPortal(
    <div className="ob-sheet-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={"ob-sheet" + (wide ? " wide" : "")} role="dialog" aria-modal="true">
        <div className="ob-sheet-grab" />
        <div className="ob-sheet-head">
          <div style={{ minWidth: 0 }}>
            <h2>{title}</h2>
            {sub && <p>{sub}</p>}
          </div>
          <button className="cc-iconbtn" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        <div className="ob-sheet-body">{children}</div>
        {foot && <div className="ob-sheet-foot">{foot}</div>}
      </div>
    </div>
  );
}

// confirm sheet with a required Reason field (reused across actions)
function ReasonSheet({ icon, title, body, deepWarn, confirmLabel, confirmIcon, onConfirm, onClose, extra, minLen = 4 }) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const ok = reason.trim().length >= minLen;
  const go = () => { if (!ok || busy) return; setBusy(true); setTimeout(() => onConfirm(reason.trim()), 480); };
  return obPortal(
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal" role="dialog" aria-modal="true">
        <div className="cc-modal-head">
          <div className="cc-modal-icon" style={deepWarn ? { background: "var(--ob-deep-soft)", color: "var(--ob-deep)" } : null}><Icon name={icon || "alert"} size={20} /></div>
          <div><h2>{title}</h2><p>{body}</p></div>
        </div>
        <div className="cc-modal-body">
          {extra}
          <div className="cc-2fa-label">Reason <span style={{ color: "var(--cc-amber)", fontWeight: 600 }}>(required)</span></div>
          <textarea className="cc-textarea" value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
            placeholder="Recorded on the audit trail with your name and the time…" autoFocus />
          <div className="cc-audit-note"><Icon name="doc" size={15} />Written to the audit trail — who, when, and the reason.</div>
        </div>
        <div className="cc-modal-foot">
          <button className="cc-btn ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button className={"cc-btn " + (deepWarn ? "danger" : "primary")} onClick={go} disabled={!ok || busy} style={{ opacity: ok && !busy ? 1 : .5 }}>
            {busy ? "Working…" : <>{confirmLabel || "Confirm"} {confirmIcon !== false && <Icon name={confirmIcon || "check"} size={15} />}</>}
          </button>
        </div>
      </div>
    </div>
  );
}

window.CCOpsKit = { fName, fFull, obLoad, obSave, STATE_TONE, StatusDot, StateChip, Basis, Sparkline, ClockChip, SidePanel, ReasonSheet };
