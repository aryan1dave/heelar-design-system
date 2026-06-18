/* global React */

// ════════════════════════════════════════════════════════════════
// CLIENT TWIN — what students see when the Inner Child course is live
// CT1 · Course detail (pre-enrollment marketing page)
// CT2 · Course room (post-enrollment dashboard)
// CT3 · Lesson player (the actual student lesson view)
// Lifted from CourseDetailPage / ContentPlayer source — uses real
// Heelar voice: sand surfaces, royale-green/purple-900, Lora italics.
// ════════════════════════════════════════════════════════════════

const PURPLE = "var(--purple-900)";
const SAND_50 = "var(--sand-50)";
const SAND_100 = "var(--sand-100)";
const SAND_200 = "var(--sand-200)";
const FG1 = "var(--fg-1)";
const FG3 = "var(--fg-3)";
const FG2 = "var(--fg-2)";
const FG4 = "var(--fg-4)";

// Mini Heelar top nav strip (web header) — keeps the twin grounded.
const ClientTopNav = ({ active = "Discover" }) => (
  <div style={{
    height: 56, background: "#fff", borderBottom: "1px solid " + SAND_200,
    display: "flex", alignItems: "center", gap: 24, padding: "0 32px", flexShrink: 0,
  }}>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400, color: FG1, letterSpacing: "-0.01em" }}>
      Heelar<span style={{ color: "var(--royale-green)", marginLeft: 2 }}>✦</span>
    </div>
    <div style={{ display: "flex", gap: 18, fontSize: 13 }}>
      {["For You", "Content", "Discover", "Bazaar"].map(l => (
        <span key={l} style={{ color: l === active ? FG1 : FG4, fontWeight: l === active ? 500 : 400, cursor: "pointer" }}>{l}</span>
      ))}
    </div>
    <span style={{ flex: 1 }} />
    <span style={{ fontSize: 12, color: FG4 }}>🔍</span>
    <span style={{ fontSize: 12, color: FG4 }}>🔔</span>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: "linear-gradient(135deg, var(--royale-green), var(--purple-900))", color: "#fff", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>S</div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// CT1 — Course detail page (pre-enrollment)
// ════════════════════════════════════════════════════════════════
const CT1_CourseDetail = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: SAND_50, fontFamily: "var(--font-text)", color: FG1 }}>
    <ClientTopNav />
    <div style={{ flex: 1, overflowY: "auto" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "20px 40px 60px" }}>
        {/* Back row */}
        <div style={{ fontSize: 12, color: FG4, marginBottom: 16, cursor: "pointer" }}>← Back to courses</div>

        {/* Title row */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, marginBottom: 18 }}>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 300,
            lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0, flex: 1,
          }}>
            Inner Child — <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: PURPLE }}>a 6-week journey home</em>
          </h1>
          <button style={{ background: "transparent", border: "1px solid " + SAND_200, padding: "7px 14px", borderRadius: 99, fontSize: 12, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>↗ Share</button>
          <button style={{ background: "transparent", border: "1px solid " + SAND_200, padding: "7px 14px", borderRadius: 99, fontSize: 12, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>♡ Save</button>
        </div>

        {/* Bento gallery */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 6, height: 280, borderRadius: 16, overflow: "hidden", marginBottom: 28, position: "relative" }}>
          <div style={{
            background: "linear-gradient(135deg, var(--purple-900), var(--purple-300) 70%, var(--orange-100))",
            position: "relative", display: "flex", alignItems: "flex-end", padding: 20,
          }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
              width: 56, height: 56, borderRadius: 28, background: "rgba(255,255,255,0.95)", color: PURPLE,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
            }}>▶</div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Watch trailer · 1:24</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 6 }}>
            {[
              "linear-gradient(135deg, var(--royale-green), var(--green-500))",
              "linear-gradient(135deg, #f4ead8, var(--orange-100))",
              "linear-gradient(135deg, var(--purple-300), var(--purple-50))",
              "linear-gradient(135deg, var(--green-50), var(--green-500))",
            ].map((bg, i) => <div key={i} style={{ background: bg }} />)}
          </div>
          <button style={{
            position: "absolute", bottom: 16, right: 20,
            background: "rgba(255,255,255,0.95)", border: "none", padding: "8px 14px",
            borderRadius: 8, fontSize: 12, fontWeight: 500, color: FG1, cursor: "pointer", fontFamily: "inherit",
          }}>Show all photos</button>
        </div>

        {/* Two col */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 56 }}>
          {/* Left content */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase",
                color: PURPLE, background: "var(--purple-50)", padding: "4px 10px", borderRadius: 4,
              }}>Course</span>
              <span style={{ fontSize: 12, color: FG4 }}>Inner work · 4 modules · 9 lessons · self-paced</span>
            </div>

            {/* Practitioner row */}
            <div style={{
              display: "flex", alignItems: "center", gap: 14, padding: "16px 0",
              borderTop: "1px solid " + SAND_200, borderBottom: "1px solid " + SAND_200, marginBottom: 24,
            }}>
              <div style={{ width: 48, height: 48, borderRadius: 24, background: "linear-gradient(135deg, var(--royale-green), var(--purple-900))", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Gaurav Harchwani</div>
                <div style={{ fontSize: 12, color: FG4 }}>Sound healer · 5 years · Ubud, Bali</div>
                <div style={{ fontSize: 11, color: "var(--royale-green)", marginTop: 2, cursor: "pointer" }}>View full profile →</div>
              </div>
              <button style={{ background: "transparent", border: "1px solid " + SAND_200, padding: "6px 14px", borderRadius: 99, fontSize: 12, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>Follow</button>
              <button style={{ background: "transparent", border: "1px solid " + SAND_200, padding: "6px 10px", borderRadius: 99, fontSize: 12, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>✉</button>
            </div>

            {/* Highlights grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>
              {[
                ["○", "Self-paced — start anytime", "Move through 2.4h of video at your own speed"],
                ["▶", "Video, audio & journaling", "Mixed lessons to suit different inner seasons"],
                ["▤", "Downloadable resources", "Worksheets and prompts with each module"],
                ["◉", "Two live group calls", "Sit with the practitioner and a small cohort"],
              ].map(([g, t, s], i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 6, background: "var(--purple-50)", color: PURPLE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{g}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{t}</div>
                    <div style={{ fontSize: 12, color: FG4, lineHeight: 1.5 }}>{s}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ height: 1, background: SAND_200, margin: "28px 0" }} />

            <p style={{
              fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 18,
              fontWeight: 300, lineHeight: 1.45, color: FG1, margin: "0 0 16px",
            }}>
              Six weeks of guided practice — short videos, daily prompts, two live calls — designed to soften the edges around your earliest wounds.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: FG3, margin: "0 0 12px" }}>
              We move slowly. There's no homework you must finish. By week 6 you'll have built three reliable practices for re-parenting yourself, met your younger self with compassion, and made peace with one core wound.
            </p>
            <span style={{ fontSize: 13, color: "var(--royale-green)", cursor: "pointer" }}>Show more →</span>

            <div style={{ height: 1, background: SAND_200, margin: "32px 0" }} />

            {/* Curriculum */}
            <div style={{ fontSize: 18, fontWeight: 400, fontFamily: "var(--font-display)", marginBottom: 4 }}>Curriculum</div>
            <div style={{ fontSize: 12, color: FG4, marginBottom: 16 }}>4 modules · 9 lessons · 2h 38m · self-paced</div>

            {[
              {
                n: 1, t: "Meeting the inner child", meta: "4 lessons · 38 min", open: true,
                l: [
                  { k: "video", t: "Welcome", m: "4 min", preview: true },
                  { k: "video", t: "Who is the inner child?", m: "12 min" },
                  { k: "audio", t: "First-meeting meditation", m: "18 min" },
                  { k: "text", t: "Journal: My earliest memory", m: "Reflection" },
                ],
              },
              {
                n: 2, t: "Listening", meta: "3 lessons · 1h 36m", open: false,
                l: [],
              },
            ].map(m => (
              <div key={m.n} style={{ border: "1px solid " + SAND_200, borderRadius: 10, marginBottom: 8, background: "#fff", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer" }}>
                  <span style={{ fontFamily: "var(--font-system)", fontSize: 11, color: FG4, width: 30 }}>0{m.n}</span>
                  <strong style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{m.t}</strong>
                  <span style={{ fontSize: 12, color: FG4 }}>{m.meta}</span>
                  <span style={{ color: FG4, fontSize: 12 }}>{m.open ? "▾" : "▸"}</span>
                </div>
                {m.open && (
                  <div style={{ borderTop: "1px solid " + SAND_100 }}>
                    {m.l.map((l, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 16px 11px 50px", borderTop: i ? "1px solid " + SAND_100 : "none", fontSize: 13 }}>
                        <span style={{ fontSize: 11, color: PURPLE }}>{l.k === "video" ? "▶" : l.k === "audio" ? "♪" : "✎"}</span>
                        <span style={{ flex: 1, color: FG3 }}>{l.t}</span>
                        {l.preview && <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--royale-green)", background: "var(--green-50)", padding: "2px 6px", borderRadius: 3 }}>Preview</span>}
                        <span style={{ fontSize: 11, color: FG4 }}>{l.m}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right enrollment card */}
          <div style={{ position: "sticky", top: 20, alignSelf: "start" }}>
            <div style={{ background: "#fff", border: "1px solid " + SAND_200, borderRadius: 14, padding: 22, boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid " + SAND_100 }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: "linear-gradient(135deg, var(--royale-green), var(--purple-900))" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>Gaurav Harchwani</div>
                  <div style={{ fontSize: 11, color: FG4 }}>Sound healer · <span style={{ color: "var(--orange-500)" }}>★</span> 4.9</div>
                </div>
              </div>

              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 10 }}>What's included</div>
              {[
                ["▶", "6 video lessons"],
                ["♪", "2 audio meditations"],
                ["✎", "Journaling prompts each week"],
                ["◉", "2 live group calls"],
                ["▤", "Downloadable resources"],
              ].map(([g, t], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0", fontSize: 12, color: FG3 }}>
                  <span style={{ color: PURPLE, fontSize: 11, width: 14 }}>{g}</span>{t}
                </div>
              ))}

              <button style={{
                width: "100%", marginTop: 18, padding: "14px 16px", border: "none",
                background: PURPLE, color: "#fff", borderRadius: 99,
                fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
              }}>Enroll · $240</button>
              <button style={{
                width: "100%", marginTop: 8, padding: "10px 16px",
                border: "1px solid " + SAND_200, background: "transparent", color: FG3, borderRadius: 99,
                fontSize: 12, cursor: "pointer", fontFamily: "inherit",
              }}>▶ Preview Welcome lesson</button>

              <div style={{ marginTop: 14, padding: "10px 12px", background: SAND_50, borderRadius: 8, display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: FG4 }}>
                <div style={{ display: "flex" }}>
                  {[0, 1, 2].map(i => <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: ["var(--royale-green)", "var(--purple-900)", "var(--orange-500)"][i], border: "2px solid #fff", marginLeft: i ? -6 : 0 }} />)}
                </div>
                23 students enrolled
              </div>

              <div style={{ marginTop: 14, fontSize: 11, color: FG4, lineHeight: 1.7 }}>
                <div>○ Start anytime · self-paced</div>
                <div>○ 30-day money-back guarantee</div>
                <div>○ Secure payment via Stripe</div>
              </div>
            </div>

            {/* annotator note */}
            <div style={{ marginTop: 14, padding: 12, background: "var(--purple-50)", borderRadius: 8, fontSize: 11, color: PURPLE, lineHeight: 1.5 }}>
              <strong style={{ display: "block", marginBottom: 3 }}>What students see</strong>
              Pre-enrollment view. Curriculum is teased; lessons are gated until enrollment, except the one marked Preview.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// CT2 — Course room (post-enrollment dashboard)
// ════════════════════════════════════════════════════════════════
const CT2_CourseRoom = () => {
  const modules = [
    {
      n: 1, t: "Meeting the inner child", meta: "4 lessons · 38 min", state: "open", progress: 75,
      l: [
        { k: "video", t: "Welcome", m: "4 min", state: "done" },
        { k: "video", t: "Who is the inner child?", m: "12 min", state: "done" },
        { k: "audio", t: "First-meeting meditation", m: "18 min", state: "current" },
        { k: "text", t: "Journal: My earliest memory", m: "Reflection", state: "todo" },
      ],
    },
    {
      n: 2, t: "Listening", meta: "Opens Mon, Apr 22", state: "scheduled", progress: 0,
      l: [],
    },
    {
      n: 3, t: "Tending wounds", meta: "Opens Mon, Apr 29", state: "locked", progress: 0,
      l: [],
    },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: SAND_50, fontFamily: "var(--font-text)" }}>
      <ClientTopNav active="Content" />
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Soft hero strip */}
        <div style={{
          background: "linear-gradient(180deg, var(--purple-50), " + SAND_50 + ")",
          padding: "32px 40px 24px",
          borderBottom: "1px solid " + SAND_200,
        }}>
          <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: PURPLE, marginBottom: 8 }}>Your course room</div>
            <h1 style={{
              fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 300,
              lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0, color: FG1,
            }}>Inner Child — <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: PURPLE }}>a 6-week journey home</em></h1>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 16, fontSize: 13, color: FG3 }}>
              <span><strong style={{ color: FG1, fontWeight: 500 }}>Day 6</strong> of 42</span>
              <span style={{ width: 1, height: 14, background: SAND_200 }} />
              <span><strong style={{ color: FG1, fontWeight: 500 }}>3</strong> of 9 lessons</span>
              <span style={{ width: 1, height: 14, background: SAND_200 }} />
              <span><strong style={{ color: FG1, fontWeight: 500 }}>Module 1</strong> in progress</span>
              <span style={{ flex: 1 }} />
              <span style={{ fontSize: 12, color: FG4 }}>Last visited <em style={{ fontStyle: "normal", color: FG3 }}>yesterday, 22:14</em></span>
            </div>
            <div style={{ marginTop: 12, height: 4, borderRadius: 2, background: SAND_200, overflow: "hidden", maxWidth: 480 }}>
              <div style={{ width: "33%", height: "100%", background: PURPLE }} />
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "28px 40px 60px", display: "grid", gridTemplateColumns: "1fr 280px", gap: 40 }}>
          {/* Left main */}
          <div>
            {/* Continue card */}
            <div style={{
              padding: 22, background: "#fff", border: "1px solid " + SAND_200, borderRadius: 14,
              display: "flex", alignItems: "center", gap: 18, marginBottom: 28,
            }}>
              <div style={{
                width: 88, height: 88, borderRadius: 10, flexShrink: 0,
                background: "linear-gradient(135deg, var(--royale-green), var(--green-500))",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 22,
              }}>♪</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: FG4, marginBottom: 4 }}>Pick up where you left</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 300, color: FG1, lineHeight: 1.2, marginBottom: 4 }}>First-meeting meditation</div>
                <div style={{ fontSize: 12, color: FG4 }}>Module 1 · Lesson 3 · 18 min audio · 4 min in</div>
              </div>
              <button style={{
                background: PURPLE, color: "#fff", border: "none", padding: "12px 22px",
                borderRadius: 99, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
              }}>Resume →</button>
            </div>

            {/* Modules */}
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 14 }}>The journey</div>
            {modules.map(m => {
              const isLocked = m.state === "locked" || m.state === "scheduled";
              return (
                <div key={m.n} style={{
                  background: "#fff", border: "1px solid " + SAND_200, borderRadius: 12,
                  marginBottom: 10, overflow: "hidden", opacity: isLocked ? 0.65 : 1,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 18, flexShrink: 0,
                      background: m.state === "open" ? "var(--purple-50)" : SAND_100,
                      color: m.state === "open" ? PURPLE : FG4,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-system)", fontSize: 12, fontWeight: 600,
                    }}>0{m.n}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>{m.t}</div>
                      <div style={{ fontSize: 11, color: FG4 }}>{m.meta}</div>
                    </div>
                    {m.state === "open" && (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 60, height: 4, borderRadius: 2, background: SAND_100, overflow: "hidden" }}>
                          <div style={{ width: m.progress + "%", height: "100%", background: PURPLE }} />
                        </div>
                        <span style={{ fontSize: 11, color: FG4, width: 30 }}>{m.progress}%</span>
                      </div>
                    )}
                    {m.state === "scheduled" && (
                      <span style={{ fontSize: 11, fontWeight: 500, color: "var(--teal-600)" }}>◉ Scheduled</span>
                    )}
                    {m.state === "locked" && (
                      <span style={{ fontSize: 11, color: FG4 }}>⌗ Locked</span>
                    )}
                    <span style={{ color: FG4, fontSize: 12 }}>{m.state === "open" ? "▾" : "▸"}</span>
                  </div>
                  {m.state === "open" && (
                    <div style={{ borderTop: "1px solid " + SAND_100 }}>
                      {m.l.map((l, i) => (
                        <div key={i} style={{
                          display: "flex", alignItems: "center", gap: 12, padding: "11px 18px 11px 70px",
                          borderTop: i ? "1px solid " + SAND_100 : "none",
                          background: l.state === "current" ? "var(--purple-50)" : "transparent",
                        }}>
                          <span style={{
                            width: 18, height: 18, borderRadius: 9, fontSize: 9,
                            background: l.state === "done" ? "var(--royale-green)" : l.state === "current" ? PURPLE : "transparent",
                            border: l.state === "todo" ? "1px solid " + SAND_200 : "none",
                            color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                          }}>{l.state === "done" ? "✓" : ""}</span>
                          <span style={{ fontSize: 11, color: l.state === "current" ? PURPLE : FG4 }}>{l.k === "video" ? "▶" : l.k === "audio" ? "♪" : "✎"}</span>
                          <span style={{ flex: 1, fontSize: 13, color: l.state === "todo" ? FG4 : FG1, fontWeight: l.state === "current" ? 500 : 400 }}>{l.t}</span>
                          <span style={{ fontSize: 11, color: FG4 }}>{l.m}</span>
                          {l.state === "current" && <span style={{ fontSize: 11, color: PURPLE, fontWeight: 500 }}>Continue →</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right rail */}
          <div>
            <div style={{ background: "#fff", border: "1px solid " + SAND_200, borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 10 }}>From your guide</div>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ width: 32, height: 32, borderRadius: 16, background: "linear-gradient(135deg, var(--royale-green), var(--purple-900))", flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: 12, color: FG3, lineHeight: 1.6 }}>
                  <div style={{ fontWeight: 500, color: FG1, marginBottom: 2 }}>Gaurav</div>
                  <p style={{ margin: 0, fontStyle: "italic", fontFamily: "var(--font-display)", fontWeight: 300, fontSize: 13, color: FG2 }}>"Welcome. The first thing — slow down. Module 1 will open in your dashboard right now. There's no rush. We move at the pace your nervous system can hold."</p>
                </div>
              </div>
              <button style={{ width: "100%", marginTop: 12, padding: "8px", border: "1px solid " + SAND_200, background: "transparent", borderRadius: 99, fontSize: 12, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>Reply to Gaurav ↗</button>
            </div>

            <div style={{ background: "#fff", border: "1px solid " + SAND_200, borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 10 }}>Upcoming</div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 6, flexShrink: 0,
                  background: "var(--teal-50, #e8f4f1)", color: "var(--teal-600)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
                }}>◉</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>Group call · Listening</div>
                  <div style={{ fontSize: 11, color: FG4 }}>Wed Apr 24 · 18:00 IST · 60 min</div>
                </div>
              </div>
              <button style={{ width: "100%", marginTop: 8, padding: "6px", border: "1px solid " + SAND_200, background: "transparent", borderRadius: 99, fontSize: 11, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>Add to calendar</button>
            </div>

            <div style={{ background: "#fff", border: "1px solid " + SAND_200, borderRadius: 12, padding: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 10 }}>Cohort · 23 here</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} style={{
                    width: 26, height: 26, borderRadius: 13,
                    background: ["var(--royale-green)", "var(--purple-900)", "var(--orange-500)", "var(--teal-600)"][i % 4],
                    opacity: 0.6 + (i % 3) * 0.13,
                  }} />
                ))}
                <div style={{ width: 26, height: 26, borderRadius: 13, background: SAND_100, color: FG4, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>+11</div>
              </div>
              <div style={{ fontSize: 11, color: FG4, lineHeight: 1.5 }}>3 new reflections in the discussion this week.</div>
              <button style={{ width: "100%", marginTop: 10, padding: "6px", border: "1px solid " + SAND_200, background: "transparent", borderRadius: 99, fontSize: 11, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>Open Circle ↗</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ════════════════════════════════════════════════════════════════
// CT3 — Lesson player (the actual viewing surface)
// ════════════════════════════════════════════════════════════════
const CT3_LessonPlayer = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#1a1710", fontFamily: "var(--font-text)" }}>
    {/* Header — minimal */}
    <div style={{
      height: 52, background: "#1a1710", borderBottom: "1px solid #2a2218",
      display: "flex", alignItems: "center", gap: 18, padding: "0 28px", color: "rgba(255,255,255,0.85)", flexShrink: 0,
    }}>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", cursor: "pointer" }}>← Course room</span>
      <span style={{ width: 1, height: 18, background: "rgba(255,255,255,0.15)" }} />
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Inner Child · Module 1 · Listening</span>
      <span style={{ flex: 1 }} />
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Lesson 3 of 9</span>
      <button style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", padding: "6px 12px", borderRadius: 99, fontSize: 11, color: "rgba(255,255,255,0.85)", cursor: "pointer", fontFamily: "inherit" }}>← Prev</button>
      <button style={{ background: "rgba(255,255,255,0.1)", border: "none", padding: "6px 12px", borderRadius: 99, fontSize: 11, color: "#fff", cursor: "pointer", fontFamily: "inherit" }}>Next →</button>
    </div>

    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      {/* Player main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Audio "stage" — large square cover with waveform */}
        <div style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #2a2218 0%, #1a1710 70%)",
          padding: 32, position: "relative",
        }}>
          <div style={{
            width: 280, height: 280, borderRadius: 12,
            background: "linear-gradient(135deg, var(--royale-green), var(--green-500) 60%, var(--purple-900))",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2), transparent 60%)" }} />
            <div style={{ position: "absolute", bottom: 18, left: 18, color: "#fff" }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.85 }}>Audio · 18 min</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 300, lineHeight: 1.15, marginTop: 6, paddingRight: 10 }}>First-meeting <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>meditation</em></div>
            </div>
          </div>
        </div>

        {/* Player controls */}
        <div style={{ padding: "20px 32px 24px", background: "#1a1710", borderTop: "1px solid #2a2218" }}>
          {/* Waveform-ish progress */}
          <div style={{ display: "flex", alignItems: "center", gap: 1, height: 28, marginBottom: 8 }}>
            {Array.from({ length: 80 }).map((_, i) => {
              const h = 4 + Math.abs(Math.sin(i * 0.7)) * 22;
              const filled = i < 18;
              return <div key={i} style={{ flex: 1, height: h, background: filled ? "var(--royale-green)" : "rgba(255,255,255,0.18)", borderRadius: 1 }} />;
            })}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.85)" }}>
            <span style={{ fontFamily: "var(--font-system)", fontSize: 11, color: "rgba(255,255,255,0.6)", width: 40 }}>04:08</span>
            <span style={{ flex: 1 }} />
            <button style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 16 }}>⤺ 15</button>
            <button style={{ background: "#fff", color: "#1a1710", border: "none", borderRadius: 26, width: 52, height: 52, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>▶</button>
            <button style={{ background: "transparent", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 16 }}>30 ⤻</button>
            <span style={{ flex: 1 }} />
            <span style={{ fontFamily: "var(--font-system)", fontSize: 11, color: "rgba(255,255,255,0.6)", width: 40, textAlign: "right" }}>18:42</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
            <span style={{ cursor: "pointer" }}>1.0×</span>
            <span style={{ cursor: "pointer" }}>Sleep timer</span>
            <span style={{ cursor: "pointer" }}>Background play</span>
            <span style={{ flex: 1 }} />
            <span style={{ cursor: "pointer" }}>Transcript ▾</span>
            <span style={{ cursor: "pointer" }}>↓ Download</span>
          </div>
        </div>
      </div>

      {/* Side panel — reflection / about / resources */}
      <div style={{ width: 360, background: "#fff", borderLeft: "1px solid " + SAND_200, display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ display: "flex", borderBottom: "1px solid " + SAND_200, padding: "0 18px", flexShrink: 0 }}>
          {["About", "Reflection", "Resources"].map((t, i) => (
            <button key={t} style={{
              padding: "14px 14px 13px", border: "none", background: "transparent",
              fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
              color: i === 1 ? FG1 : FG4,
              borderBottom: i === 1 ? "2px solid var(--purple-900)" : "2px solid transparent",
            }}>{t}</button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 22px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: FG4, marginBottom: 8 }}>Today's prompt</div>
          <p style={{
            fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 300, lineHeight: 1.4,
            color: FG1, margin: "0 0 20px", letterSpacing: "-0.005em",
          }}>
            What did your younger self need that they <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: PURPLE }}>didn't</em> get?
          </p>

          <textarea
            placeholder="Write whatever surfaces. No one sees this but you, unless you choose to share."
            style={{
              width: "100%", minHeight: 180, padding: 14, fontSize: 13, lineHeight: 1.6,
              fontFamily: "var(--font-text)", color: FG1, background: SAND_50,
              border: "1px solid " + SAND_200, borderRadius: 10, resize: "vertical",
              boxSizing: "border-box",
            }}
            defaultValue={"Stillness. Someone to slow down with me. The permission to not be impressive."}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 11, color: FG4 }}>
            <span>● Saved · private</span>
            <span style={{ flex: 1 }} />
            <button style={{ background: "transparent", border: "1px solid " + SAND_200, padding: "5px 10px", borderRadius: 99, fontSize: 11, color: FG3, cursor: "pointer", fontFamily: "inherit" }}>Share with cohort</button>
          </div>

          <div style={{ marginTop: 24, padding: 14, background: SAND_50, borderRadius: 10, fontSize: 12, color: FG3, lineHeight: 1.6 }}>
            <strong style={{ color: FG1, fontWeight: 500, display: "block", marginBottom: 4 }}>Coming next</strong>
            <span style={{ color: PURPLE }}>✎ Journal: My earliest memory</span> — a written reflection. ~10 min.
          </div>

          <button style={{
            width: "100%", marginTop: 16, padding: "12px", border: "none",
            background: "var(--royale-green)", color: "#fff", borderRadius: 99,
            fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
          }}>Mark complete & continue →</button>
        </div>
      </div>
    </div>
  </div>
);

window.ClientTwinScreens = { CT1_CourseDetail, CT2_CourseRoom, CT3_LessonPlayer };
