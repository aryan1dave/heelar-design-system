/* global React, Icon, CCData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — global command palette (⌘K)
// Searches people / payouts / pages; keyboard nav (↑ ↓ Enter, Esc).
// Routes to the relevant destination on select.
// ════════════════════════════════════════════════════════════════
const { useState, useRef, useEffect, useMemo } = React;
const { SEARCH, ROUTE_TITLES } = CCData;

function CommandPalette({ onClose, onNavigate }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  // build a flat, grouped result set
  const groups = useMemo(() => {
    const t = q.trim().toLowerCase();
    const pages = Object.entries(ROUTE_TITLES)
      .filter(([r]) => r !== "dashboard")
      .map(([route, title]) => ({ name: title, sub: route.replace("/", " › "), route, kind: "page" }));
    const people = SEARCH.people.map((p) => ({ ...p, kind: "person" }));
    const payouts = SEARCH.payouts.map((p) => ({ ...p, kind: "payout" }));

    const match = (item) => !t || item.name.toLowerCase().includes(t) || item.sub.toLowerCase().includes(t);
    const g = [
      { label: "People", icon: "user", items: people.filter(match).slice(0, 5) },
      { label: "Payouts & orders", icon: "payout", items: payouts.filter(match).slice(0, 4) },
      { label: "Go to page", icon: "arrowRight", items: pages.filter(match).slice(0, t ? 6 : 5) },
    ].filter((x) => x.items.length);
    return g;
  }, [q]);

  // flatten for keyboard nav
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  useEffect(() => { setActive(0); }, [q]);

  const choose = (item) => { if (!item) return; onNavigate(item.route); onClose(); };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, flat.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(flat[active]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  let idx = -1;
  return (
    <div className="cc-scrim cc-palette-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cc-palette" role="dialog" aria-modal="true">
        <div className="cc-palette-input">
          <Icon name="search" size={19} color="var(--cc-text-3)" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="Search practitioners, clients, payouts, or jump to a page…" />
          <span className="cc-kbd">esc</span>
        </div>
        <div className="cc-palette-results">
          {flat.length === 0 ? (
            <div className="cc-palette-empty">No matches for “{q}”.</div>
          ) : groups.map((g) => (
            <div key={g.label} className="cc-palette-group">
              <div className="cc-palette-group-label">{g.label}</div>
              {g.items.map((item) => {
                idx += 1; const i = idx;
                return (
                  <button key={item.kind + item.name} className={"cc-palette-item" + (i === active ? " active" : "")}
                    onMouseEnter={() => setActive(i)} onClick={() => choose(item)}>
                    <span className="cc-palette-ico"><Icon name={g.icon} size={16} /></span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="cc-palette-name">{item.name}</span>
                      <span className="cc-palette-sub">{item.sub}</span>
                    </span>
                    {i === active && <Icon name="arrowRight" size={15} color="var(--cc-text-3)" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="cc-palette-foot">
          <span><span className="cc-kbd">↑</span><span className="cc-kbd">↓</span> navigate</span>
          <span><span className="cc-kbd">↵</span> open</span>
          <span><span className="cc-kbd">esc</span> close</span>
        </div>
      </div>
    </div>
  );
}

window.CCSearch = { CommandPalette };
