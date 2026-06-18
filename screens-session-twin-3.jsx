/* global React */

// ════════════════════════════════════════════════════════════════
// ST3 · RECAP (post-session)
// What the client lands on after the session ends. Written like a
// letter, not a dashboard. The recording (if Maya shared it), the
// notes Maya wrote for them, the practices to carry, and a quiet
// "book the next one" — never pushy, always optional.
// ════════════════════════════════════════════════════════════════

const STA3 = window.SessionTwinAtoms;
const ST3_AC = STA3.SESSION_ACCENT;
const ST3_ACS = STA3.SESSION_ACCENT_SOFT;
const ST3_Nav = STA3.ClientTopNav;
const ST3_Av = STA3.Av;
const ST3_Mark = STA3.HeelarMark;

const ST3_INK = "var(--ink-900)";
const ST3_F2 = "var(--fg-2)";
const ST3_F3 = "var(--fg-3)";
const ST3_F4 = "var(--fg-4)";
const ST3_S50 = "var(--sand-50)";
const ST3_S100 = "var(--sand-100)";
const ST3_S200 = "var(--sand-200)";

const ST3_Card = ({ children, style }) => (
  <div style={{
    background: "#fff", border: "1px solid " + ST3_S100, borderRadius: 14,
    boxShadow: "0 1px 2px rgba(26,23,16,0.04)",
    ...(style || {}) }}>{children}</div>
);

const ST3_Recap = () => (
  <div style={{ width: "100%", height: "100%", background: ST3_S50, display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "var(--font-text)" }}>
    <ST3_Nav active="Sessions" />
    <div style={{ flex: 1, overflow: "auto" }}>
      <div style={{ maxWidth: 940, margin: "0 auto", padding: "48px 40px 80px" }}>

        {/* Eyebrow + title block — letter from Maya feel */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: ST3_AC, fontSize: 13, fontWeight: 500, letterSpacing: "0.02em", textTransform: "uppercase", marginBottom: 12 }}>
          <ST3_Mark color={ST3_AC} /> <span>After our session · Tuesday</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-text)", fontWeight: 300, fontSize: 36, lineHeight: 1.18, letterSpacing: "-0.02em", color: ST3_INK, margin: "0 0 14px", maxWidth: 640 }}>
          A few things to <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: ST3_AC, fontWeight: 400 }}>carry forward,</em> River.
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 36 }}>
          <ST3_Av size={32} hue={75} label="M" />
          <div style={{ fontSize: 13.5, color: ST3_F3 }}>From Maya · sent 12 minutes after we closed</div>
        </div>

        {/* Two-column: letter / aside */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 36, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Maya's note */}
            <ST3_Card style={{ padding: "26px 28px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 12 }}>WHAT I HEARD</div>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: ST3_INK, margin: "0 0 14px" }}>
                You came in tired. Not the surface kind — the kind that's been
                building since the move. When I asked about Sunday, the chest
                tightened before the words came. We sat with that.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: ST3_INK, margin: "0 0 14px" }}>
                What landed for me: <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>"fine" is the word you reach for when you don't have time to feel the real one.</em> That's worth noticing. It's also not a problem to fix this week.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: ST3_INK, margin: 0 }}>
                Take care of yourself. — M.
              </p>
            </ST3_Card>

            {/* Practices to carry */}
            <ST3_Card style={{ padding: "24px 28px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 14 }}>TO CARRY THIS WEEK</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { t: "Notice when 'fine' shows up.", s: "Just notice. No need to do anything with it. We can talk about what's underneath next time." },
                  { t: "One slow exhale before answering.", s: "Especially with people who matter. Gives the truer word a chance to arrive." },
                  { t: "Tuesday morning page (optional).", s: "If it helps to write before our next session, the prompt is on your journal." },
                ].map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                      background: ST3_ACS, color: ST3_AC,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14
                    }}>{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 14.5, color: ST3_INK, marginBottom: 3, fontWeight: 500 }}>{p.t}</div>
                      <div style={{ fontSize: 13.5, color: ST3_F3, lineHeight: 1.55 }}>{p.s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ST3_Card>

            {/* Recording, if shared */}
            <ST3_Card style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 90, height: 56, borderRadius: 10, flexShrink: 0,
                background: `linear-gradient(135deg, hsl(75,22%,42%), hsl(95,28%,28%))`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "rgba(255,255,255,0.85)"
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, color: ST3_INK, fontWeight: 500, marginBottom: 3 }}>Session recording — 47:32</div>
                <div style={{ fontSize: 12.5, color: ST3_F3 }}>
                  Maya shared this one with you. Available for 30 days.
                </div>
              </div>
              <button style={{ padding: "9px 16px", borderRadius: 100, border: "1px solid " + ST3_S200, background: "#fff", fontSize: 12.5, color: ST3_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Listen back</button>
            </ST3_Card>

            {/* Your private notes — collapsed echo from session */}
            <ST3_Card style={{ padding: "22px 24px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 10 }}>YOUR PRIVATE NOTES · ONLY YOU SEE THESE</div>
              <div style={{
                fontFamily: "var(--font-heart)", fontStyle: "italic",
                fontSize: 14.5, lineHeight: 1.6, color: ST3_F2,
                paddingLeft: 14, borderLeft: "2px solid " + ST3_S200
              }}>
                the chest tightening when she asked about sunday<br/>
                — said "fine" before I checked
              </div>
              <button style={{ marginTop: 14, padding: "8px 14px", borderRadius: 100, border: "1px solid " + ST3_S200, background: "transparent", fontSize: 12.5, color: ST3_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Open in journal</button>
            </ST3_Card>
          </div>

          {/* Aside */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18, position: "sticky", top: 24 }}>

            {/* Next session */}
            <ST3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 10 }}>WHEN YOU'RE READY</div>
              <div style={{ fontSize: 15, color: ST3_INK, lineHeight: 1.4, marginBottom: 6, fontWeight: 500 }}>
                Same time next Tuesday?
              </div>
              <div style={{ fontSize: 13, color: ST3_F3, lineHeight: 1.55, marginBottom: 14 }}>
                Maya keeps Tuesdays at 4 open for you. No pressure to book — only when it feels right.
              </div>
              <button style={{ width: "100%", padding: "10px 14px", borderRadius: 100, border: "none", background: ST3_AC, color: "#fff", fontSize: 13, fontFamily: "var(--font-text)", cursor: "pointer", marginBottom: 8 }}>Book next Tuesday →</button>
              <button style={{ width: "100%", padding: "10px 14px", borderRadius: 100, border: "1px solid " + ST3_S200, background: "transparent", fontSize: 12.5, color: ST3_F3, fontFamily: "var(--font-text)", cursor: "pointer" }}>Pick another time</button>
            </ST3_Card>

            {/* Reflect */}
            <ST3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 10 }}>HOW WAS THIS FOR YOU?</div>
              <div style={{ fontSize: 13, color: ST3_F3, lineHeight: 1.55, marginBottom: 12 }}>
                A few words, only if you'd like. Helps Maya tend the work.
              </div>
              <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                {["Held", "Heard", "Tender", "Hard", "Surprising"].map(t => (
                  <span key={t} style={{ padding: "5px 11px", borderRadius: 100, background: ST3_S100, fontSize: 11.5, color: ST3_F2, cursor: "pointer" }}>{t}</span>
                ))}
              </div>
              <button style={{ width: "100%", padding: "9px 12px", borderRadius: 100, border: "1px solid " + ST3_S200, background: "transparent", fontSize: 12, color: ST3_INK, fontFamily: "var(--font-text)", cursor: "pointer" }}>Leave a private reflection</button>
            </ST3_Card>

            {/* Resources Maya pinned */}
            <ST3_Card style={{ padding: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.02em", color: ST3_F4, marginBottom: 10 }}>MAYA PINNED</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <div style={{ fontSize: 13, color: ST3_INK, marginBottom: 2 }}>Naming the body's no</div>
                  <div style={{ fontSize: 11.5, color: ST3_F4 }}>Article · 6 min read</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: ST3_INK, marginBottom: 2 }}>Box breath · 4 minutes</div>
                  <div style={{ fontSize: 11.5, color: ST3_F4 }}>Audio · for the tight Sundays</div>
                </div>
              </div>
            </ST3_Card>
          </div>
        </div>
      </div>
    </div>
  </div>
);

window.SessionTwin3 = { ST3_Recap };
