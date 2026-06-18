/* global React, Icon, CCPracData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — practitioner shared UI primitives
// PageHead · Kpi · Tabs · StatusPill · SessChip · FilterBar · DataTable ·
// RowMenu · Avatar · ConfirmAudit (confirm + audit-write) · DocPreview
// ════════════════════════════════════════════════════════════════
const { useState, useRef, useEffect } = React;
const { STATUS_META, SESS_META } = CCPracData;

// page header with breadcrumb + title + actions
function PageHead({ crumbs, title, subtitle, actions, onNavigate }) {
  return (
    <div className="cc-ph">
      {crumbs && (
        <div className="cc-crumb">
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span className="sep">/</span>}
              {c.route ? <button onClick={() => onNavigate(c.route)}>{c.label}</button> : <span className="cur">{c.label}</span>}
            </React.Fragment>
          ))}
        </div>
      )}
      <div className="cc-ph-row">
        <div>
          <h1 className="cc-ph-title">{title}</h1>
          {subtitle && <p className="cc-ph-sub">{subtitle}</p>}
        </div>
        {actions && <div className="cc-ph-actions">{actions}</div>}
      </div>
    </div>
  );
}

function Avatar({ name, colour, size = 34 }) {
  return <span className="cc-pavatar" style={{ background: colour, width: size, height: size, fontSize: size * 0.38 }}>{name?.[0] || "?"}</span>;
}

function StatusPill({ status, size }) {
  const m = STATUS_META[status] || STATUS_META.cancelled;
  return <span className={"cc-pill" + (size === "sm" ? " sm" : "")} style={{ background: m.soft, color: m.tone }}>{m.label}</span>;
}

function SessChip({ type }) {
  const m = SESS_META[type] || SESS_META.healing;
  return <span className="cc-sesschip" style={{ background: m.soft, color: m.tone }}>{m.label}</span>;
}

// KPI tiles row
function KpiRow({ items }) {
  return (
    <div className="cc-kpirow" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
      {items.map((k) => (
        <div key={k.label} className={"cc-kpi" + (k.onClick ? " click" : "")} onClick={k.onClick}>
          <div className="cc-kpi-label">{k.dot && <span className="cc-kpi-dot" style={{ background: k.dot }} />}{k.label}</div>
          <div className="cc-kpi-val" style={k.tone ? { color: k.tone } : null}>{k.value}</div>
          {k.sub && <div className={"cc-kpi-sub" + (k.subWarn ? " warn" : "")}>{k.sub}</div>}
        </div>
      ))}
    </div>
  );
}

// tab bar
function Tabs({ tabs, active, onChange }) {
  return (
    <div className="cc-tabs">
      {tabs.map((t) => (
        <button key={t.key} className={"cc-tab" + (active === t.key ? " on" : "")} onClick={() => onChange(t.key)}>
          {t.label}{t.count != null && <span className="cc-tab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

// segmented filter pills
function FilterPills({ options, value, onChange }) {
  return (
    <div className="cc-fpills">
      {options.map((o) => (
        <button key={o.value} className={"cc-fpill" + (value === o.value ? " on" : "")} onClick={() => onChange(o.value)}>
          {o.dot && <span className="cc-fpill-dot" style={{ background: o.dot }} />}
          {o.label}{o.count != null && <span className="cc-fpill-count">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

// search + selects bar
function FilterBar({ search, onSearch, placeholder, selects, right }) {
  return (
    <div className="cc-filterbar">
      <div className="cc-fsearch">
        <Icon name="search" size={16} color="var(--cc-text-3)" />
        <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder={placeholder || "Search…"} />
      </div>
      {(selects || []).map((s) => (
        <select key={s.key} className="cc-fselect" value={s.value} onChange={(e) => s.onChange(e.target.value)}>
          <option value="">{s.label}</option>
          {s.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ))}
      {right && <div style={{ marginLeft: "auto" }}>{right}</div>}
    </div>
  );
}

// row action menu
function RowMenu({ items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  return (
    <div ref={ref} style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
      <button className="cc-rowmenu-btn" onClick={() => setOpen((o) => !o)}>
        <Icon name="grip" size={16} style={{ transform: "rotate(90deg)" }} />
      </button>
      {open && (
        <div className="cc-rowmenu">
          {items.map((it, i) => it.divider ? <div key={i} className="cc-menu-sep" /> : (
            <button key={i} className="cc-rowmenu-item" style={it.danger ? { color: "var(--cc-amber)" } : null}
              onClick={() => { setOpen(false); it.onClick(); }}>
              {it.icon && <Icon name={it.icon} size={15} />}{it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// generic data table
function DataTable({ columns, rows, onRowClick, rowKey, selectable, selected, onSelect, empty }) {
  const allSel = selectable && rows.length && rows.every((r) => selected.includes(rowKey(r)));
  return (
    <div className="cc-dt">
      <div className="cc-dt-head">
        {selectable && (
          <span className="cc-dt-cell cc-dt-check">
            <button className={"cc-check" + (allSel ? " on" : "")} onClick={() => onSelect(allSel ? [] : rows.map(rowKey))}>
              {allSel && <Icon name="check" size={12} />}
            </button>
          </span>
        )}
        {columns.map((c) => (
          <span key={c.key} className="cc-dt-cell cc-dt-th" style={{ flex: c.flex || 1, justifyContent: c.align === "right" ? "flex-end" : c.align === "center" ? "center" : "flex-start", maxWidth: c.w }}>{c.label}</span>
        ))}
        <span className="cc-dt-cell cc-dt-actions" />
      </div>
      {rows.length === 0 ? (
        <div className="cc-dt-empty">{empty || "Nothing here."}</div>
      ) : rows.map((r) => {
        const k = rowKey(r);
        const sel = selectable && selected.includes(k);
        return (
          <div key={k} className={"cc-dt-row" + (onRowClick ? " click" : "") + (sel ? " sel" : "")} onClick={() => onRowClick && onRowClick(r)}>
            {selectable && (
              <span className="cc-dt-cell cc-dt-check" onClick={(e) => e.stopPropagation()}>
                <button className={"cc-check" + (sel ? " on" : "")} onClick={() => onSelect(sel ? selected.filter((x) => x !== k) : [...selected, k])}>
                  {sel && <Icon name="check" size={12} />}
                </button>
              </span>
            )}
            {columns.map((c) => (
              <span key={c.key} className="cc-dt-cell" style={{ flex: c.flex || 1, justifyContent: c.align === "right" ? "flex-end" : c.align === "center" ? "center" : "flex-start", maxWidth: c.w }}>
                {c.render ? c.render(r) : r[c.key]}
              </span>
            ))}
            <span className="cc-dt-cell cc-dt-actions" onClick={(e) => e.stopPropagation()}>
              {r.__menu || null}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// bulk action bar
function BulkBar({ count, onClear, actions }) {
  if (!count) return null;
  return (
    <div className="cc-bulkbar">
      <span className="cc-bulk-count">{count} selected</span>
      <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
        {actions.map((a) => (
          <button key={a.label} className={"cc-btn sm" + (a.danger ? " danger" : "")} onClick={a.onClick}>{a.label}</button>
        ))}
        <button className="cc-btn ghost sm" onClick={onClear}>Clear</button>
      </div>
    </div>
  );
}

// confirm dialog with audit note + optional reason field
function ConfirmAudit({ icon, title, body, danger, reasonLabel, reasonMin, confirmLabel, onConfirm, onClose, extra }) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const need = reasonMin || 0;
  const ok = !reasonLabel || reason.trim().length >= need;
  const go = () => { if (!ok || busy) return; setBusy(true); setTimeout(() => onConfirm(reason), 500); };
  return (
    <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-modal" role="dialog" aria-modal="true">
        <div className="cc-modal-head">
          <div className="cc-modal-icon" style={danger ? null : { background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name={icon || "alert"} size={20} /></div>
          <div><h2>{title}</h2><p>{body}</p></div>
        </div>
        <div className="cc-modal-body">
          {extra}
          {reasonLabel && (
            <>
              <div className="cc-2fa-label">{reasonLabel}</div>
              <textarea className="cc-textarea" value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
                placeholder="This is recorded and may be shared with the practitioner…" />
              {need > 0 && <div className="cc-char" style={{ color: reason.length >= need ? "var(--cc-ok)" : "var(--cc-text-4)" }}>{reason.length >= need ? `${reason.length} characters` : `${need - reason.length} more needed`}</div>}
            </>
          )}
          <div className="cc-audit-note"><Icon name="doc" size={15} />This action is written to the audit trail — who, when, and the reason.</div>
        </div>
        <div className="cc-modal-foot">
          <button className="cc-btn ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button className={"cc-btn " + (danger ? "danger" : "primary")} onClick={go} disabled={!ok || busy} style={{ opacity: ok && !busy ? 1 : .5 }}>
            {busy ? "Saving…" : confirmLabel || "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

// document preview placeholder (credential review)
function DocPreview({ label }) {
  return (
    <div className="cc-doc">
      <div className="cc-doc-toolbar"><Icon name="doc" size={14} /> {label} <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--cc-text-4)" }}>PDF · 2 pages</span></div>
      <div className="cc-doc-body">
        <div className="cc-doc-line" style={{ width: "55%", height: 9 }} />
        <div className="cc-doc-line" style={{ width: "85%" }} />
        <div className="cc-doc-line" style={{ width: "78%" }} />
        <div className="cc-doc-line" style={{ width: "90%" }} />
        <div className="cc-doc-stamp"><Icon name="shield" size={26} /></div>
        <div className="cc-doc-line" style={{ width: "60%" }} />
        <div className="cc-doc-line" style={{ width: "40%" }} />
      </div>
    </div>
  );
}

window.CCPracUI = { PageHead, Avatar, StatusPill, SessChip, KpiRow, Tabs, FilterPills, FilterBar, RowMenu, DataTable, BulkBar, ConfirmAudit, DocPreview };
