/* global React, Icon, CCPracUI, CCCommsData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — NOTIFICATIONS
// Matches the codebase: bell popover (badge, Recent 5 / Earlier,
// mark one/all, click → mark read + route, "View all"), the full
// notifications page, and the Notification Engine
// (settings/notifications: config rows, suppression rules, crons).
// ════════════════════════════════════════════════════════════════
const { useState, useMemo } = React;
const { PageHead } = CCPracUI;
const ND = CCCommsData;

// ─── shared row ───
function NotifItem({ n, onOpen, compact }) {
  const [glyph, bg, tone] = ND.commsNotifIcon(n.type);
  return (
    <button className={"cn-item" + (n.isRead ? "" : " unread")} onClick={() => onOpen(n)}>
      <span className="cn-ico" style={{ background: bg, color: tone }}>{glyph}</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }}>{n.title}</span>
        <span style={{ display: "block", fontSize: 11.5, color: "var(--cc-text-3)", lineHeight: 1.45, marginTop: 1, ...(compact ? { overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" } : {}) }}>{n.message}</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 10.5, color: "var(--cc-text-4)", marginTop: 3 }}><Icon name="clock" size={10} />{n.ago}</span>
      </span>
      {!n.isRead && <span className="cn-dot" />}
    </button>
  );
}

// ─── bell + popover (topbar) ───
function NotifBell({ notifs, setNotifs, onNavigate }) {
  const [open, setOpen] = useState(false);
  const unread = notifs.filter((n) => !n.isRead).length;
  const openOne = (n) => {
    setNotifs((p) => p.map((x) => x.id === n.id ? { ...x, isRead: true } : x));
    setOpen(false); onNavigate(n.route);
  };
  return (
    <div style={{ position: "relative" }}>
      <button className="cc-iconbtn" title="Notifications" onClick={() => setOpen((o) => !o)}>
        <Icon name="bell" size={19} />
        {unread > 0 && <span className="cn-badge">{unread}</span>}
      </button>
      {open && (
        <div className="cn-pop" onMouseLeave={() => setOpen(false)}>
          <div style={{ display: "flex", alignItems: "center", padding: "14px 16px 10px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif" }}>Notifications</div>
              <div style={{ fontSize: 11.5, color: "var(--cc-text-3)" }}>{unread > 0 ? `You have ${unread} unread` : "All caught up"}</div>
            </div>
            {unread > 0 && <button className="cc-iconbtn" style={{ width: 30, height: 30, color: "var(--cc-accent)" }} title="Mark all as read" onClick={() => setNotifs((p) => p.map((x) => ({ ...x, isRead: true })))}><Icon name="check" size={15} /></button>}
          </div>
          <div style={{ maxHeight: 360, overflowY: "auto", borderTop: "1px dashed var(--cc-border)" }}>
            <div className="cn-sub">Recent</div>
            {notifs.slice(0, 5).map((n) => <NotifItem key={n.id} n={n} onOpen={openOne} compact />)}
            {notifs.length > 5 && <div className="cn-sub">Earlier</div>}
            {notifs.slice(5).map((n) => <NotifItem key={n.id} n={n} onOpen={openOne} compact />)}
          </div>
          <div style={{ borderTop: "1px dashed var(--cc-border)", padding: 7 }}>
            <button className="cc-btn ghost sm" style={{ width: "100%", color: "var(--cc-accent)" }} onClick={() => { setOpen(false); onNavigate("notifications"); }}>View all notifications</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── full page ───
function NotificationsPage({ notifs, setNotifs, onNavigate }) {
  const [filter, setFilter] = useState("all");
  const unread = notifs.filter((n) => !n.isRead).length;
  const rows = notifs.filter((n) => filter === "all" || !n.isRead);
  const openOne = (n) => { setNotifs((p) => p.map((x) => x.id === n.id ? { ...x, isRead: true } : x)); onNavigate(n.route); };
  return (
    <div className="cc-page cc-rise">
      <PageHead title="Notifications" subtitle={unread ? `${unread} unread of ${notifs.length}` : "All caught up"}
        crumbs={[{ label: "Operations" }, { label: "Notifications" }]} onNavigate={onNavigate}
        actions={<>
          <div className="cc-period">{[["all", "All"], ["unread", "Unread"]].map(([k, l]) => <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>)}</div>
          {unread > 0 && <button className="cc-btn sm" onClick={() => setNotifs((p) => p.map((x) => ({ ...x, isRead: true })))}><Icon name="check" size={14} /> Mark all read</button>}
        </>} />
      <div className="cc-card" style={{ padding: 0, maxWidth: 720 }}>
        {rows.length === 0 ? <div style={{ padding: 32, textAlign: "center", fontSize: 13, color: "var(--cc-text-3)" }}>Nothing unread — the bell is quiet.</div>
          : rows.map((n) => <NotifItem key={n.id} n={n} onOpen={openOne} />)}
      </div>
      <p className="cc-privacy-note" style={{ maxWidth: 720, marginTop: 12 }}>Every notification routes to the room that owns the work — this list is a doorway, never a destination. Delivery itself is configured in the notification engine.</p>
    </div>
  );
}

// ─── the engine (settings/notifications) ───
function NotificationEngine({ onNavigate, pushToast }) {
  const [notifs, setNotifs] = useState(ND.ENGINE_NOTIFS);
  const [rules, setRules] = useState(ND.ENGINE_RULES);
  const [expanded, setExpanded] = useState(null);
  const active = notifs.filter((n) => n.active).length;
  const seqs = notifs.filter((n) => n.sequence).length;

  const grouped = useMemo(() => {
    const g = {};
    notifs.forEach((n) => { (g[n.category] = g[n.category] || []).push(n); });
    return g;
  }, [notifs]);

  const Chan = ({ ch }) => <span className={"cn-chan " + ch.replace("-", "")}>{ch}</span>;

  return (
    <div className="cc-page cc-rise">
      <PageHead title="Notification engine" subtitle="Every email, push and in-app message the platform sends — sequences, rules and the clockwork behind them"
        crumbs={[{ label: "Settings" }, { label: "Notification engine" }]} onNavigate={onNavigate} />

      <div className="cc-statband" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        {[["Notifications", notifs.length], ["Active", active], ["Sequences", seqs], ["Suppression rules", rules.length]].map(([l, v]) => (
          <div key={l} className="cc-stat"><div className="cc-stat-label">{l}</div><div className="cc-stat-val">{v}</div></div>
        ))}
      </div>

      {/* suppression rules */}
      <div className="cc-card" style={{ marginBottom: 14 }}>
        <div className="cc-card-head"><span className="cc-card-title">Global suppression rules</span><span className="cc-listrow-s">override individual settings — restraint is a feature</span></div>
        {rules.map((r) => (
          <div key={r.id} className="cc-listrow" style={{ padding: "9px 0" }}>
            <button className={"cc-toggle sm" + (r.active ? " on" : "")} onClick={() => { setRules((p) => p.map((x) => x.id === r.id ? { ...x, active: !x.active } : x)); pushToast(r.active ? "Rule disabled" : "Rule enabled"); }}><span className="cc-toggle-knob" /></button>
            <span style={{ marginLeft: 10, fontSize: 12.5, color: "var(--cc-text-2)" }}><b style={{ color: "var(--cc-text)", fontWeight: 600 }}>{r.name}</b> — {r.desc}</span>
          </div>
        ))}
      </div>

      {/* cron jobs */}
      <div className="cc-card" style={{ marginBottom: 6 }}>
        <div className="cc-card-head"><span className="cc-card-title">Scheduled jobs</span><span className="cc-listrow-s">defined in code — not editable here</span></div>
        <p style={{ fontSize: 11.5, color: "var(--cc-text-3)", margin: "0 0 12px", lineHeight: 1.5 }}>These run on a clock, check conditions, and fire when criteria are met. Event-driven notifications (booking confirmations, payout receipts) fire instantly off webhooks — no cron needed.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ND.ENGINE_CRONS.map((c) => (
            <div key={c.name} className="cn-cron">
              <span className="cc-roster-dot" style={{ background: c.active ? "var(--cc-ok)" : "var(--cc-border-2)" }} />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 11, fontWeight: 600, color: "var(--cc-text)" }}>{c.name}</span>
                <span style={{ display: "inline-flex", gap: 6, alignItems: "center", marginTop: 2 }}>
                  <code className="cn-expr">{c.expr}</code><span style={{ fontSize: 10, color: "var(--cc-text-4)" }}>{c.next}</span>
                </span>
              </span>
              <span className="cc-pill sm" style={{ background: c.cat === "financial" ? "var(--cc-workshop-soft)" : c.cat === "analytics" ? "var(--cc-accent-soft)" : "var(--cc-course-soft)", color: c.cat === "financial" ? "var(--cc-workshop)" : c.cat === "analytics" ? "var(--cc-ok)" : "var(--cc-course)" }}>{c.cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* grouped notification list */}
      {Object.keys(ND.ENGINE_CATS).filter((c) => grouped[c]?.length).map((cat) => (
        <div key={cat}>
          <div className="cc-group-label" style={{ marginTop: 18 }}><Icon name={ND.ENGINE_CATS[cat].icon} size={13} color={ND.ENGINE_CATS[cat].tone} /> {ND.ENGINE_CATS[cat].label}</div>
          {grouped[cat].map((n) => (
            <div key={n.key} className="cc-card" style={{ padding: 0, marginBottom: 8, opacity: n.active ? 1 : .6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", cursor: "pointer", flexWrap: "wrap" }} onClick={() => setExpanded(expanded === n.key ? null : n.key)}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--cc-text)" }}>{n.name}</div>
                  <code className="cn-expr" style={{ marginTop: 2, display: "inline-block" }}>{n.trigger}</code>
                </div>
                <span style={{ display: "inline-flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
                  {n.sequence && <span className="cn-seq">{n.sequence}-step sequence</span>}
                  {n.channels.map((ch) => <Chan key={ch} ch={ch} />)}
                  <span className="cc-pill sm" style={{ background: n.active ? "var(--cc-accent-soft)" : "var(--cc-surface-3)", color: n.active ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{n.active ? "Active" : "Paused"}</span>
                </span>
                <button className="cc-btn ghost sm" style={n.active ? { color: "var(--cc-amber)" } : { color: "var(--cc-accent)" }} onClick={(e) => { e.stopPropagation(); setNotifs((p) => p.map((x) => x.key === n.key ? { ...x, active: !x.active } : x)); pushToast(n.active ? "Notification paused" : "Notification activated"); }}>{n.active ? "Pause" : "Activate"}</button>
              </div>
              {expanded === n.key && (
                <div style={{ padding: "0 16px 14px", borderTop: "1px solid var(--cc-border)" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 12 }}>
                    {[["Trigger", n.trigger], ["Channels", n.channels.join(", ")], ["Category", cat]].map(([k, v]) => (
                      <div key={k} style={{ background: "var(--cc-surface-2)", borderRadius: 9, padding: "9px 12px" }}>
                        <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".05em", color: "var(--cc-text-4)", marginBottom: 3 }}>{k}</div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--cc-text)" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {n.desc && <p style={{ fontSize: 12, color: "var(--cc-text-3)", lineHeight: 1.55, margin: "10px 0 0" }}>{n.desc}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
      <p style={{ fontSize: 11.5, color: "var(--cc-text-4)", padding: "12px 0" }}>Notification engine · {notifs.length} notifications · {active} active · {seqs} sequences · {rules.filter((r) => r.active).length} suppression rules on</p>
    </div>
  );
}

window.CCNotifs = { NotifBell, NotificationsPage, NotificationEngine };
