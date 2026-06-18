/* global React, ReactDOM, CCData, CCShell, CCHome, CCStubs, CCSearch, Icon */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — root app
// State: theme · founder · route · pins · order · audit · layout ·
// sidebar collapse · loading · error · command palette · toasts.
// A discreet prototype-states switcher (bottom-left) flips loading /
// caught-up / error so the flow's states can be evaluated.
// ════════════════════════════════════════════════════════════════
const { useState, useEffect, useCallback } = React;
const { AUDIT_SEED } = CCData;
const { Topbar, Sidebar } = CCShell;
const { Home } = CCHome;
const { Stub, ExternalLanding, RetryPayoutModal, Toast } = CCStubs;
const { CommandPalette } = CCSearch;
const { Management, Onboarding, Insurance, Performance, Activity } = CCPracScreens;
const { ApplicationReview, Interviews } = CCPracDetail;
const { Profile } = CCPracProfile;
const { ClientsOverview, ClientDetailStub } = CCClients;
const { Waitlist } = CCWaitlist;
const { Engagement } = CCEngage;
const { Subscriptions } = CCSubs;
const { ClientDetail } = CCClientDetail;
const { SessionsCommand } = CCSessions;
const { SessionDetail, AllSessions } = CCSessionDetail;
const { HealthPatterns } = CCHealth;
const { ContentLibrary, ContentScaffold, ContentItemScaffold } = CCContent;

const LS = "heelar-cc";
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(LS + ":" + k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(LS + ":" + k, JSON.stringify(v)); } catch {} };

function App() {
  const [theme, setTheme] = useState(() => load("theme", "light"));
  const [founder, setFounder] = useState(() => load("founder", "aryan"));
  const [route, setRoute] = useState("dashboard");
  const [pins, setPins] = useState(() => load("pins", []));
  const [order, setOrder] = useState(() => load("order", []));
  const [layout, setLayout] = useState(() => load("layout", "worklist"));
  const [collapsed, setCollapsed] = useState(() => load("collapsed", false));
  const [audit, setAudit] = useState(AUDIT_SEED);
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [demoState, setDemoState] = useState("default"); // default | loading | error | calm

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); save("theme", theme); }, [theme]);
  useEffect(() => { save("founder", founder); }, [founder]);
  useEffect(() => { save("pins", pins); }, [pins]);
  useEffect(() => { save("order", order); }, [order]);
  useEffect(() => { save("layout", layout); }, [layout]);
  useEffect(() => { save("collapsed", collapsed); }, [collapsed]);

  // ⌘K / Ctrl+K opens the palette anywhere
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPaletteOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navigate = useCallback((r) => {
    document.querySelector(".cc-main")?.scrollTo({ top: 0 });
    setMobileNav(false);
    setRoute(r);
  }, []);

  const pushToast = (msg) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  };

  const togglePin = (id) => setPins((p) => (p.includes(id) ? p.filter((x) => x !== id) : [id, ...p]));

  const reorder = (dragId, targetId) => {
    setOrder((prev) => {
      const base = prev.length ? [...prev] : CCData.WORKLIST.map((w) => w.id);
      const from = base.indexOf(dragId);
      const to = base.indexOf(targetId);
      if (from === -1 || to === -1) return base;
      base.splice(to, 0, base.splice(from, 1)[0]);
      return base;
    });
  };

  const handleAction = (item) => {
    if (item.action.kind === "retry-payout") setModal({ kind: "retry-payout", item });
    else if (item.action.kind === "route") navigate(item.route);
  };

  const onPayoutConfirmed = () => {
    setModal(null);
    const entry = { id: "a" + Date.now(), who: CCData.FOUNDERS[founder].name,
      action: "retried 3 failed payouts · £3,985.00 (2FA verified)", time: "just now", sev: "high", fresh: true };
    setAudit((a) => [entry, ...a]);
    pushToast("Payout retry authorised · 3 transfers re-queued");
  };

  const isExternal = route === "__heelar" || route.startsWith("__ext:");
  const isHome = route === "dashboard";
  const [notifs, setNotifs] = useState(CCCommsData.COMMS_NOTIFS);

  // practitioner screen router
  const pracScreen = (() => {
    if (route.startsWith("prac/")) return <Profile id={route.slice(5)} onNavigate={navigate} pushToast={pushToast} />;
    if (route.startsWith("review/")) return <ApplicationReview id={route.slice(7)} onNavigate={navigate} pushToast={pushToast} />;
    if (route === "clients/overview") return <ClientsOverview onNavigate={navigate} />;
    if (route === "clients/waitlist") return <Waitlist onNavigate={navigate} pushToast={pushToast} />;
    if (route === "clients/engagement") return <Engagement onNavigate={navigate} />;
    if (route === "clients/subscriptions") return <Subscriptions onNavigate={navigate} pushToast={pushToast} />;
    if (route === "sessions/overview") return <SessionsCommand onNavigate={navigate} pushToast={pushToast} />;
    if (route === "sessions/calendar") return <SessionsCommand onNavigate={navigate} pushToast={pushToast} initialView="calendar" />;
    if (route.startsWith("sess/")) return <SessionDetail id={route.slice(5)} onNavigate={navigate} pushToast={pushToast} />;
    if (route === "sessions/all" || route === "sessions/cancellations") return <AllSessions onNavigate={navigate} pushToast={pushToast} />;
    if (route === "sessions/health") return <HealthPatterns onNavigate={navigate} pushToast={pushToast} />;
    if (route === "content/library" || route === "content/all") return <ContentLibrary onNavigate={navigate} pushToast={pushToast} />;
    if (route.startsWith("content/item/")) return <CCOffering.OfferingEntry id={route.slice(13)} onNavigate={navigate} pushToast={pushToast} />;
    if (route === "content/moderation" || route === "content/flagged" || route === "content/reports") return <CCFlags.FlagsRoom onNavigate={navigate} pushToast={pushToast} ContentTabs={<CCContent.ContentTabs active="moderation" onNavigate={navigate} />} />;
    if (route === "content/surfaces" || route === "content/editorial" || route === "content/checkin" || route === "content/pools" || route === "content/rhythm") return <CCCms3.AppSurfaces onNavigate={navigate} pushToast={pushToast} tab={route === "content/surfaces" || route === "content/editorial" ? "desk" : route.split("/")[1]} />;
    if (route === "content/surfaces/all") return <CCCms3.AppSurfaces onNavigate={navigate} pushToast={pushToast} tab="surfaces" />;
    if (route.startsWith("content/surfaces/")) return <CCCms3.AppSurfaces onNavigate={navigate} pushToast={pushToast} editor={route.split("/")[2] === "find" ? "find" : "today"} />;
    if (route === "content/performance") return <CCPerf.PerformanceRoom onNavigate={navigate} pushToast={pushToast} />;
    if (route === "financial/command") return <CCFin1.MoneyCommand onNavigate={navigate} pushToast={pushToast} />;
    if (route === "financial/revenue") return <CCFin2.Revenue onNavigate={navigate} pushToast={pushToast} />;
    if (route === "financial/costs") return <CCFin2.Revenue onNavigate={navigate} pushToast={pushToast} initialTab="costs" />;
    if (route === "financial/budgets") return <CCFin2.Revenue onNavigate={navigate} pushToast={pushToast} initialTab="budgets" />;
    if (route === "financial/payouts") return <CCFin3.Payouts onNavigate={navigate} pushToast={pushToast} />;
    if (route.startsWith("financial/ledger/")) return <CCFin3.FinLedger id={route.slice(17)} onNavigate={navigate} pushToast={pushToast} />;
    if (route === "financial/transactions") return <CCFin4.Transactions onNavigate={navigate} pushToast={pushToast} />;
    if (route === "financial/transactions/disputes") return <CCFin4.Transactions onNavigate={navigate} pushToast={pushToast} initialTab="disputes" />;
    if (route === "financial/transactions/risk") return <CCFin4.Transactions onNavigate={navigate} pushToast={pushToast} initialTab="risk" />;
    if (route === "reviews") return <CCReviews.ReviewsRoom onNavigate={navigate} pushToast={pushToast} />;
    if (route === "messages") return <CCComms.MessagesRoom onNavigate={navigate} pushToast={pushToast} />;
    if (route === "operations/board") return <CCOpsBoard.OpsBoard onNavigate={navigate} pushToast={pushToast} founder={founder} />;
    if (route === "operations/rights") return <CCDataRights.DataRights onNavigate={navigate} pushToast={pushToast} founder={founder} />;
    if (route === "operations") return <CCOps.OpsRoom onNavigate={navigate} pushToast={pushToast} />;
    if (route === "notifications") return <CCNotifs.NotificationsPage notifs={notifs} setNotifs={setNotifs} onNavigate={navigate} />;
    if (route === "settings/notifications") return <CCNotifs.NotificationEngine onNavigate={navigate} pushToast={pushToast} />;
    if (route.startsWith("settings/")) return <CCSettings.SettingsRoom onNavigate={navigate} pushToast={pushToast} initialTab={route.split("/")[1]} founder={founder} />;
    if (route.startsWith("client/")) return <ClientDetail id={route.slice(7)} onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/management") return <Management onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/onboarding") return <Onboarding onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/interviews") return <Interviews onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/insurance") return <Insurance onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/performance") return <Performance onNavigate={navigate} pushToast={pushToast} />;
    if (route === "practitioners/activity") return <Activity onNavigate={navigate} pushToast={pushToast} />;
    return null;
  })();

  // demo-state controls (prototype only)
  const loading = demoState === "loading";
  const error = demoState === "error";
  const calm = demoState === "calm";

  return (
    <div className="cc-app">
      <Topbar founder={founder} onFounder={setFounder}
        theme={theme} onTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        onNavigate={navigate} onSearch={() => setPaletteOpen(true)} onMenu={() => setMobileNav((o) => !o)}
        bell={<CCNotifs.NotifBell notifs={notifs} setNotifs={setNotifs} onNavigate={navigate} />} />
      <div className="cc-body">
        {mobileNav && <button className="cc-scrim-nav" aria-label="Close menu" onClick={() => setMobileNav(false)} />}
        <Sidebar route={isExternal ? "" : route} onNavigate={navigate} founder={founder}
          collapsed={collapsed} onToggleCollapse={() => setCollapsed((c) => !c)} mobileOpen={mobileNav} />
        <main className="cc-main">
          {isExternal ? (
            <ExternalLanding route={route} onBack={() => navigate("dashboard")} />
          ) : isHome ? (
            <Home founder={founder} calm={calm} pins={pins} order={order} audit={audit}
              layout={layout} loading={loading} error={error}
              onPin={togglePin} onReorder={reorder} onAction={handleAction} onNavigate={navigate}
              onFlipLayout={() => setLayout((l) => (l === "vitals" ? "worklist" : "vitals"))}
              onRetry={() => setDemoState("default")} />
          ) : pracScreen ? (
            pracScreen
          ) : (
            <Stub route={route} onBack={() => navigate("dashboard")} onNavigate={navigate} />
          )}
        </main>
      </div>

      {modal?.kind === "retry-payout" && (
        <RetryPayoutModal founder={founder} onClose={() => setModal(null)} onConfirmed={onPayoutConfirmed} />
      )}
      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onNavigate={navigate} />}
      <Toast toasts={toasts} />

      {/* prototype-states switcher — flips the home's states for review */}
      {isHome && (
        <div className="cc-statebar">
          <span className="cc-statebar-label">State</span>
          {[
            { k: "default", t: "Busy" },
            { k: "loading", t: "Loading" },
            { k: "calm", t: "Caught up" },
            { k: "error", t: "Error" },
          ].map((s) => (
            <button key={s.k} className={demoState === s.k ? "on" : ""} onClick={() => setDemoState(s.k)}>{s.t}</button>
          ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
