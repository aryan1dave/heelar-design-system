/* eslint-disable */
// Studio Shell — Topbar, Sidebar, Layout
const { useState, useEffect } = React;
const Icons = window.HSIcons;

// ── HEELAR STAR (SVG inline so no asset dependency)
const HeelarStar = ({ size = 22, color = "#0f4e29", inner = "#fdfcfa" }) => (
  <svg viewBox="0 0 1024 1024" fill="none" width={size} height={size} aria-hidden="true">
    <path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z" fill={color}/>
    <path d="M509.941 240.756C509.941 240.756 519.739 306.069 546.009 365.651C558.191 393.282 590.306 430.987 609.83 449.471C662.806 499.628 776.626 508.394 776.626 508.394C776.626 508.394 706.874 519.432 647.877 547.476C625.71 558.013 585.999 597.963 571.782 619.69C527.042 688.067 512.599 783.26 512.599 783.26C512.599 783.26 500.352 698.86 467.46 639.034C449.59 606.532 429.742 582.418 401.798 564.885C333.969 522.329 247.37 508.272 247.37 508.272C247.37 508.272 351.231 499.659 401.184 461.077C433.81 435.878 447.877 423.493 468.119 386.809C495.678 336.864 509.941 240.756 509.941 240.756Z" fill={inner}/>
  </svg>
);

// ── TOPBAR
const CSTopbar = ({ context, onCreate, onLogoClick, onMenuToggle }) => {
  return (
    <header className="cs-topbar">
      <div className="cs-topbar-left">
        <button
          className="cs-topbar-menu"
          onClick={onMenuToggle}
          aria-label="Open menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3"  y1="7"  x2="21" y2="7"  />
            <line x1="3"  y1="12" x2="21" y2="12" />
            <line x1="3"  y1="17" x2="21" y2="17" />
          </svg>
        </button>
        <button className="cs-topbar-logo" onClick={onLogoClick}>
          <HeelarStar />
          <span>heelar</span>
        </button>
        <div className="cs-topbar-divider" />
        <div className="cs-topbar-context">{context}</div>
      </div>

      <div className="cs-topbar-center">
        <button className="cs-topbar-search">
          <Icons.search />
          <span className="cs-topbar-search-label">Search Studio</span>
          <kbd>⌘K</kbd>
        </button>
      </div>

      <div className="cs-topbar-right">
        <button className="cs-topbar-btn cs-topbar-search-mobile" aria-label="Search">
          <Icons.search />
        </button>
        <button className="cs-topbar-btn has-dot" aria-label="Notifications">
          <Icons.bell />
        </button>
        <button className="cs-topbar-btn cs-topbar-msg" aria-label="Messages">
          <Icons.message />
        </button>
        <button className="cs-topbar-create" onClick={onCreate}>
          <Icons.plus size={14} />
          <span className="cs-topbar-create-label">Create</span>
        </button>
        <button className="cs-topbar-avatar" aria-label="Account">LM</button>
      </div>
    </header>
  );
};

// ── SIDEBAR
const NAV = [
  {
    section: "manage",
    items: [
      { id: "dashboard", label: "Dashboard" },
      { id: "profile",   label: "Profile" },
      { id: "content",   label: "Content", count: 28 },
      { id: "services",  label: "Services", count: 12 },
      { id: "calendar",  label: "Calendar" },
    ],
  },
  {
    section: "business",
    items: [
      { id: "clients",  label: "Clients", count: 47 },
      { id: "messages", label: "Messages", count: 3 },
      { id: "reviews",  label: "Reviews" },
      { id: "earnings", label: "Earnings" },
    ],
  },
  {
    section: "account",
    items: [
      { id: "credentials", label: "Credentials" },
      { id: "settings",    label: "Settings" },
    ],
  },
];

const CSSidebar = ({ active, onNavigate, open, onClose }) => {
  return (
    <aside className={"cs-sidebar-wrap" + (open ? " open" : "")}>
      <nav className="cs-sidebar">
        <div className="cs-sb-id">
          <div className="cs-sb-id-av">LM</div>
          <div className="cs-sb-id-body">
            <div className="cs-sb-id-eyebrow">practising as</div>
            <div className="cs-sb-id-name">Luna Morales</div>
          </div>
          <button
            className="cs-sb-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M6 6l12 12M18 6l-12 12" /></svg>
          </button>
        </div>

        <div className="cs-sb-nav">
          {NAV.map((group) => (
            <React.Fragment key={group.section}>
              <div className="cs-sb-section">{group.section}</div>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  className={"cs-sb-item" + (active === item.id ? " active" : "")}
                  onClick={() => { onNavigate && onNavigate(item.id); onClose && onClose(); }}
                >
                  <span className="cs-sb-glyph" />
                  {item.label}
                  {item.count != null && (
                    <span className="cs-sb-count">{item.count}</span>
                  )}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="cs-sb-footer">
          <button className="cs-sb-help">
            <Icons.helpCircle />
            Help & support
          </button>
          <button className="cs-sb-collapse" aria-label="Collapse sidebar">
            <Icons.collapse />
          </button>
        </div>
      </nav>
    </aside>
  );
};

// ── LAYOUT
const StudioLayout = ({ active, onNavigate, context, onCreate, children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer when navigating to a new view (also handled inline,
  // this is a backstop) and on Esc.
  useEffect(() => { setDrawerOpen(false); }, [active]);
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <div className="cs-app">
      <CSTopbar
        context={context}
        onCreate={onCreate}
        onLogoClick={() => onNavigate("dashboard")}
        onMenuToggle={() => setDrawerOpen(true)}
      />
      <div className="cs-app-body">
        {drawerOpen && (
          <div className="cs-sidebar-backdrop" onClick={() => setDrawerOpen(false)} />
        )}
        <CSSidebar
          active={active}
          onNavigate={onNavigate}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
        />
        <main className="cs-content">
          <div className="cs-content-inner">
            <div className="cs-page" key={active}>{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
};

Object.assign(window, { HeelarStar, CSTopbar, CSSidebar, StudioLayout });
