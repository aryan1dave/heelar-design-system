/* global React, HeelarCreator */
const { TYPE_META, STAR, Topbar, Rail, PhonePreview, StepFooter, Editor, STEPS } = HeelarCreator;

// ══════════════════════════════════════════════════════════════
// 0 · TYPE PICKER (3 explorations)
// ══════════════════════════════════════════════════════════════

// 0a — Reimagined modal, grouped by goal not by service-vs-content
const TypePicker_Goal = () => (
  <div className="wf">
    <div className="wf-accentbar shared" />
    <Topbar type="session" step="What would you like to create?" saved="" showBack={false} />
    <div className="wf-stage full" style={{ display: "block", overflow: "auto" }}>
      <div style={{ maxWidth: 880, margin: "48px auto", padding: "0 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div className="wf-eyebrow" style={{ color: "var(--royale-green)" }}>Begin</div>
          <h1 className="wf-h1" style={{ fontSize: 32 }}>What would you like to <em>create</em>?</h1>
          <p className="wf-sub" style={{ maxWidth: 440, margin: "0 auto" }}>Choose how you want to meet your community. You can switch type later.</p>
        </div>

        <div style={{ marginBottom: 28 }}>
          <div className="wf-eyebrow" style={{ marginBottom: 12 }}>Hold space, live</div>
          <div className="wf-typegrid">
            <div className="wf-typecard active">
              <div className="icon" style={{ background: "var(--green-50)", color: "var(--royale-green)" }}>♡</div>
              <h4>Healing Session</h4>
              <p>1:1 or small-group bookings on your calendar</p>
              <span className="key">Per booking</span>
            </div>
            <div className="wf-typecard">
              <div className="icon" style={{ background: "var(--orange-100)", color: "var(--orange-600)" }}>✦</div>
              <h4>Workshop</h4>
              <p>One-off live event or weekend immersion</p>
              <span className="key">Live · Online or in-person</span>
            </div>
            <div className="wf-typecard">
              <div className="icon" style={{ background: "var(--teal-50)", color: "var(--teal-600)" }}>◉</div>
              <h4>Circle</h4>
              <p>Recurring container for an ongoing community</p>
              <span className="key">Subscription</span>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <div className="wf-eyebrow" style={{ marginBottom: 12 }}>Teach a body of work</div>
          <div className="wf-typegrid">
            <div className="wf-typecard">
              <div className="icon" style={{ background: "var(--purple-50)", color: "var(--purple-900)" }}>▤</div>
              <h4>Course</h4>
              <p>Multi-module curriculum, self-paced or cohort</p>
              <span className="key">One-time or instalments</span>
            </div>
            <div className="wf-typecard">
              <div className="icon" style={{ background: "var(--green-50)", color: "var(--royale-green)" }}>▶</div>
              <h4>Video</h4>
              <p>Guided practice, talk, or movement piece</p>
              <span className="key">Free or Heelar+</span>
            </div>
            <div className="wf-typecard">
              <div className="icon" style={{ background: "var(--purple-50)", color: "var(--purple-900)" }}>♪</div>
              <h4>Audio</h4>
              <p>Meditation, sound bath, breathwork, talk</p>
              <span className="key">Free or Heelar+</span>
            </div>
          </div>
        </div>

        <div>
          <div className="wf-eyebrow" style={{ marginBottom: 12 }}>Write</div>
          <div className="wf-typegrid">
            <div className="wf-typecard" style={{ gridColumn: "span 1" }}>
              <div className="icon" style={{ background: "var(--orange-100)", color: "var(--orange-500)" }}>✎</div>
              <h4>Article</h4>
              <p>Long-form reflection, guide, or journal entry</p>
              <span className="key">Free or gated</span>
            </div>
            <div style={{ background: "var(--sand-100)", borderRadius: 16, padding: 16, display: "flex", flexDirection: "column", justifyContent: "center", border: "1px dashed var(--sand-300)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--fg-3)", marginBottom: 4 }}>Not sure?</div>
              <div style={{ fontSize: 11, color: "var(--fg-4)", lineHeight: 1.5 }}>Answer 3 quick questions and we'll suggest the right format.</div>
              <button className="wf-btn sm" style={{ marginTop: 10, alignSelf: "flex-start" }}>Start the chooser</button>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 32, paddingTop: 20, borderTop: "1px solid var(--sand-200)", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "var(--fg-4)" }}>Or pick up where you left off:</span>
          <button className="wf-btn sm">Sound healing — Draft</button>
          <button className="wf-btn sm">Inner Child Course — Draft</button>
        </div>
      </div>
    </div>
  </div>
);

// 0b — Inline +New menu (no modal)
const TypePicker_InlineMenu = () => (
  <div className="wf" style={{ background: "var(--sand-100)" }}>
    <div className="wf-accentbar shared" />
    <Topbar type="session" step="Services" saved="" showBack={false} />
    <div style={{ flex: 1, padding: "24px 32px", overflow: "auto", position: "relative" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h1 className="wf-h1" style={{ fontSize: 24 }}>Services</h1>
          <p className="wf-sub" style={{ marginBottom: 0, fontSize: 13 }}>What you offer to your community</p>
        </div>
        <div style={{ position: "relative" }}>
          <button className="wf-btn primary">+ New offering ▾</button>
          {/* Dropdown */}
          <div style={{ position: "absolute", top: 40, right: 0, width: 320, background: "#fff", border: "1px solid var(--sand-200)", borderRadius: 14, boxShadow: "var(--shadow-float)", padding: 8, zIndex: 5 }}>
            <div style={{ padding: "8px 10px 4px", fontSize: 10, fontWeight: 600, letterSpacing: 0.12, textTransform: "uppercase", color: "var(--fg-4)" }}>Live offerings</div>
            {[
              { t: "session", n: "Healing Session", d: "1:1 or small-group bookings", k: "⌘1" },
              { t: "workshop", n: "Workshop", d: "One-off live event", k: "⌘2" },
              { t: "circle", n: "Circle", d: "Recurring community", k: "⌘3" },
            ].map((x) => (
              <div key={x.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 10px", borderRadius: 8, cursor: "pointer", background: x.t === "session" ? "var(--sand-50)" : "transparent" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: TYPE_META[x.t].soft, color: TYPE_META[x.t].color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{TYPE_META[x.t].glyph}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-1)" }}>{x.n}</div>
                  <div style={{ fontSize: 11, color: "var(--fg-4)" }}>{x.d}</div>
                </div>
                <span style={{ fontSize: 10, color: "var(--fg-4)", fontFamily: "var(--font-system)" }}>{x.k}</span>
              </div>
            ))}
            <div style={{ padding: "10px 10px 4px 10px", fontSize: 10, fontWeight: 600, letterSpacing: 0.12, textTransform: "uppercase", color: "var(--fg-4)", marginTop: 4 }}>Teach</div>
            {[
              { t: "course", n: "Course", d: "Multi-module curriculum" },
              { t: "video", n: "Video", d: "Guided practice or talk" },
              { t: "audio", n: "Audio", d: "Meditation, sound, talk" },
              { t: "blog", n: "Article", d: "Long-form writing" },
            ].map((x) => (
              <div key={x.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 10px", borderRadius: 8, cursor: "pointer" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: TYPE_META[x.t].soft, color: TYPE_META[x.t].color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>{TYPE_META[x.t].glyph}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-1)" }}>{x.n}</div>
                  <div style={{ fontSize: 11, color: "var(--fg-4)" }}>{x.d}</div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--sand-200)", marginTop: 6, padding: "10px 10px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--purple-50)", color: "var(--purple-900)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✨</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-1)" }}>Help me choose</div>
                <div style={{ fontSize: 11, color: "var(--fg-4)" }}>Answer 3 questions</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Existing services list (background) */}
      <div className="wf-card">
        <div style={{ display: "flex", alignItems: "center", padding: 6, gap: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: 10, background: "linear-gradient(135deg, var(--royale-green), var(--green-500))" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Reset & rest sound healing</div>
            <div style={{ fontSize: 11, color: "var(--fg-4)" }}>Session · 60 min · Published</div>
          </div>
          <div style={{ fontSize: 12, color: "var(--fg-3)" }}>14 bookings</div>
        </div>
      </div>
      <div className="wf-card">
        <div style={{ display: "flex", alignItems: "center", padding: 6, gap: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: 10, background: "linear-gradient(135deg, var(--purple-900), var(--purple-500))" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>Inner Child Course</div>
            <div style={{ fontSize: 11, color: "var(--fg-4)" }}>Course · 6 modules · Draft</div>
          </div>
          <div style={{ fontSize: 12, color: "var(--fg-4)" }}>not yet published</div>
        </div>
      </div>
    </div>
  </div>
);

// 0c — Smart "Help me choose" wizard
const TypePicker_Wizard = () => (
  <div className="wf">
    <div className="wf-accentbar shared" />
    <Topbar type="session" step="Help me choose" saved="" showBack={true} />
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
      <div style={{ width: "100%", maxWidth: 540 }}>
        <div className="wf-eyebrow">Step 2 of 3</div>
        <h1 className="wf-h1" style={{ fontSize: 26 }}>How will people <em>experience</em> what you make?</h1>
        <p className="wf-sub">We'll match you to the right format.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 24 }}>
          {[
            { t: "Live, with me holding space", d: "I want real-time presence — sessions, workshops, circles", a: true },
            { t: "On their own time, with structure I made", d: "A pre-built journey — courses, video / audio practices" },
            { t: "Through reading", d: "An article, reflection, or written guide" },
          ].map((o) => (
            <div key={o.t} className={`wf-radio-card ${o.a ? "active" : ""}`}>
              <div className="ring" />
              <div>
                <h5>{o.t}</h5>
                <p>{o.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, padding: "12px 16px", background: "var(--green-mist)", border: "1px solid var(--green-100)", borderRadius: 12, fontSize: 12, color: "var(--ink-800)" }}>
          <strong style={{ fontWeight: 600 }}>Likely match:</strong> Healing Session, Workshop, or Circle. We'll narrow it down next.
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 24, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 4 }}>
            <span style={{ width: 24, height: 4, borderRadius: 2, background: "var(--royale-green)" }} />
            <span style={{ width: 24, height: 4, borderRadius: 2, background: "var(--royale-green)" }} />
            <span style={{ width: 24, height: 4, borderRadius: 2, background: "var(--sand-300)" }} />
          </div>
          <span style={{ flex: 1 }} />
          <button className="wf-btn">Skip</button>
          <button className="wf-btn primary">Continue →</button>
        </div>
      </div>
    </div>
  </div>
);

window.TypePickers = { TypePicker_Goal, TypePicker_InlineMenu, TypePicker_Wizard };
