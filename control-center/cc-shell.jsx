/* global React, Icon, StarMark, CCData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — operator shell
// Styled to match the production ControlCentreHeader / ControlCentreSidebar:
//   • 56px white header: logo + "Control Centre" label · icon-button cluster
//     (search, theme, alerts, messages) · divider · avatar dropdown.
//   • The avatar dropdown is the original pattern — extended with founder
//     switching ("Viewing as") and "Switch to the Heelar app".
//   • 252px sidebar: "Heelar LLC" header strip, green-tinted nav icons,
//     royale-green active bar, expandable groups, user footer + logout.
// ════════════════════════════════════════════════════════════════
const { useState, useRef, useEffect } = React;
const { FOUNDERS, FOUNDER_ORDER, NAV, navOwnerOf } = CCData;

// ─────────────────────────────────────────────────────────────
// Topbar
// ─────────────────────────────────────────────────────────────
function Topbar({ founder, onFounder, theme, onTheme, onNavigate, onSearch, onMenu, bell }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  const f = FOUNDERS[founder];

  return (
    <header className="cc-topbar">
      <button className="cc-hamburger" onClick={onMenu} aria-label="Menu"><Icon name="list" size={20} /></button>
      {/* logo + label (matches original left cluster) */}
      <div className="cc-brand" onClick={() => onNavigate("dashboard")}>
        <div className="cc-brand-mark"><StarMark size={17} color="var(--cc-on-accent)" /></div>
        <span className="cc-brand-name">Heelar</span>
        <span className="cc-brand-label">Control Centre</span>
      </div>

      <div className="cc-topbar-right">
        <button className="cc-iconbtn" title="Search (⌘K)" onClick={onSearch}><Icon name="search" size={19} /></button>
        <button className="cc-iconbtn" onClick={onTheme} title={theme === "dark" ? "Light mode" : "Dark mode"}>
          <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
        </button>
        {bell || (
        <button className="cc-iconbtn" title="Notifications" onClick={() => onNavigate("settings/audit")}>
          <Icon name="bell" size={19} />
          <span className="cc-dot-badge">5</span>
        </button>
        )}
        <button className="cc-iconbtn" title="Messages" onClick={() => onNavigate("messages")}>
          <Icon name="messages" size={19} />
          <span className="cc-dot-badge">3</span>
        </button>

        <div className="cc-divider-v" />

        {/* avatar dropdown — original pattern, extended with founder switch */}
        <div ref={menuRef} style={{ position: "relative" }}>
          <button className={"cc-founder" + (menuOpen ? " open" : "")} onClick={() => setMenuOpen((o) => !o)}>
            <span className="cc-avatar" style={{ background: f.colour }}>{f.first[0]}</span>
            <span style={{ textAlign: "left" }}>
              <span className="cc-founder-name" style={{ display: "block" }}>{f.name}</span>
              <span className="cc-founder-role">{f.role}</span>
            </span>
            <Icon name="chevronDown" size={15} color="var(--cc-text-4)"
              style={{ transform: menuOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
          </button>

          {menuOpen && (
            <div className="cc-menu">
              <div style={{ padding: "10px 10px 8px" }}>
                <div className="cc-mi-name">{f.name}</div>
                <div className="cc-mi-focus">{f.email}</div>
              </div>
              <div className="cc-menu-sep" />
              <div className="cc-menu-label">Viewing as</div>
              {FOUNDER_ORDER.map((id) => {
                const ff = FOUNDERS[id];
                return (
                  <button key={id} className={"cc-menu-item" + (id === founder ? " active" : "")}
                    onClick={() => { onFounder(id); setMenuOpen(false); }}>
                    <span className="cc-avatar" style={{ background: ff.colour, width: 30, height: 30 }}>{ff.first[0]}</span>
                    <span style={{ flex: 1 }}>
                      <span className="cc-mi-name" style={{ display: "block" }}>{ff.name}</span>
                      <span className="cc-mi-focus">{ff.blurb}</span>
                    </span>
                    {id === founder && <Icon name="check" size={16} color="var(--cc-accent)" />}
                  </button>
                );
              })}
              <div className="cc-menu-sep" />
              <button className="cc-menu-item" onClick={() => { onNavigate("settings/users"); setMenuOpen(false); }}>
                <span style={{ width: 30, display: "grid", placeItems: "center" }}><Icon name="settings" size={17} color="var(--cc-text-3)" /></span>
                <span className="cc-mi-name">Profile & settings</span>
              </button>
              <button className="cc-menu-item" onClick={() => { onNavigate("__heelar"); setMenuOpen(false); }}>
                <span style={{ width: 30, display: "grid", placeItems: "center" }}><Icon name="swap" size={16} color="var(--cc-text-3)" /></span>
                <span className="cc-mi-name">Switch to the Heelar app</span>
              </button>
              <div className="cc-menu-sep" />
              <button className="cc-menu-item" onClick={() => setMenuOpen(false)}>
                <span style={{ width: 30, display: "grid", placeItems: "center" }}><Icon name="arrowRight" size={16} color="var(--cc-amber)" /></span>
                <span className="cc-mi-name" style={{ color: "var(--cc-amber)" }}>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────
// Sidebar
// ─────────────────────────────────────────────────────────────
function NavItem({ item, route, onNavigate, collapsed }) {
  const activeOwner = navOwnerOf(route);
  const isLeaf = !item.children;
  const selfActive = isLeaf && (item.route === route || activeOwner === item.id);
  const ownerActive = !isLeaf && activeOwner === item.id;

  const [open, setOpen] = useState(ownerActive);
  useEffect(() => { if (ownerActive) setOpen(true); }, [ownerActive]);

  // collapsed rail: icon-only, click routes to first child / own route, tooltip via title
  if (collapsed) {
    const target = isLeaf ? (item.external ? "__ext:" + item.route : item.route) : item.children[0].route;
    const badge = isLeaf ? item.badge : item.children.reduce((s, c) => s + (c.badge || 0), 0);
    const crit = isLeaf ? item.crit : item.children.some((c) => c.crit && c.badge);
    return (
      <button className={"cc-nav-rail" + ((selfActive || ownerActive) ? " active" : "")}
        title={item.label} onClick={() => onNavigate(target)}>
        <Icon name={item.icon} size={20} className="cc-nav-ico" />
        {badge > 0 && <span className={"cc-rail-badge" + (crit ? " crit" : "")} />}
      </button>
    );
  }

  if (isLeaf) {
    return (
      <button className={"cc-nav-item" + (selfActive && !item.external ? " active" : "")}
        onClick={() => onNavigate(item.external ? "__ext:" + item.route : item.route)}>
        <Icon name={item.icon} size={18} className="cc-nav-ico" />
        <span className="cc-nav-label">{item.label}</span>
        {item.external
          ? <Icon name="arrowRight" size={14} className="cc-nav-ext" />
          : item.badge ? <span className={"cc-nav-badge" + (item.crit ? " crit" : "")}>{item.badge}</span> : null}
      </button>
    );
  }

  const totalBadge = item.children.reduce((s, c) => s + (c.badge || 0), 0);
  const anyCrit = item.children.some((c) => c.crit && c.badge);

  return (
    <div>
      <button className={"cc-nav-item" + (open ? " expanded" : "") + (ownerActive ? " active" : "")}
        onClick={() => setOpen((o) => !o)}>
        <Icon name={item.icon} size={18} className="cc-nav-ico" />
        <span className="cc-nav-label">{item.label}</span>
        {!open && totalBadge > 0 && <span className={"cc-nav-badge" + (anyCrit ? " crit" : "")}>{totalBadge}</span>}
        <Icon name="chevronDown" size={16} className="cc-nav-chev" />
      </button>
      {open && (
        <div className="cc-nav-children cc-rise">
          {item.children.map((c) => (
            <button key={c.route} className={"cc-nav-child" + (c.route === route ? " active" : "")}
              onClick={() => onNavigate(c.route)}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.label}</span>
              {c.badge ? <span className={"cc-nav-badge" + (c.crit ? " crit" : "")}>{c.badge}</span> : null}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Sidebar({ route, onNavigate, founder, collapsed, onToggleCollapse, mobileOpen }) {
  const f = FOUNDERS[founder];
  return (
    <aside className={"cc-sidebar" + (collapsed ? " collapsed" : "") + (mobileOpen ? " mobile-open" : "")}>
      <div className="cc-side-head">
        {collapsed ? <StarMark size={18} color="var(--cc-accent)" /> : "Heelar LLC"}
      </div>
      <div className="cc-side-scroll">
        {NAV.map((group, gi) => (
          <div key={gi}>
            {!collapsed && (group.section ? <div className="cc-side-section">{group.section}</div> : <div style={{ height: 2 }} />)}
            {collapsed && group.section ? <div className="cc-rail-sep" /> : null}
            {group.items.map((item) => (
              <NavItem key={item.id} item={item} route={route} onNavigate={onNavigate} collapsed={collapsed} />
            ))}
          </div>
        ))}
      </div>
      <div className="cc-side-foot">
        <button className="cc-collapse-btn" onClick={onToggleCollapse} title={collapsed ? "Expand" : "Collapse"}>
          <Icon name="chevron" size={16} style={{ transform: collapsed ? "none" : "rotate(180deg)", transition: "transform .2s" }} />
          {!collapsed && <span>Collapse</span>}
        </button>
        {!collapsed && (
          <div className="cc-side-user">
            <span className="cc-avatar" style={{ background: f.colour, width: 32, height: 32 }}>{f.first[0]}</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="cc-side-user-name" style={{ display: "block" }}>{f.name}</span>
              <span className="cc-side-user-mail" style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.email}</span>
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}

window.CCShell = { Topbar, Sidebar };
