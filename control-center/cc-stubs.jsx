/* global React, Icon, CCData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — destinations + dangerous-action flow
// • Stub: a lightweight, believable landing for any worklist route.
// • RetryPayoutModal: confirm + 2FA re-auth + audit-write discipline
//   on a destructive money action (per the brief).
// • Toast: transient confirmation.
// ════════════════════════════════════════════════════════════════
const { useState, useRef, useEffect } = React;
const { ROUTE_TITLES, navOwnerOf } = CCData;

// ─────────────────────────────────────────────────────────────
// Heelar / external "switch away" screen
// ─────────────────────────────────────────────────────────────
function ExternalLanding({ route, onBack }) {
  const isHeelar = route === "__heelar";
  const title = isHeelar ? "The Heelar app" : (ROUTE_TITLES[route.replace("__ext:", "")] || "External area");
  const body = isHeelar
    ? "You'd leave the Control Centre and land in the consumer Heelar app — the same place clients and practitioners use."
    : "This area is managed in the existing system and isn't being rebuilt in the Control Centre. You'd be handed off to it here.";
  return (
    <div className="cc-page cc-rise" style={{ maxWidth: 620 }}>
      <button className="cc-btn ghost sm" onClick={onBack} style={{ marginBottom: 22 }}>
        <Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> Back to Control Centre
      </button>
      <div className="cc-card" style={{ padding: 30, textAlign: "center" }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, margin: "0 auto 16px", display: "grid", placeItems: "center", background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>
          <Icon name="swap" size={24} />
        </div>
        <h2 style={{ fontFamily: "'Poppins',sans-serif", fontSize: 19, fontWeight: 600, margin: "0 0 8px", color: "var(--cc-text)" }}>{title}</h2>
        <p style={{ fontSize: 13.5, color: "var(--cc-text-3)", lineHeight: 1.55, margin: "0 auto", maxWidth: 380 }}>{body}</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Generic destination stub (enough to feel the flow)
// ─────────────────────────────────────────────────────────────
const STUB_ROWS = {
  "financial/payouts": {
    cols: ["Practitioner", "Owed", "Status"],
    rows: [
      ["Maya Okonkwo", "£1,840", { t: "Transfer failed", warn: true }],
      ["Daniel Reyes", "£1,205", { t: "Transfer failed", warn: true }],
      ["Aisha Bello", "£940", { t: "Transfer failed", warn: true }],
      ["Tomás Lind", "£2,310", { t: "Scheduled Fri", warn: false }],
      ["Grace Liu", "£1,615", { t: "Scheduled Fri", warn: false }],
    ],
  },
  "practitioners/insurance": {
    cols: ["Practitioner", "Document", "Expiry"],
    rows: [
      ["Maya Okonkwo", "Liability cover", { t: "Lapsed", warn: true }],
      ["Jon Park", "Liability cover", { t: "in 3 days", warn: true }],
      ["Sara Vance", "Professional indemnity", { t: "in 4 days", warn: true }],
      ["Leo Marsh", "Liability cover", { t: "in 5 days", warn: true }],
      ["Nadia Rahman", "Liability cover", { t: "62 days", warn: false }],
    ],
  },
  "content/flagged": {
    cols: ["Content", "Type", "Reports"],
    rows: [
      ["'Breathwork for sleep'", "Session", { t: "3 reports", warn: true }],
      ["'On grief' — blog", "Blog", { t: "2 reports", warn: true }],
      ["'Cold exposure 101'", "Workshop", { t: "1 report", warn: false }],
      ["'Morning pages'", "Session", { t: "1 report", warn: false }],
    ],
  },
  "practitioners/onboarding": {
    cols: ["Applicant", "Stage", "Waiting"],
    rows: [
      ["Priya Anand", "Interview", { t: "2 days", warn: false }],
      ["Marcus Webb", "Interview", { t: "2 days", warn: false }],
      ["Elena Costa", "Interview", { t: "3 days", warn: true }],
      ["Sam Okafor", "Interview", { t: "1 day", warn: false }],
    ],
  },
  "bazaar/cobrand": {
    cols: ["Practitioner", "Product", "Margin"],
    rows: [
      ["Aisha Bello", "Sound bowl set", { t: "Review", warn: false }],
      ["Tomás Lind", "Breath candle", { t: "Review", warn: false }],
      ["Grace Liu", "Tea blend", { t: "Margin low", warn: true }],
      ["Jon Park", "Journal", { t: "Review", warn: false }],
      ["Sara Vance", "Oil roller", { t: "Review", warn: false }],
    ],
  },
  "comms/sequences": {
    cols: ["Sequence", "Sent 24h", "Health"],
    rows: [
      ["New-client welcome", "1,240", { t: "12% bounce", warn: true }],
      ["Session reminder", "6,810", { t: "Healthy", warn: false }],
      ["Re-engagement", "2,100", { t: "Healthy", warn: false }],
      ["H+ renewal", "880", { t: "Healthy", warn: false }],
    ],
  },
  "settings/security": {
    cols: ["Staff member", "Role", "2FA"],
    rows: [
      ["Operations bot", "Editor", { t: "Not set", warn: true }],
      ["Liam Carter", "Finance", { t: "Not set", warn: true }],
      ["Aryan", "Owner", { t: "Enabled", warn: false }],
      ["Niki", "Owner", { t: "Enabled", warn: false }],
      ["Rajiv", "Owner", { t: "Enabled", warn: false }],
    ],
  },
  "settings/compliance": {
    cols: ["Request", "Type", "Due"],
    rows: [
      ["Erasure · client #4821", "Right to erasure", { t: "in 6 days", warn: true }],
      ["Erasure · client #4790", "Right to erasure", { t: "in 14 days", warn: true }],
      ["Data export · client #4655", "Access request", { t: "in 21 days", warn: false }],
    ],
  },
  "groups": {
    cols: ["Reported post", "Circle", "Reports"],
    rows: [
      ["'Stop doing this…'", "Anxiety & calm", { t: "3 reports", warn: true }],
      ["Link to off-platform", "Grief circle", { t: "1 report", warn: false }],
      ["Spam — repeated", "Sleep support", { t: "Auto-held", warn: true }],
    ],
  },
};

function Stub({ route, onBack, onNavigate }) {
  const clean = route.replace("__ext:", "");
  const title = ROUTE_TITLES[clean] || "Section";
  const owner = navOwnerOf(clean) || "";
  const data = STUB_ROWS[clean];

  return (
    <div className="cc-page cc-rise">
      <div className="cc-crumb">
        <button onClick={() => onNavigate("dashboard")}>Control Centre</button>
        <span className="sep">/</span>
        <span className="cur">{title}</span>
      </div>

      <div className="cc-greet-row" style={{ marginBottom: 18 }}>
        <div className="cc-greet">
          <h1 style={{ fontSize: 22 }}>{title}</h1>
        </div>
        <button className="cc-btn sm" onClick={onBack}>
          <Icon name="arrowRight" size={14} style={{ transform: "rotate(180deg)" }} /> Back to worklist
        </button>
      </div>

      <div className="cc-stub-banner">
        <Icon name="bolt" size={16} />
        You followed a worklist item here. This is a preview of where the action lands — the full screen lives in the next build phase.
      </div>

      {data ? (
        <div className="cc-table">
          <div className="cc-trow cc-thead">
            {data.cols.map((c, i) => (
              <span key={c} className="cc-th" style={{ flex: i === 0 ? 2 : 1, textAlign: i === data.cols.length - 1 ? "right" : "left" }}>{c}</span>
            ))}
          </div>
          {data.rows.map((r, ri) => (
            <div key={ri} className="cc-trow">
              {r.map((cell, ci) => {
                const isStatus = typeof cell === "object";
                return (
                  <span key={ci} style={{ flex: ci === 0 ? 2 : 1, textAlign: ci === r.length - 1 ? "right" : "left",
                    fontSize: 13, fontWeight: ci === 0 ? 600 : 500,
                    color: isStatus ? (cell.warn ? "var(--cc-amber)" : "var(--cc-text-3)") : ci === 0 ? "var(--cc-text)" : "var(--cc-text-2)",
                    fontFamily: "'Inter',sans-serif" }}>
                    {isStatus ? cell.t : cell}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="cc-card" style={{ padding: 30, textAlign: "center", color: "var(--cc-text-3)", fontSize: 13 }}>
          The <b style={{ color: "var(--cc-text)" }}>{title}</b> workspace would render here.
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Retry payout — confirm + 2FA + audit-write
// ─────────────────────────────────────────────────────────────
function RetryPayoutModal({ founder, onClose, onConfirmed }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [busy, setBusy] = useState(false);
  const refs = useRef([]);
  const filled = code.every((c) => c !== "");

  useEffect(() => { refs.current[0]?.focus(); }, []);

  const setDigit = (i, val) => {
    const v = val.replace(/\D/g, "").slice(-1);
    setCode((c) => { const n = [...c]; n[i] = v; return n; });
    if (v && i < 5) refs.current[i + 1]?.focus();
  };
  const onKey = (i, e) => {
    if (e.key === "Backspace" && !code[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const confirm = () => {
    if (!filled || busy) return;
    setBusy(true);
    setTimeout(() => onConfirmed(), 650); // simulate the write
  };

  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal" role="dialog" aria-modal="true">
        <div className="cc-modal-head">
          <div className="cc-modal-icon"><Icon name="payout" size={20} /></div>
          <div>
            <h2>Retry 3 failed payouts</h2>
            <p>Moving money is irreversible once it clears. Confirm the details, then re-authenticate.</p>
          </div>
        </div>

        <div className="cc-modal-body">
          <div className="cc-kv"><span className="cc-kv-k">Practitioners</span><span className="cc-kv-v">3</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Total amount</span><span className="cc-kv-v">£3,985.00</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Last failure</span><span className="cc-kv-v amber">Account restricted ×1 · balance ×2</span></div>
          <div className="cc-kv"><span className="cc-kv-k">Destination</span><span className="cc-kv-v">Stripe Connect</span></div>

          <div className="cc-2fa-label"><Icon name="lock" size={14} color="var(--cc-text-3)" /> Enter your 6-digit authenticator code</div>
          <div className="cc-otp">
            {code.map((c, i) => (
              <input key={i} ref={(el) => (refs.current[i] = el)} value={c} className={c ? "filled" : ""}
                inputMode="numeric" maxLength={1}
                onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => onKey(i, e)} />
            ))}
          </div>

          <div className="cc-audit-note">
            <Icon name="doc" size={15} />
            This action is logged to the audit trail — who, when, amount and your IP — and can't be deleted.
          </div>
        </div>

        <div className="cc-modal-foot">
          <button className="cc-btn ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button className={"cc-btn danger" + (filled && !busy ? "" : "")} onClick={confirm}
            disabled={!filled || busy} style={{ opacity: filled && !busy ? 1 : .5 }}>
            {busy ? "Authorising…" : <>Confirm & retry <Icon name="check" size={15} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Toast
// ─────────────────────────────────────────────────────────────
function Toast({ toasts }) {
  return (
    <div className="cc-toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className="cc-toast">
          <span className="tic"><Icon name="check" size={13} /></span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

window.CCStubs = { Stub, ExternalLanding, RetryPayoutModal, Toast };
