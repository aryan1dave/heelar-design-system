/* global React */

// ════════════════════════════════════════════════════════════════
// SESSION CLIENT TWIN — what clients see for a 1:1 booked session
// ST1 · Confirmed booking (post-checkout, calendar attached)
// ST2 · Session room (live 1:1 call surface)
// ST3 · Recap (post-session — notes, recording, next steps)
// Voice: sand surfaces, sage/olive accent (Session = honey-olive), generous space.
// ════════════════════════════════════════════════════════════════

const SESSION_ACCENT = "#7a8a4f";
const SESSION_ACCENT_SOFT = "#eef0e3";
const ST_SAND_50 = "var(--sand-50)";
const ST_SAND_100 = "var(--sand-100)";
const ST_SAND_200 = "var(--sand-200)";
const ST_INK_900 = "var(--ink-900)";
const ST_FG2 = "var(--fg-2)";
const ST_FG3 = "var(--fg-3)";
const ST_FG4 = "var(--fg-4)";

const HeelarMark = ({ size = 11, color = "var(--royale-green)" }) => (
  <svg width={size} height={size} viewBox="140 5 16 16" aria-hidden="true">
    <path fill={color} d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/>
  </svg>
);

const ClientTopNav = ({ active = "Sessions" }) => (
  <div style={{
    height: 56, background: "#fff", borderBottom: "1px solid " + ST_SAND_200,
    display: "flex", alignItems: "center", gap: 24, padding: "0 32px", flexShrink: 0 }}>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400, color: ST_INK_900, letterSpacing: "-0.01em" }}>
      Heelar<span style={{ marginLeft: 3 }}><HeelarMark /></span>
    </div>
    <div style={{ display: "flex", gap: 18, fontSize: 13 }}>
      {["For You", "Content", "Discover", "Sessions", "Bazaar"].map(l => (
        <span key={l} style={{ color: l === active ? ST_INK_900 : ST_FG4, fontWeight: l === active ? 500 : 400, cursor: "pointer" }}>{l}</span>
      ))}
    </div>
    <span style={{ flex: 1 }} />
    <span style={{ fontSize: 12, color: ST_FG4 }}>🔍</span>
    <span style={{ fontSize: 12, color: ST_FG4 }}>🔔</span>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: SESSION_ACCENT, color: "#fff", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>R</div>
  </div>
);

const Av = ({ size = 32, hue = 80, label }) => (
  <div style={{
    width: size, height: size, borderRadius: size / 2, flexShrink: 0,
    background: `linear-gradient(135deg, hsl(${hue},30%,55%), hsl(${(hue + 30) % 360},35%,40%))`,
    color: "#fff", fontSize: size * 0.36, fontWeight: 600,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-text)" }}>{label}</div>
);

window.SessionTwinAtoms = { SESSION_ACCENT, SESSION_ACCENT_SOFT, ClientTopNav, Av, HeelarMark };
