/* global React */

// ════════════════════════════════════════════════════════════════
// WORKSHOP CLIENT TWIN — atoms & shared chrome
// WT1 · Lobby (waiting room with countdown)
// WT2 · Live workshop (attendee POV with chat)
// WT3 · Replay / recording (post-event)
// Workshop accent: orange (matches the editor flow accent).
// ════════════════════════════════════════════════════════════════

const WS_ACCENT = "#c75d2a";
const WS_ACCENT_SOFT = "#fbeee3";

const WS_INK = "var(--ink-900)";
const WS_F2 = "var(--fg-2)";
const WS_F3 = "var(--fg-3)";
const WS_F4 = "var(--fg-4)";
const WS_S50 = "var(--sand-50)";
const WS_S100 = "var(--sand-100)";
const WS_S200 = "var(--sand-200)";

const WSMark = ({ size = 11, color = "var(--royale-green)" }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true">
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/>
  </svg>
);

const WS_TopNav = ({ active = "Workshops" }) => (
  <div style={{
    height: 56, background: "#fff", borderBottom: "1px solid " + WS_S200,
    display: "flex", alignItems: "center", gap: 24, padding: "0 32px", flexShrink: 0 }}>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400, color: WS_INK, letterSpacing: "-0.01em" }}>
      Heelar<span style={{ marginLeft: 3 }}><WSMark /></span>
    </div>
    <div style={{ display: "flex", gap: 18, fontSize: 13 }}>
      {["For You", "Content", "Discover", "Workshops", "Bazaar"].map(l => (
        <span key={l} style={{ color: l === active ? WS_INK : WS_F4, fontWeight: l === active ? 500 : 400, cursor: "pointer" }}>{l}</span>
      ))}
    </div>
    <span style={{ flex: 1 }} />
    <span style={{ fontSize: 12, color: WS_F4 }}>🔍</span>
    <span style={{ fontSize: 12, color: WS_F4 }}>🔔</span>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: WS_ACCENT, color: "#fff", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>A</div>
  </div>
);

const WSAv = ({ size = 32, hue = 25, label }) => (
  <div style={{
    width: size, height: size, borderRadius: size / 2, flexShrink: 0,
    background: `linear-gradient(135deg, hsl(${hue},42%,52%), hsl(${(hue + 30) % 360},45%,38%))`,
    color: "#fff", fontSize: size * 0.36, fontWeight: 600,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-text)" }}>{label}</div>
);

const WSCard = ({ children, style }) => (
  <div style={{
    background: "#fff", border: "1px solid " + WS_S100, borderRadius: 14,
    boxShadow: "0 1px 2px rgba(26,23,16,0.04)", ...(style || {})
  }}>{children}</div>
);

window.WorkshopTwinAtoms = { WS_ACCENT, WS_ACCENT_SOFT, WS_TopNav, WSAv, WSMark, WSCard };
