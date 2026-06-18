/* global React */

// ════════════════════════════════════════════════════════════════
// ST2 · SESSION ROOM (live 1:1)
// What the client sees during the session — focused, calm, no
// dashboard chrome. Two-person video grid + soft side rail with
// the agenda the practitioner set, a private notes pad, and a
// "gentle exit" button that doesn't feel transactional.
// ════════════════════════════════════════════════════════════════

const STA2 = window.SessionTwinAtoms;
const ST2_AC = STA2.SESSION_ACCENT;
const ST2_AV = STA2.Av;
const ST2_Mark = STA2.HeelarMark;

const ST2_INK = "var(--ink-900)";
const ST2_F3 = "var(--fg-3)";
const ST2_F4 = "var(--fg-4)";
const ST2_S100 = "var(--sand-100)";
const ST2_S200 = "var(--sand-200)";

// Soft video tile that doesn't try to look like Zoom.
const VideoTile = ({ name, hue, label, isSelf, status, big }) => (
  <div style={{
    position: "relative",
    background: `linear-gradient(155deg, hsl(${hue},22%,38%), hsl(${(hue + 30) % 360},25%,22%))`,
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.06)",
    flex: big ? 1.6 : 1,
    minHeight: big ? 360 : 220,
    display: "flex", alignItems: "center", justifyContent: "center",
  }}>
    {/* Soft simulated portrait */}
    <div style={{
      width: big ? 140 : 88, height: big ? 140 : 88, borderRadius: "50%",
      background: `radial-gradient(circle at 35% 30%, hsl(${hue},28%,72%), hsl(${hue},22%,42%) 70%)`,
      boxShadow: "inset 0 -20px 40px rgba(0,0,0,0.25)",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "rgba(255,255,255,0.85)", fontSize: big ? 48 : 32, fontWeight: 300, fontFamily: "var(--font-text)"
    }}>{label}</div>

    {/* Name pill */}
    <div style={{
      position: "absolute", bottom: 12, left: 12,
      padding: "5px 11px", borderRadius: 100,
      background: "rgba(0,0,0,0.42)", backdropFilter: "blur(8px)",
      color: "#fff", fontSize: 12, display: "flex", alignItems: "center", gap: 6
    }}>
      {!isSelf && status === "speaking" && (
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "#9bd47e" }} />
      )}
      <span>{name}{isSelf ? " · you" : ""}</span>
    </div>

    {/* Mute indicator on self */}
    {isSelf && (
      <div style={{
        position: "absolute", top: 12, right: 12,
        padding: "4px 9px", borderRadius: 100,
        background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)",
        color: "#fff", fontSize: 11, fontFamily: "var(--font-text)"
      }}>● live</div>
    )}
  </div>
);

const ST2_Room = () => (
  <div style={{
    width: "100%", height: "100%", overflow: "hidden",
    background: "#181612",
    display: "flex", flexDirection: "column",
    fontFamily: "var(--font-text)"
  }}>
    {/* Slim top bar — not a real nav, just session context */}
    <div style={{
      height: 52, padding: "0 24px", display: "flex", alignItems: "center", gap: 14,
      borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0
    }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#fff", fontSize: 14, fontWeight: 400 }}>
        Heelar <ST2_Mark color="rgba(255,255,255,0.85)" />
      </div>
      <span style={{ color: "rgba(255,255,255,0.30)", fontSize: 12 }}>·</span>
      <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 13, fontFamily: "var(--font-heart)", fontStyle: "italic" }}>
        The Quiet Hour · with Maya
      </span>
      <span style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: ST2_AC, boxShadow: "0 0 0 4px rgba(122,138,79,0.25)" }} />
        <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 12 }}>23:14 of 50:00</span>
      </div>
    </div>

    {/* Main split — video grid on left, soft rail on right */}
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      {/* Video stage */}
      <div style={{ flex: 1, padding: "24px 12px 24px 24px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
        {/* Practitioner — big tile */}
        <VideoTile name="Maya Okafor" hue={75} label="M" status="speaking" big />
        {/* Self — small tile */}
        <VideoTile name="River" hue={210} label="R" isSelf />

        {/* Soft control bar */}
        <div style={{
          marginTop: 4, alignSelf: "center",
          display: "flex", gap: 10, padding: "10px 14px", borderRadius: 100,
          background: "rgba(255,255,255,0.05)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          {[
            { l: "Mic", on: true },
            { l: "Camera", on: true },
            { l: "Captions", on: false },
            { l: "Share", on: false },
          ].map(c => (
            <button key={c.l} style={{
              padding: "8px 14px", borderRadius: 100, border: "none",
              background: c.on ? "rgba(255,255,255,0.12)" : "transparent",
              color: c.on ? "#fff" : "rgba(255,255,255,0.65)",
              fontSize: 12.5, fontFamily: "var(--font-text)", cursor: "pointer"
            }}>{c.l}</button>
          ))}
          <span style={{ width: 1, background: "rgba(255,255,255,0.10)", margin: "0 4px" }} />
          <button style={{
            padding: "8px 16px", borderRadius: 100, border: "1px solid rgba(229,160,140,0.50)",
            background: "rgba(229,160,140,0.14)", color: "#f3c2b1",
            fontSize: 12.5, fontFamily: "var(--font-text)", fontStyle: "italic", cursor: "pointer"
          }}>Close gently</button>
        </div>
      </div>

      {/* Soft side rail — sand-tinted on dark, not bright */}
      <div style={{
        width: 320, padding: "20px 22px", flexShrink: 0,
        background: "rgba(245,239,229,0.04)", borderLeft: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexDirection: "column", gap: 22, overflow: "auto", color: "rgba(245,239,229,0.92)"
      }}>
        {/* Maya's intention for today */}
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 8 }}>MAYA'S INTENTION FOR TODAY</div>
          <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, lineHeight: 1.55 }}>
            "We'll start with breath. Then I want to hear what's been heaviest this week — without rushing to fix it."
          </div>
        </div>

        {/* Soft agenda — three movements */}
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 10 }}>WHAT WE'LL MOVE THROUGH</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { t: "Settling in", s: "10 min", state: "done" },
              { t: "What's loudest", s: "20 min", state: "now" },
              { t: "Naming what arrives", s: "15 min", state: "next" },
              { t: "Closing breath", s: "5 min", state: "next" },
            ].map(m => (
              <div key={m.t} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 9, flexShrink: 0, marginTop: 2,
                  background: m.state === "now" ? ST2_AC : "transparent",
                  border: "1.5px solid " + (m.state === "done" ? "rgba(245,239,229,0.30)" : m.state === "now" ? ST2_AC : "rgba(245,239,229,0.20)"),
                  boxShadow: m.state === "now" ? "0 0 0 4px rgba(122,138,79,0.15)" : "none"
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, opacity: m.state === "next" ? 0.55 : 1 }}>{m.t}</div>
                  <div style={{ fontSize: 11, color: "rgba(245,239,229,0.45)" }}>{m.s}{m.state === "now" ? " · we're here" : ""}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Private notes pad */}
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 8 }}>YOUR NOTES · ONLY YOU SEE THESE</div>
          <div style={{
            background: "rgba(245,239,229,0.05)", border: "1px solid rgba(245,239,229,0.10)",
            borderRadius: 10, padding: 12, fontSize: 13, lineHeight: 1.55, minHeight: 100,
            fontFamily: "var(--font-heart)", fontStyle: "italic", color: "rgba(245,239,229,0.85)"
          }}>
            the chest tightening when she asked about sunday<br/>
            — said "fine" before I checked<br/>
            <span style={{ display: "inline-block", width: 7, height: 14, background: "rgba(245,239,229,0.5)", verticalAlign: "middle", marginLeft: 1 }} />
          </div>
          <div style={{ fontSize: 11, color: "rgba(245,239,229,0.40)", marginTop: 6, fontStyle: "italic" }}>
            Saved to your private journal · Maya can't read this.
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.SessionTwin2 = { ST2_Room };
