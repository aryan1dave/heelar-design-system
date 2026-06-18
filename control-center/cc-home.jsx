/* global React, Icon, CCData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — HOME (worklist-first)
// Section A worklist (protagonist) · Section B pulse (calm, now with
// revenue sparkline + Stripe Connect status) · Section C quick routes ·
// Section D personalization (pin + drag + worklist/vitals-first flip).
// States: busy · all-caught-up · loading skeletons · partial-summary error.
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useRef } = React;
const { FOUNDERS, AREAS, WORKLIST, VITALS, HEALTH, CONNECT, TREND, QUICK } = CCData;

const SEV = {
  critical:  { label: "Critical",        tone: "var(--cc-amber)",  stripe: "var(--cc-amber)" },
  attention: { label: "Needs attention", tone: "var(--cc-warn)",   stripe: "var(--cc-warn)" },
  watch:     { label: "Keep an eye",     tone: "var(--cc-text-3)", stripe: "var(--cc-border-2)" },
};

// ─────────────────────────────────────────────────────────────
// Small parts
// ─────────────────────────────────────────────────────────────
function Sparkline({ data, unit }) {
  const max = Math.max(...data);
  return (
    <div className="cc-spark" title={`Latest: ${unit}${data[data.length - 1]}`}>
      {data.map((v, i) => (
        <span key={i} className={"cc-spark-bar" + (i === data.length - 1 ? " last" : "")}
          style={{ height: `${Math.max(8, (v / max) * 100)}%` }} />
      ))}
    </div>
  );
}

function ConnectStatus({ onNavigate }) {
  const total = CONNECT.active + CONNECT.pending + CONNECT.restricted;
  const seg = [
    { k: "Active", v: CONNECT.active, c: "var(--cc-ok)" },
    { k: "Pending", v: CONNECT.pending, c: "var(--cc-warn)" },
    { k: "Restricted", v: CONNECT.restricted, c: "var(--cc-amber)" },
  ];
  return (
    <div className="cc-connect" onClick={() => onNavigate("financial/payouts")}>
      <div className="cc-connect-head">
        <span>Stripe Connect</span>
        <span className="cc-connect-total">{total} accounts</span>
      </div>
      <div className="cc-connect-bar">
        {seg.map((s) => <span key={s.k} style={{ flex: s.v, background: s.c }} />)}
      </div>
      <div className="cc-connect-legend">
        {seg.map((s) => (
          <span key={s.k}><span className="cc-connect-dot" style={{ background: s.c }} />{s.k} {s.v}</span>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Worklist row
// ─────────────────────────────────────────────────────────────
function WorklistRow({ item, founder, pinned, onPin, onAction, onNavigate,
  onDragStart, onDragOver, onDrop, dragging, dropTarget }) {
  const area = AREAS[item.area];
  const forYou = FOUNDERS[founder].primary.includes(item.area);
  const sev = SEV[item.severity];

  return (
    <div
      className={"cc-wl" + (dragging ? " dragging" : "") + (dropTarget ? " drop-target" : "")}
      draggable
      onDragStart={(e) => onDragStart(e, item.id)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(item.id); }}
      onDrop={(e) => { e.preventDefault(); onDrop(item.id); }}
    >
      <div className="cc-wl-stripe" style={{ background: sev.stripe }} />
      <div className="cc-wl-grip" title="Drag to reorder"><Icon name="grip" size={16} /></div>
      <div className="cc-wl-ico"><Icon name={area.icon} size={19} color={area.tone} /></div>
      <div className="cc-wl-body">
        <div className="cc-wl-top">
          <span className="cc-wl-title">{item.title}</span>
          <span className="cc-wl-area" style={{ background: area.soft, color: area.tone }}>{area.label}</span>
          {forYou && <span className="cc-wl-foryou"><Icon name="star2" size={11} fill="currentColor" color="currentColor" /> Your focus</span>}
        </div>
        <div className="cc-wl-detail">{item.detail}</div>
        <div className="cc-wl-meta">
          <span className="cc-wl-count">{item.count}</span>
          {item.age !== "—" && <span><Icon name="clock" size={12} /> {item.age}</span>}
        </div>
      </div>
      <div className="cc-wl-actions">
        <button className={"cc-wl-pin" + (pinned ? " pinned" : "")} title={pinned ? "Unpin" : "Pin to top"} onClick={() => onPin(item.id)}>
          <Icon name="pin" size={16} fill={pinned ? "currentColor" : "none"} />
        </button>
        <button
          className={"cc-btn sm " + (item.severity === "critical" ? "danger" : forYou ? "primary" : "")}
          onClick={() => onAction(item)}
        >
          {item.action.label} {item.action.kind !== "retry-payout" && <Icon name="arrowRight" size={14} />}
        </button>
      </div>
    </div>
  );
}

function WorklistSkeleton() {
  return (
    <div>
      <div className="cc-skel" style={{ height: 14, width: 120, margin: "4px 2px 12px" }} />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="cc-wl" style={{ padding: "16px 14px", gap: 14 }}>
          <div className="cc-skel" style={{ width: 22, height: 22, borderRadius: 7 }} />
          <div style={{ flex: 1 }}>
            <div className="cc-skel" style={{ height: 13, width: `${50 + i * 8}%`, marginBottom: 8 }} />
            <div className="cc-skel" style={{ height: 11, width: "80%" }} />
          </div>
          <div className="cc-skel" style={{ width: 96, height: 30, borderRadius: 8 }} />
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Worklist (grouped by severity, founder-aware)
// ─────────────────────────────────────────────────────────────
function Worklist({ founder, calm, pins, order, onPin, onReorder, onAction, onNavigate, layout, onFlipLayout }) {
  const [scope, setScope] = useState("focus");
  const [drag, setDrag] = useState({ id: null, over: null });
  const f = FOUNDERS[founder];

  const ordered = useMemo(() => {
    const idx = (id) => { const i = order.indexOf(id); return i === -1 ? 999 : i; };
    return [...WORKLIST].sort((a, b) => idx(a.id) - idx(b.id));
  }, [order]);

  const isFocus = (it) => it.owners.includes(founder);
  const sevOrder = ["critical", "attention", "watch"];
  const visible = calm ? [] : (scope === "focus" ? ordered.filter(isFocus) : ordered);
  const rest = calm ? [] : (scope === "focus" ? ordered.filter((it) => !isFocus(it)) : []);

  const groupBySev = (list) => sevOrder.map((s) => ({
    sev: s,
    items: list.filter((it) => it.severity === s)
      .sort((a, b) => (pins.includes(b.id) ? 1 : 0) - (pins.includes(a.id) ? 1 : 0)),
  })).filter((g) => g.items.length);

  const groups = groupBySev(visible);
  const total = visible.length;

  const handleDrop = (targetId) => {
    if (drag.id && drag.id !== targetId) onReorder(drag.id, targetId);
    setDrag({ id: null, over: null });
  };

  return (
    <section>
      <div className="cc-worklist-head">
        <div className="cc-worklist-title">
          <Icon name="list" size={18} color="var(--cc-text-2)" />
          Your worklist
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="cc-seg">
            <button className={scope === "focus" ? "on" : ""} onClick={() => setScope("focus")}>For {f.first}</button>
            <button className={scope === "all" ? "on" : ""} onClick={() => setScope("all")}>Everything</button>
          </div>
          <button className="cc-flip" onClick={onFlipLayout} title="Switch what leads the page">
            <Icon name={layout === "vitals" ? "list" : "trend"} size={15} />
            {layout === "vitals" ? "Worklist first" : "Vitals first"}
          </button>
        </div>
      </div>

      {total === 0 ? (
        <div className="cc-wl-empty">
          <div className="ico"><Icon name="check" size={22} /></div>
          <h3>You're all caught up</h3>
          <p>Nothing in {f.first}'s focus needs action right now. Switch to <b>Everything</b> to see the rest of the platform.</p>
        </div>
      ) : groups.map((g) => (
        <div key={g.sev}>
          <div className="cc-group-label">
            <span className="cc-gl-dot" style={{ background: SEV[g.sev].tone }} />
            {SEV[g.sev].label}
            <span className="cc-gl-count">· {g.items.length}</span>
          </div>
          {g.items.map((it) => (
            <WorklistRow key={it.id} item={it} founder={founder}
              pinned={pins.includes(it.id)} onPin={onPin} onAction={onAction} onNavigate={onNavigate}
              dragging={drag.id === it.id} dropTarget={drag.over === it.id && drag.id !== it.id}
              onDragStart={(e, id) => setDrag({ id, over: null })}
              onDragOver={(id) => setDrag((d) => (d.over === id ? d : { ...d, over: id }))}
              onDrop={handleDrop}
            />
          ))}
        </div>
      ))}

      {scope === "focus" && rest.length > 0 && (
        <details className="cc-rest" style={{ marginTop: 18 }}>
          <summary style={{ cursor: "pointer", listStyle: "none", display: "flex", alignItems: "center", gap: 9,
            fontSize: 12, fontWeight: 700, letterSpacing: ".05em", color: "var(--cc-text-3)", padding: "2px" }}>
            <Icon name="chevron" size={14} />
            Also on the platform <span style={{ color: "var(--cc-text-4)", fontWeight: 600 }}>· {rest.length}</span>
          </summary>
          <div style={{ marginTop: 10, opacity: .92 }}>
            {rest.map((it) => (
              <WorklistRow key={it.id} item={it} founder={founder}
                pinned={pins.includes(it.id)} onPin={onPin} onAction={onAction} onNavigate={onNavigate}
                dragging={false} dropTarget={false}
                onDragStart={() => {}} onDragOver={() => {}} onDrop={() => {}}
              />
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Pulse (Section B) — vertical (rail) or horizontal (band)
// ─────────────────────────────────────────────────────────────
function Pulse({ founder, onNavigate, error, horizontal }) {
  const vitals = VITALS[founder];
  const trend = TREND[founder];
  return (
    <div className="cc-card">
      <div className="cc-card-head">
        <span className="cc-card-title">Pulse</span>
        {error ? (
          <span style={{ fontSize: 11, color: "var(--cc-amber)", display: "inline-flex", alignItems: "center", gap: 5 }}>
            <Icon name="alert" size={12} /> partial
          </span>
        ) : (
          <span style={{ fontSize: 11, color: "var(--cc-text-4)", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span className="cc-live-dot cc-breathe" /> live
          </span>
        )}
      </div>
      <div className={"cc-vitals" + (horizontal ? " horizontal" : "")}>
        {vitals.map((v) => (
          <div key={v.label} className="cc-vital" onClick={() => onNavigate(v.route)}>
            <div className="cc-vital-label">
              {v.live && <span className="cc-live-dot cc-breathe" />}
              {v.warn && <Icon name="alert" size={12} color="var(--cc-amber)" />}
              {v.label}
            </div>
            <div className="cc-vital-val" style={v.warn ? { color: "var(--cc-amber)" } : null}>{v.value}</div>
            <div className="cc-vital-sub">{v.sub}</div>
          </div>
        ))}
      </div>
      <div className="cc-spark-wrap">
        <div className="cc-spark-label">{trend.label}</div>
        <Sparkline data={trend.data} unit={trend.unit} />
      </div>
      <ConnectStatus onNavigate={onNavigate} />
    </div>
  );
}

// Section C — quick routes
function QuickRoutes({ founder, onNavigate }) {
  const routes = QUICK[founder];
  return (
    <div className="cc-card">
      <div className="cc-card-head">
        <span className="cc-card-title">Quick routes</span>
      </div>
      <div className="cc-quick-grid">
        {routes.map((r) => (
          <button key={r.label} className="cc-quick" onClick={() => onNavigate(r.route)}>
            <Icon name={r.icon} size={18} color="var(--cc-nav-icon)" />
            <span>{r.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Right rail
// ─────────────────────────────────────────────────────────────
function Rail({ founder, audit, onNavigate, error, showPulse }) {
  const f = FOUNDERS[founder];
  const health = useMemo(() => {
    const inFocus = (h) => f.focus.includes(h.area);
    return [...HEALTH].sort((a, b) => (inFocus(b) ? 1 : 0) - (inFocus(a) ? 1 : 0)).slice(0, 6);
  }, [founder]);

  return (
    <aside className="cc-rail">
      {showPulse && <Pulse founder={founder} onNavigate={onNavigate} error={error} />}
      <QuickRoutes founder={founder} onNavigate={onNavigate} />

      <div className="cc-card">
        <div className="cc-card-head">
          <span className="cc-card-title">Section health</span>
          <button className="cc-card-link" onClick={() => onNavigate("dashboard")}>All <Icon name="arrowRight" size={12} /></button>
        </div>
        {health.map((h) => (
          <div key={h.area} className="cc-health-row" onClick={() => onNavigate(h.route)}>
            <span className="cc-health-dot" style={{ background: h.warn ? "var(--cc-amber)" : "var(--cc-ok)" }} />
            <span className="cc-health-name">{h.name}</span>
            <span className={"cc-health-stat" + (h.warn ? " warn" : "")}>{h.stat}</span>
          </div>
        ))}
      </div>

      <div className="cc-card">
        <div className="cc-card-head">
          <span className="cc-card-title">Recent activity</span>
          <button className="cc-card-link" onClick={() => onNavigate("settings/audit")}>Audit log <Icon name="arrowRight" size={12} /></button>
        </div>
        {audit.map((a) => (
          <div key={a.id} className={"cc-act" + (a.fresh ? " fresh" : "")}>
            <span className="cc-act-dot" style={{ background: a.sev === "high" ? "var(--cc-amber)" : a.sev === "medium" ? "var(--cc-warn)" : "var(--cc-ok)" }} />
            <span className="cc-act-text"><b>{a.who}</b> {a.action}</span>
            <span className="cc-act-time">{a.time}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────────────────────
// Home
// ─────────────────────────────────────────────────────────────
function Home({ founder, calm, pins, order, audit, layout, loading, error,
  onPin, onReorder, onAction, onNavigate, onFlipLayout, onRetry }) {
  const f = FOUNDERS[founder];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const dateStr = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  const focusItems = calm ? [] : WORKLIST.filter((it) => it.owners.includes(founder));
  const crit = focusItems.filter((it) => it.severity === "critical").length;

  const vitalsFirst = layout === "vitals";

  return (
    <div className="cc-page cc-rise">
      <div className="cc-greet-row">
        <div className="cc-greet">
          <h1>{greeting}, <em>{f.first}</em></h1>
          <div className="cc-greet-sub">
            {dateStr} · <b>{focusItems.length} things</b> need you{crit > 0 ? <> · <b style={{ color: "var(--cc-amber)" }}>{crit} critical</b></> : null}
          </div>
        </div>
        <div className={"cc-load-chip" + (crit === 0 ? " calm" : "")}>
          <Icon name={crit > 0 ? "alert" : "check"} size={14} />
          {crit > 0 ? `${crit} need you now` : "Nothing critical"}
        </div>
      </div>

      {error && (
        <div className="cc-error-panel">
          <Icon name="alert" size={18} color="var(--cc-amber)" />
          <div style={{ flex: 1 }}>
            <div className="cc-error-title">The summary query partly failed</div>
            <div className="cc-error-sub">Worklist counts loaded from cache. Some live vitals couldn't refresh — showing what we have.</div>
          </div>
          <button className="cc-btn sm" onClick={onRetry}><Icon name="return" size={14} /> Retry</button>
        </div>
      )}

      {/* vitals-first escape hatch: full-width pulse band on top */}
      {vitalsFirst && !loading && (
        <div style={{ marginBottom: 20 }}>
          <Pulse founder={founder} onNavigate={onNavigate} error={error} horizontal />
        </div>
      )}

      <div className="cc-home-grid">
        {loading ? <WorklistSkeleton /> : (
          <Worklist founder={founder} calm={calm} pins={pins} order={order} layout={layout}
            onPin={onPin} onReorder={onReorder} onAction={onAction} onNavigate={onNavigate} onFlipLayout={onFlipLayout} />
        )}
        <Rail founder={founder} audit={audit} onNavigate={onNavigate} error={error} showPulse={!vitalsFirst} />
      </div>
    </div>
  );
}

window.CCHome = { Home };
