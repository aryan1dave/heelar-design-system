/* global React */

// ════════════════════════════════════════════════════════════════
// WT3 · REPLAY (post-workshop)
// What attendees see after the live moment ends. The replay sits at
// the top, scrubbed by chapter. Below: what Anya wrote, what others
// took, the practices to carry, and the open invitation to come back.
// ════════════════════════════════════════════════════════════════

const WTA3 = window.WorkshopTwinAtoms;
const { WS_ACCENT: WT3_AC, WS_ACCENT_SOFT: WT3_ACS, WS_TopNav: WT3_Nav, WSAv: WT3_Av, WSMark: WT3_Mark, WSCard: WT3_Card } = WTA3;

const WT3_INK = "var(--ink-900)";
const WT3_F2 = "var(--fg-2)";
const WT3_F3 = "var(--fg-3)";
const WT3_F4 = "var(--fg-4)";
const WT3_S50 = "var(--sand-50)";
const WT3_S100 = "var(--sand-100)";
const WT3_S200 = "var(--sand-200)";

const WT3_Replay = () => (
  <div style={{ width: "100%", height: "100%", background: WT3_S50, display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "var(--font-text)" }}>
    <WT3_Nav active="Workshops" />
    <div style={{ flex: 1, overflow: "auto" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "44px 40px 80px" }}>

        {/* Eyebrow */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: WT3_AC, fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, marginBottom: 12 }}>
          <WT3_Mark color={WT3_AC} /> <span>Replay · Saturday's workshop, available for 30 days</span>
        </div>

        <h1 style={{ fontFamily: "var(--font-text)", fontWeight: 300, fontSize: 36, lineHeight: 1.18, letterSpacing: "-0.02em", color: WT3_INK, margin: "0 0 14px", maxWidth: 720 }}>
          Holding Hard Conversations <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: WT3_AC, fontWeight: 400 }}>— what we made together.</em>
        </h1>

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <WT3_Av size={32} hue={25} label="A" />
          <div style={{ fontSize: 13.5, color: WT3_F3 }}>With Anya · 89 minutes · 47 of us in the room</div>
        </div>

        {/* Player */}
        <WT3_Card style={{ overflow: "hidden", marginBottom: 28 }}>
          <div style={{
            position: "relative",
            aspectRatio: "16/9",
            background: `linear-gradient(135deg, hsl(20,38%,42%), hsl(35,32%,28%))`,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: 36,
              background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.30)",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#fff"
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <div style={{ position: "absolute", left: 20, bottom: 20, color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14 }}>
              "Notice where the breath catches…"
            </div>
            <div style={{ position: "absolute", right: 20, bottom: 20, color: "rgba(255,255,255,0.7)", fontSize: 11.5 }}>00:00 / 1:29:14</div>
          </div>
          {/* Chapter scrubber */}
          <div style={{ padding: "16px 22px", borderTop: "1px solid " + WT3_S100 }}>
            <div style={{ fontSize: 11, color: WT3_F4, marginBottom: 10, letterSpacing: "0.04em" }}>FIVE MOVEMENTS · JUMP TO ANY</div>
            <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
              {[
                { t: "Arriving", time: "00:00" },
                { t: "The body's no", time: "12:40" },
                { t: "Practice 2 · staying yours", time: "34:18" },
                { t: "Small-group rehearsal", time: "58:05" },
                { t: "Closing", time: "1:18:40" },
              ].map((c, i) => (
                <div key={i} style={{
                  flex: "1 0 auto", padding: "10px 14px",
                  background: i === 2 ? WT3_ACS : WT3_S50,
                  border: "1px solid " + (i === 2 ? WT3_AC : WT3_S100),
                  borderRadius: 10, cursor: "pointer", minWidth: 140
                }}>
                  <div style={{ fontSize: 12.5, color: WT3_INK, fontWeight: 500 }}>{c.t}</div>
                  <div style={{ fontSize: 11, color: WT3_F4, marginTop: 2 }}>{c.time}</div>
                </div>
              ))}
            </div>
          </div>
        </WT3_Card>

        {/* Two-column body */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 32, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>

            {/* Anya's note */}
            <WT3_Card style={{ padding: "26px 28px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 12 }}>FROM ANYA · WRITTEN AFTER WE CLOSED</div>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: WT3_INK, margin: "0 0 14px" }}>
                Thank you for the room you held with me. The honesty in the chat
                was unusual — most workshops the second-half quiet means people
                left. Here it meant people were sitting with something. I felt it.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: WT3_INK, margin: 0 }}>
                If one practice is going to follow you home, let it be the exhale.
                Hard conversations don't get easier — but you can stay yours through them. — A.
              </p>
            </WT3_Card>

            {/* Practices to carry */}
            <WT3_Card style={{ padding: "24px 28px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 14 }}>THREE PRACTICES TO CARRY</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { t: "The slow exhale", s: "Before any answer that feels charged. One full breath out — the truer word usually arrives in the pause." },
                  { t: "Naming the body's no", s: "When the chest tightens or the jaw locks, that's information. Not refusal — recognition." },
                  { t: "Staying yours", s: "You can hear someone fully without abandoning yourself. Both at once. That was the whole workshop." },
                ].map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                      background: WT3_ACS, color: WT3_AC,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14
                    }}>{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 14.5, color: WT3_INK, marginBottom: 3, fontWeight: 500 }}>{p.t}</div>
                      <div style={{ fontSize: 13.5, color: WT3_F3, lineHeight: 1.55 }}>{p.s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </WT3_Card>

            {/* What others took (light-touch echo wall) */}
            <WT3_Card style={{ padding: "22px 26px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 14 }}>WHAT OTHERS WROTE DOWN · 23 SHARED</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { t: "I keep saying 'fine' before I check.", w: "Jules" },
                  { t: "the exhale changes everything", w: "Kit" },
                  { t: "I get to stay myself in the room.", w: "Sam" },
                  { t: "It's not refusal — it's recognition.", w: "Lin" },
                ].map((q, i) => (
                  <div key={i} style={{ paddingLeft: 14, borderLeft: "2px solid " + WT3_S200 }}>
                    <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: WT3_F2, lineHeight: 1.5 }}>"{q.t}"</div>
                    <div style={{ fontSize: 11.5, color: WT3_F4, marginTop: 4 }}>— {q.w}</div>
                  </div>
                ))}
              </div>
            </WT3_Card>
          </div>

          {/* Aside */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18, position: "sticky", top: 24 }}>

            {/* Download / share */}
            <WT3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 12 }}>YOURS TO KEEP</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {[
                  { t: "Replay", s: "Available 30 days" },
                  { t: "Audio only · 87 MB", s: "For the walk" },
                  { t: "Anya's worksheet", s: "PDF · 4 pages" },
                  { t: "Transcript", s: "If you'd like to read it" },
                ].map((r, i) => (
                  <div key={i} style={{
                    padding: "10px 12px", borderRadius: 10,
                    background: WT3_S50, border: "1px solid " + WT3_S100,
                    display: "flex", alignItems: "center", gap: 10, cursor: "pointer"
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, color: WT3_INK, fontWeight: 500 }}>{r.t}</div>
                      <div style={{ fontSize: 11, color: WT3_F4 }}>{r.s}</div>
                    </div>
                    <span style={{ fontSize: 13, color: WT3_F4 }}>↓</span>
                  </div>
                ))}
              </div>
            </WT3_Card>

            {/* Next from Anya */}
            <WT3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 10 }}>NEXT FROM ANYA</div>
              <div style={{ fontSize: 14.5, color: WT3_INK, lineHeight: 1.4, marginBottom: 6, fontWeight: 500 }}>
                When the No Has to Land
              </div>
              <div style={{ fontSize: 12.5, color: WT3_F3, lineHeight: 1.55, marginBottom: 14 }}>
                A 4-week circle picking up where this workshop ends. Smaller room — 12 of us at most.
              </div>
              <button style={{ width: "100%", padding: "10px 14px", borderRadius: 100, border: "none", background: WT3_AC, color: "#fff", fontSize: 13, fontFamily: "var(--font-text)", cursor: "pointer", marginBottom: 8 }}>Read more →</button>
            </WT3_Card>

            {/* Reflection */}
            <WT3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: WT3_F4, marginBottom: 10 }}>HOW WAS THIS FOR YOU?</div>
              <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                {["Held", "Useful", "Hard", "Surprising", "Quiet"].map(t => (
                  <span key={t} style={{ padding: "5px 11px", borderRadius: 100, background: WT3_S100, fontSize: 11.5, color: WT3_F2, cursor: "pointer" }}>{t}</span>
                ))}
              </div>
              <button style={{ width: "100%", padding: "9px 12px", borderRadius: 100, border: "1px solid " + WT3_S200, background: "transparent", fontSize: 12, color: WT3_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Send Anya a private note</button>
            </WT3_Card>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.WorkshopTwin3 = { WT3_Replay };
