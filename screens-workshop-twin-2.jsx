/* global React */

// ════════════════════════════════════════════════════════════════
// WT2 · LIVE WORKSHOP (attendee POV)
// Mid-workshop. Anya on the big tile, attendee gallery strip, current
// practice prompt centered, soft chat rail, agenda on the side.
// Dark surface like Session room but with workshop's group warmth.
// ════════════════════════════════════════════════════════════════

const WTA2 = window.WorkshopTwinAtoms;
const { WS_ACCENT: WT2_AC, WSAv: WT2_Av, WSMark: WT2_Mark } = WTA2;

const WT2_Tile = ({ name, hue, label, big, isHost }) => (
  <div style={{
    position: "relative",
    background: `linear-gradient(155deg, hsl(${hue},32%,40%), hsl(${(hue + 30) % 360},28%,22%))`,
    borderRadius: big ? 16 : 10,
    overflow: "hidden",
    flex: big ? "1 1 auto" : "0 0 auto",
    width: big ? "auto" : 120,
    height: big ? "100%" : 84,
    display: "flex", alignItems: "center", justifyContent: "center",
    border: isHost ? "2px solid " + WT2_AC : "1px solid rgba(255,255,255,0.06)",
  }}>
    <div style={{
      width: big ? 130 : 44, height: big ? 130 : 44, borderRadius: "50%",
      background: `radial-gradient(circle at 35% 30%, hsl(${hue},38%,72%), hsl(${hue},28%,42%) 70%)`,
      boxShadow: "inset 0 -16px 28px rgba(0,0,0,0.25)",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "rgba(255,255,255,0.88)", fontSize: big ? 46 : 18, fontWeight: 300, fontFamily: "var(--font-text)"
    }}>{label}</div>
    <div style={{
      position: "absolute", bottom: 6, left: 6,
      padding: "3px 8px", borderRadius: 100,
      background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)",
      color: "#fff", fontSize: big ? 12 : 10
    }}>{name}{isHost ? " · host" : ""}</div>
  </div>
);

const WT2_Live = () => (
  <div style={{
    width: "100%", height: "100%", overflow: "hidden",
    background: "#181612",
    display: "flex", flexDirection: "column",
    fontFamily: "var(--font-text)"
  }}>
    {/* Top bar */}
    <div style={{
      height: 52, padding: "0 24px", display: "flex", alignItems: "center", gap: 14,
      borderBottom: "1px solid rgba(255,255,255,0.06)", flexShrink: 0
    }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#fff", fontSize: 14, fontWeight: 400 }}>
        Heelar <WT2_Mark color="rgba(255,255,255,0.85)" />
      </div>
      <span style={{ color: "rgba(255,255,255,0.30)", fontSize: 12 }}>·</span>
      <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 13, fontFamily: "var(--font-heart)", fontStyle: "italic" }}>
        Holding Hard Conversations · with Anya
      </span>
      <span style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "#e85d4d", boxShadow: "0 0 0 4px rgba(232,93,77,0.20)" }} />
        <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 12 }}>LIVE · 38:24 of 90:00</span>
      </div>
      <span style={{ color: "rgba(255,255,255,0.50)", fontSize: 12 }}>· 47 here</span>
    </div>

    {/* Main grid: left agenda · center stage · right chat */}
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "240px 1fr 300px", overflow: "hidden" }}>

      {/* Left — agenda */}
      <div style={{ padding: "20px 18px", borderRight: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 16, color: "rgba(245,239,229,0.92)", overflow: "auto" }}>
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 10 }}>WHERE WE ARE</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { t: "Arriving · what we carry", state: "done" },
              { t: "The body's no", state: "done" },
              { t: "Practice 2 · staying yours", state: "now" },
              { t: "Small-group rehearsal", state: "next" },
              { t: "Closing · what we'll take", state: "next" },
            ].map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
                <div style={{
                  width: 8, height: 8, borderRadius: 4, marginTop: 6, flexShrink: 0,
                  background: m.state === "now" ? WT2_AC : m.state === "done" ? "rgba(245,239,229,0.40)" : "transparent",
                  border: m.state === "next" ? "1.5px solid rgba(245,239,229,0.20)" : "none"
                }} />
                <div style={{ fontSize: 12.5, opacity: m.state === "next" ? 0.55 : 1 }}>{m.t}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 8 }}>RIGHT NOW</div>
          <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13.5, lineHeight: 1.55 }}>
            "Notice where the breath catches. That's the place to soften — not the words."
          </div>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)", marginBottom: 6 }}>HAND IS RAISED · 3</div>
          <div style={{ fontSize: 11.5, color: "rgba(245,239,229,0.65)", lineHeight: 1.5 }}>
            Anya will come back to held questions in the closing.
          </div>
        </div>
      </div>

      {/* Center — stage */}
      <div style={{ display: "flex", flexDirection: "column", padding: "20px 22px", gap: 12, overflow: "hidden" }}>
        {/* Big host tile */}
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <WT2_Tile name="Anya Petrov" hue={25} label="A" big isHost />
        </div>

        {/* Prompt overlay band */}
        <div style={{
          padding: "14px 22px", borderRadius: 14,
          background: "rgba(199,93,42,0.14)", border: "1px solid rgba(199,93,42,0.35)",
          color: "rgba(255,255,255,0.92)"
        }}>
          <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(255,209,180,0.85)", marginBottom: 6 }}>PRACTICE 2 · TRY THIS NOW</div>
          <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 17, lineHeight: 1.45 }}>
            One slow exhale before you answer. Notice what arrives in the pause.
          </div>
        </div>

        {/* Attendee strip */}
        <div style={{ display: "flex", gap: 8, overflow: "hidden" }}>
          {[
            { h: 200, l: "J" }, { h: 320, l: "K" }, { h: 80, l: "S" },
            { h: 160, l: "L" }, { h: 270, l: "T" }, { h: 120, l: "P" },
            { h: 220, l: "C" }, { h: 50, l: "B" },
          ].map((a, i) => <WT2_Tile key={i} name={a.l + "."} hue={a.h} label={a.l} />)}
          <div style={{
            width: 60, height: 84, borderRadius: 10, flexShrink: 0,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "rgba(245,239,229,0.65)", fontSize: 12
          }}>+39</div>
        </div>

        {/* Soft control bar */}
        <div style={{
          alignSelf: "center",
          display: "flex", gap: 10, padding: "10px 14px", borderRadius: 100,
          background: "rgba(255,255,255,0.05)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          {[
            { l: "Mic", on: false },
            { l: "Camera", on: false },
            { l: "Captions", on: true },
            { l: "Raise hand", on: false },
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
          }}>Step away</button>
        </div>
      </div>

      {/* Right — chat */}
      <div style={{
        borderLeft: "1px solid rgba(255,255,255,0.06)", padding: "16px 18px",
        display: "flex", flexDirection: "column", gap: 14, color: "rgba(245,239,229,0.92)",
        overflow: "hidden"
      }}>
        <div style={{ fontSize: 10.5, letterSpacing: "0.04em", color: "rgba(245,239,229,0.55)" }}>
          THE ROOM · soft conversation
        </div>
        <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { who: "Jules", h: 200, t: "the exhale thing landed. didn't realize i was holding it." },
            { who: "Kit", h: 320, t: "this is hard in the best way", italic: true },
            { who: "Anya", h: 25, t: "Beautifully said, Kit. You can let it be hard.", host: true },
            { who: "Sam", h: 80, t: "noticing the tightness — staying with it." },
            { who: "Lin", h: 160, t: "thank you for keeping cameras optional 🌿" },
            { who: "Tomás", h: 270, t: "i need to write this one down" },
          ].map((m, i) => (
            <div key={i}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                <WT2_Av size={18} hue={m.h} label={m.who[0]} />
                <span style={{ fontSize: 11.5, fontWeight: 500, color: m.host ? WT2_AC : "rgba(245,239,229,0.85)" }}>
                  {m.who}{m.host ? " · host" : ""}
                </span>
              </div>
              <div style={{
                fontSize: 12.5, lineHeight: 1.5,
                color: m.host ? "rgba(255,255,255,0.95)" : "rgba(245,239,229,0.78)",
                fontFamily: m.italic ? "var(--font-heart)" : "var(--font-text)",
                fontStyle: m.italic ? "italic" : "normal",
                paddingLeft: 24
              }}>{m.t}</div>
            </div>
          ))}
        </div>
        <div style={{
          borderRadius: 10, padding: "10px 12px",
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)",
          display: "flex", alignItems: "center", gap: 8
        }}>
          <span style={{ fontSize: 12, color: "rgba(245,239,229,0.50)", fontStyle: "italic", flex: 1 }}>
            something to add — only what feels right…
          </span>
          <span style={{ fontSize: 11, color: "rgba(245,239,229,0.40)" }}>↵</span>
        </div>
      </div>
    </div>
  </div>
);

window.WorkshopTwin2 = { WT2_Live };
