/* global React */

// ════════════════════════════════════════════════════════════════
// CIRCLE CLIENT TWIN — what members see when "The Stillness Circle" is live
// CC1 · Member home (the gathering space — feed, upcoming, members)
// CC2 · Ritual thread (a single ritual page — agenda, prompts, RSVP, comments)
// CC3 · Live circle call (the synchronous moment — video grid, agenda rail)
// Voice: sand surfaces, teal accent (Circle = teal), Lora italic for emotional moments.
// ════════════════════════════════════════════════════════════════

const TEAL = "var(--teal-600, #1B7E7F)";
const TEAL_SOFT = "var(--teal-50, #E5F1F1)";
const PURPLE_C = "var(--purple-900)";
const SAND_50_C = "var(--sand-50)";
const SAND_100_C = "var(--sand-100)";
const SAND_200_C = "var(--sand-200)";
const FG1_C = "var(--fg-1)";
const FG2_C = "var(--fg-2)";
const FG3_C = "var(--fg-3)";
const FG4_C = "var(--fg-4)";
const FG5_C = "var(--fg-5)";

// Mini Heelar top nav strip — same as Course twin, kept in sync.
const ClientTopNavCircle = ({ active = "Circles" }) => (
  <div style={{
    height: 56, background: "#fff", borderBottom: "1px solid " + SAND_200_C,
    display: "flex", alignItems: "center", gap: 24, padding: "0 32px", flexShrink: 0 }}>
    <div style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400, color: FG1_C, letterSpacing: "-0.01em" }}>
      Heelar
      <svg width="11" height="11" viewBox="140 5 16 16" aria-hidden="true" style={{ marginLeft: 3, marginBottom: -1 }}>
        <path fill="var(--royale-green)" d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/>
      </svg>
    </div>
    <div style={{ display: "flex", gap: 18, fontSize: 13 }}>
      {["For You", "Content", "Discover", "Circles", "Bazaar"].map(l => (
        <span key={l} style={{ color: l === active ? FG1_C : FG4_C, fontWeight: l === active ? 500 : 400, cursor: "pointer" }}>{l}</span>
      ))}
    </div>
    <span style={{ flex: 1 }} />
    <span style={{ fontSize: 12, color: FG4_C }}>🔍</span>
    <span style={{ fontSize: 12, color: FG4_C }}>🔔</span>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: TEAL, color: "#fff", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>M</div>
  </div>
);

// Avatar — small generated dot for placeholder members.
const Av = ({ size = 28, hue = 180, label }) => (
  <div style={{
    width: size, height: size, borderRadius: size / 2, flexShrink: 0,
    background: `linear-gradient(135deg, hsl(${hue},35%,55%), hsl(${(hue + 40) % 360},45%,40%))`,
    border: "1.5px solid #fff",
    boxShadow: "0 0 0 1px " + SAND_200_C,
    color: "#fff", fontSize: size * 0.36, fontWeight: 600,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "var(--font-text)" }}>{label}</div>
);

// ════════════════════════════════════════════════════════════════
// CC1 — Member home (the gathering space)
// ════════════════════════════════════════════════════════════════
const CC1_MemberHome = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: SAND_50_C, fontFamily: "var(--font-text)", color: FG1_C }}>
    <ClientTopNavCircle />

    {/* Circle banner — the room */}
    <div style={{
      background: TEAL,
      color: "#fff", padding: "26px 40px 22px", flexShrink: 0 }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 10, letterSpacing: "0.02em",  opacity: 0.7 }}>Your circle</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span style={{ fontSize: 11, opacity: 0.85 }}>Member since March</span>
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 300,
          margin: 0, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
          The Stillness <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontWeight: 400 }}>Circle</em>
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10, fontSize: 12, opacity: 0.85 }}>
          <span>Monthly · 1st & 3rd Sundays</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>14 of 40 members</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>Hosted by Gaurav Harchwani</span>
          <span style={{ flex: 1 }} />
          <button style={{
            background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)",
            color: "#fff", padding: "6px 14px", borderRadius: 99, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Circle settings</button>
        </div>
      </div>
    </div>

    {/* Body */}
    <div style={{ flex: 1, overflowY: "auto" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "28px 40px 60px", display: "grid", gridTemplateColumns: "1fr 280px", gap: 40 }}>

        {/* LEFT — feed */}
        <div>
          {/* Up-next ritual hero */}
          <div style={{
            background: "#fff", borderRadius: 16, padding: 24,
            border: "1px solid " + SAND_200_C, marginBottom: 24, position: "relative",
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 20, alignItems: "center" }}>
            <div style={{
              width: 64, height: 76, borderRadius: 10, background: TEAL_SOFT, color: TEAL,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              flexShrink: 0 }}>
              <span style={{ fontSize: 9, letterSpacing: "0.02em",  fontWeight: 600 }}>Sun</span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 400, lineHeight: 1, marginTop: 2 }}>21</span>
              <span style={{ fontSize: 9, color: FG4_C, marginTop: 2 }}>April</span>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 10, letterSpacing: "0.02em",  color: TEAL, fontWeight: 600 }}>Up next · in 3 days</span>
              </div>
              <div style={{ fontSize: 18, fontFamily: "var(--font-display)", fontWeight: 400, marginBottom: 4 }}>
                Sunday gathering — <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>on rest</em>
              </div>
              <div style={{ fontSize: 12, color: FG4_C }}>5:00–6:30 PM · Live on Zoom · 9 of 14 members RSVP'd</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "stretch" }}>
              <button style={{ background: TEAL, border: "none", color: "#fff", padding: "9px 18px", borderRadius: 99, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>I'll be there</button>
              <button style={{ background: "transparent", border: "1px solid " + SAND_200_C, color: FG3_C, padding: "8px 18px", borderRadius: 99, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Open ritual →</button>
            </div>
          </div>

          {/* Filter chips */}
          <div style={{ display: "flex", gap: 8, marginBottom: 18, alignItems: "center" }}>
            {["All", "Practice", "Threads", "Replays"].map((f, i) => (
              <span key={f} style={{
                padding: "6px 14px", borderRadius: 99, fontSize: 11, cursor: "pointer",
                background: i === 0 ? FG1_C : "transparent",
                color: i === 0 ? "#fff" : FG3_C,
                border: i === 0 ? "1px solid " + FG1_C : "1px solid " + SAND_200_C }}>{f}</span>
            ))}
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: FG4_C }}>Sorted by recent activity</span>
          </div>

          {/* Feed items */}
          {[
            {
              kind: "prompt", who: "Gaurav", whoHue: 30, when: "this morning",
              title: "Weekly prompt — what would 'enough' feel like?",
              body: "I've been sitting with this question all week. Notice where you feel a tightening when you read it. That's where the inquiry begins.",
              replies: 7, latest: ["Maya", "Ari", "Joon"], latestHues: [200, 280, 110] },
            {
              kind: "ritual", who: "The circle", whoHue: 180, when: "Sunday — 7 Apr",
              title: "Replay — 'On softness'",
              body: "Replay and full transcript now available. The conversation about boundaries from minute 38 was particularly tender.",
              replies: 12, latest: ["Sam", "Ren"], latestHues: [340, 60] },
            {
              kind: "thread", who: "Maya", whoHue: 200, when: "yesterday",
              title: "Asking for help — naming a pattern",
              body: "I keep finding myself overgiving in friendships and then feeling resentful. Has anyone here worked through something similar?",
              replies: 4, latest: ["Joon", "Ari"], latestHues: [110, 280] },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 14, padding: 20,
              border: "1px solid " + SAND_200_C, marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <Av size={32} hue={item.whoHue} label={item.who[0]} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{item.who}</div>
                  <div style={{ fontSize: 11, color: FG4_C }}>
                    {item.kind === "prompt" ? "Weekly prompt · " : item.kind === "ritual" ? "Ritual replay · " : "Thread · "}
                    {item.when}
                  </div>
                </div>
                {item.kind === "prompt" && (
                  <span style={{ fontSize: 10, padding: "3px 8px", background: TEAL_SOFT, color: TEAL, borderRadius: 99, fontWeight: 600, letterSpacing: "0.02em" }}>From Gaurav</span>
                )}
              </div>
              <div style={{
                fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 400,
                lineHeight: 1.3, marginBottom: 8, letterSpacing: "-0.01em" }}>{item.title}</div>
              <div style={{ fontSize: 13, color: FG3_C, lineHeight: 1.65, marginBottom: 14 }}>{item.body}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 10, borderTop: "1px solid " + SAND_100_C }}>
                <div style={{ display: "flex" }}>
                  {item.latest.map((n, j) => <div key={j} style={{ marginLeft: j === 0 ? 0 : -6 }}><Av size={22} hue={item.latestHues[j]} label={n[0]} /></div>)}
                </div>
                <span style={{ fontSize: 12, color: FG4_C }}>{item.replies} replies</span>
                <span style={{ flex: 1 }} />
                <button style={{ background: "transparent", border: "1px solid " + SAND_200_C, color: FG3_C, padding: "5px 12px", borderRadius: 99, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>Reply</button>
                <span style={{ fontSize: 14, color: FG5_C, cursor: "pointer" }}>♡</span>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — companion rail */}
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: FG4_C, marginBottom: 12, fontWeight: 600 }}>This month</div>
          <div style={{ background: "#fff", borderRadius: 12, padding: 18, border: "1px solid " + SAND_200_C, marginBottom: 22 }}>
            {[
              ["Apr 7", "On softness", "past"],
              ["Apr 21", "On rest", "next"],
              ["May 5", "Closing — being held", "upcoming"],
            ].map(([d, t, k], i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
                borderBottom: i < 2 ? "1px solid " + SAND_100_C : "none" }}>
                <span style={{
                  fontSize: 10, fontWeight: 600, color: k === "past" ? FG5_C : k === "next" ? TEAL : FG3_C,
                  width: 38, letterSpacing: "0.02em" }}>{d}</span>
                <span style={{ fontSize: 12, color: k === "past" ? FG5_C : FG2_C, flex: 1, fontStyle: k === "past" ? "italic" : "normal" }}>{t}</span>
                {k === "next" && <span style={{ width: 6, height: 6, borderRadius: 3, background: TEAL }} />}
              </div>
            ))}
          </div>

          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: FG4_C, marginBottom: 12, fontWeight: 600 }}>Members · 14</div>
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, border: "1px solid " + SAND_200_C, marginBottom: 22 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8, marginBottom: 12 }}>
              {[200, 110, 280, 30, 340, 60, 180, 240, 90, 320, 150, 0].map((h, i) => (
                <Av key={i} size={32} hue={h} label="·" />
              ))}
            </div>
            <span style={{ fontSize: 11, color: FG4_C, cursor: "pointer" }}>See all members →</span>
          </div>

          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: FG4_C, marginBottom: 12, fontWeight: 600 }}>Agreements</div>
          <div style={{
            background: "#fff", borderRadius: 12, padding: 16, border: "1px solid " + SAND_200_C,
            fontSize: 12, color: FG3_C, lineHeight: 1.7 }}>
            What is shared in the circle stays in the circle. We speak from our own experience. We give each other generous silence.
            <div style={{ fontSize: 11, color: TEAL, marginTop: 10, cursor: "pointer" }}>Read full agreements →</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// CC2 — Ritual thread (single ritual / topic page)
// ════════════════════════════════════════════════════════════════
const CC2_RitualThread = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: SAND_50_C, fontFamily: "var(--font-text)", color: FG1_C }}>
    <ClientTopNavCircle />
    <div style={{ flex: 1, overflowY: "auto" }}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "24px 40px 60px" }}>

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: FG4_C, marginBottom: 22 }}>
          <span style={{ cursor: "pointer" }}>← The Stillness Circle</span>
          <span>·</span>
          <span style={{ color: FG3_C }}>Sunday gatherings</span>
        </div>

        {/* Ritual header */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 24, marginBottom: 28 }}>
          <div style={{
            width: 84, height: 100, borderRadius: 12, background: TEAL_SOFT, color: TEAL,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            flexShrink: 0, border: "1px solid " + SAND_200_C }}>
            <span style={{ fontSize: 10, letterSpacing: "0.02em",  fontWeight: 600 }}>Sunday</span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 400, lineHeight: 1, marginTop: 4 }}>21</span>
            <span style={{ fontSize: 10, color: FG4_C, marginTop: 4 }}>April · 17:00</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 10, letterSpacing: "0.02em",  color: TEAL, fontWeight: 600, background: TEAL_SOFT, padding: "3px 8px", borderRadius: 4 }}>Ritual</span>
              <span style={{ fontSize: 11, color: FG4_C }}>Sunday gatherings · monthly</span>
            </div>
            <h1 style={{
              fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 300,
              lineHeight: 1.05, letterSpacing: "-0.02em", margin: "0 0 12px" }}>
              On <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontWeight: 400 }}>rest</em> — what we make space for.
            </h1>
            <p style={{ fontSize: 14, color: FG3_C, lineHeight: 1.6, margin: 0, maxWidth: 600 }}>
              We'll spend 90 minutes together exploring the difference between collapse and rest — what it asks of us, what protects it, and how to give it without guilt.
            </p>
          </div>
        </div>

        {/* RSVP strip */}
        <div style={{
          background: "#fff", borderRadius: 14, padding: "16px 20px", border: "1px solid " + SAND_200_C,
          display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          <div style={{ display: "flex" }}>
            {[200, 110, 280, 30, 340, 60].map((h, i) => (
              <div key={i} style={{ marginLeft: i === 0 ? 0 : -8 }}><Av size={32} hue={h} label="·" /></div>
            ))}
          </div>
          <div style={{ flex: 1, fontSize: 12, color: FG3_C }}>
            <strong style={{ color: FG1_C, fontWeight: 500 }}>9 members</strong> are arriving · 5 still deciding
          </div>
          <button style={{ background: "transparent", border: "1px solid " + SAND_200_C, color: FG3_C, padding: "8px 16px", borderRadius: 99, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>Maybe</button>
          <button style={{ background: TEAL, border: "none", color: "#fff", padding: "9px 22px", borderRadius: 99, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>I'll be there</button>
        </div>

        {/* Run-of-show */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: FG4_C, marginBottom: 12, fontWeight: 600 }}>What we'll do</div>
          <div style={{ background: "#fff", borderRadius: 14, border: "1px solid " + SAND_200_C, overflow: "hidden" }}>
            {[
              ["17:00", "Arrival & tea", "Settle. No rush. Cameras when ready."],
              ["17:10", "Opening breath", "5 minutes together to land."],
              ["17:15", "Reading & sit", "A short passage on rest. 10-min sit afterward."],
              ["17:35", "Small-group share (3s)", "We break into 3s for 25 minutes."],
              ["18:00", "Whole-circle threading", "Bringing the threads together."],
              ["18:25", "Closing", "Set a small intention for the week."],
            ].map(([t, n, m], i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "70px 1fr", gap: 16, padding: "12px 20px",
                borderBottom: i < 5 ? "1px solid " + SAND_100_C : "none" }}>
                <span style={{ fontSize: 12, fontWeight: 500, color: TEAL, fontFamily: "var(--font-mono, monospace)" }}>{t}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{n}</div>
                  <div style={{ fontSize: 12, color: FG4_C, lineHeight: 1.5 }}>{m}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pre-ritual prompt */}
        <div style={{
          background: TEAL_SOFT, borderRadius: 14,
          padding: 24, border: "1px solid " + SAND_200_C, marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: TEAL, marginBottom: 8, fontWeight: 600 }}>Before we gather</div>
          <p style={{
            fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 18, fontWeight: 300,
            lineHeight: 1.5, color: FG1_C, margin: "0 0 14px" }}>
            "Sit for five minutes this week and notice — what would happen if you didn't earn rest?"
          </p>
          <textarea
            placeholder="Write a private reflection (only you and Gaurav will see this)…"
            style={{
              width: "100%", minHeight: 70, padding: 14, fontSize: 13, fontFamily: "inherit",
              border: "1px solid " + SAND_200_C, borderRadius: 10, resize: "none", color: FG3_C,
              background: "#fff" }}
          />
        </div>

        {/* Comments */}
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.02em",  color: FG4_C, marginBottom: 14, fontWeight: 600 }}>The conversation · 4</div>
          {[
            { who: "Maya", hue: 200, when: "2 days ago", body: "I'm finding myself afraid of resting. Like if I stop I'll never start again." },
            { who: "Gaurav", hue: 30, when: "1 day ago", body: "Maya — that fear is so common, and so worth bringing. We can sit with it together on Sunday.", host: true },
            { who: "Joon", hue: 110, when: "yesterday", body: "I want to come but I'll be travelling. Will the recording be available?" },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18 }}>
              <Av size={32} hue={c.hue} label={c.who[0]} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{c.who}</span>
                  {c.host && <span style={{ fontSize: 9, padding: "2px 6px", background: TEAL_SOFT, color: TEAL, borderRadius: 99, fontWeight: 600, letterSpacing: "0.02em" }}>Host</span>}
                  <span style={{ fontSize: 11, color: FG4_C }}>· {c.when}</span>
                </div>
                <div style={{ fontSize: 13, color: FG2_C, lineHeight: 1.65 }}>{c.body}</div>
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 14, marginTop: 18, paddingTop: 18, borderTop: "1px solid " + SAND_200_C }}>
            <Av size={32} hue={340} label="M" />
            <input placeholder="Add to the conversation…" style={{ flex: 1, padding: "10px 14px", fontSize: 13, border: "1px solid " + SAND_200_C, borderRadius: 99, fontFamily: "inherit", background: "#fff" }} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ════════════════════════════════════════════════════════════════
// CC3 — Live circle call (the synchronous gathering)
// Dark stage, Heelar dark voice — like the lesson player but for a live group.
// ════════════════════════════════════════════════════════════════
const CC3_LiveCircle = () => (
  <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0E1715", color: "#fff", fontFamily: "var(--font-text)" }}>

    {/* Top bar — minimal, in-call */}
    <div style={{
      height: 52, padding: "0 28px", display: "flex", alignItems: "center", gap: 18, flexShrink: 0,
      borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 8, height: 8, borderRadius: 4, background: "#E5594B" }} />
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.03em",  fontWeight: 600 }}>Live</span>
      </span>
      <span style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 400, opacity: 0.95 }}>
        The Stillness Circle — <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic" }}>on rest</em>
      </span>
      <span style={{ flex: 1 }} />
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-mono, monospace)" }}>00:42:18</span>
      <span style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)" }} />
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>9 of 14 here</span>
      <button style={{ background: "rgba(229,89,75,0.85)", border: "none", color: "#fff", padding: "7px 16px", borderRadius: 99, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Leave</button>
    </div>

    {/* Stage */}
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 280px", overflow: "hidden" }}>

      {/* Video grid */}
      <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16, overflow: "hidden" }}>
        {/* Featured speaker */}
        <div style={{
          flex: 1, borderRadius: 16, position: "relative", overflow: "hidden",
          background: "#3a2e26",
          border: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Vignette toward bottom for legibility */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.45))" }} />
          <div style={{ position: "absolute", left: 18, bottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: 4, background: "#69D27A", boxShadow: "0 0 0 3px rgba(105,210,122,0.2)" }} />
            <span style={{ fontSize: 14, fontWeight: 500 }}>Gaurav</span>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", padding: "2px 8px", background: "rgba(255,255,255,0.08)", borderRadius: 99, letterSpacing: "0.02em",  fontWeight: 600 }}>Host · speaking</span>
          </div>
          <div style={{
            position: "absolute", top: 18, right: 18,
            background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)",
            padding: "8px 12px", borderRadius: 8, fontSize: 11, color: "rgba(255,255,255,0.85)",
            display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ opacity: 0.6 }}>Now sitting with —</span>
            <em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: "#fff" }}>"the difference between collapse and rest"</em>
          </div>
        </div>

        {/* Member tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10, flexShrink: 0 }}>
          {[
            { n: "Maya", hue: 200, mute: false },
            { n: "Joon", hue: 110, mute: true },
            { n: "Ari", hue: 280, mute: true },
            { n: "Sam", hue: 340, mute: true },
            { n: "Ren", hue: 60, mute: false },
            { n: "Ila", hue: 180, mute: true },
            { n: "Eli", hue: 240, mute: true },
            { n: "+2", hue: 0, mute: false, plus: true },
          ].map((p, i) => (
            <div key={i} style={{
              aspectRatio: "1/1", borderRadius: 10, overflow: "hidden", position: "relative",
              background: p.plus ? "rgba(255,255,255,0.06)" : `hsl(${p.hue},25%,30%)`,
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              {p.plus ? (
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>+2</span>
              ) : (
                <>
                  <span style={{ position: "absolute", left: 6, bottom: 6, fontSize: 10, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{p.n}</span>
                  {p.mute && <span style={{ position: "absolute", right: 6, bottom: 6, fontSize: 9, opacity: 0.6 }}>🎤̸</span>}
                </>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{
          flexShrink: 0, display: "flex", justifyContent: "center", gap: 12,
          padding: "8px 0" }}>
          {[
            { icn: "🎤", label: "Mute" },
            { icn: "📷", label: "Camera" },
            { icn: "✋", label: "Raise hand", soft: true },
            { icn: "💬", label: "Whisper" },
            { icn: "⋯", label: "More" },
          ].map((b, i) => (
            <button key={i} style={{
              background: b.soft ? TEAL : "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#fff", width: 48, height: 48, borderRadius: 24,
              fontSize: 18, cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center" }} title={b.label}>{b.icn}</button>
          ))}
        </div>
      </div>

      {/* Right rail — agenda + whisper */}
      <div style={{
        background: "rgba(255,255,255,0.02)", borderLeft: "1px solid rgba(255,255,255,0.06)",
        padding: "20px 22px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: "rgba(255,255,255,0.5)", marginBottom: 12, fontWeight: 600 }}>Agenda</div>
        <div style={{ marginBottom: 22 }}>
          {[
            ["17:00", "Arrival & tea", "done"],
            ["17:10", "Opening breath", "done"],
            ["17:15", "Reading & sit", "done"],
            ["17:35", "Small-group share", "now"],
            ["18:00", "Whole-circle threading", "next"],
            ["18:25", "Closing", "later"],
          ].map(([t, n, k], i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0",
              borderBottom: i < 5 ? "1px solid rgba(255,255,255,0.05)" : "none",
              opacity: k === "done" ? 0.4 : k === "later" ? 0.55 : 1 }}>
              <span style={{
                fontSize: 10, fontWeight: 500, color: k === "now" ? TEAL : "rgba(255,255,255,0.6)",
                fontFamily: "var(--font-mono, monospace)", width: 36, marginTop: 2 }}>{t}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "#fff", fontWeight: k === "now" ? 500 : 400, textDecoration: k === "done" ? "line-through" : "none", textDecorationColor: "rgba(255,255,255,0.3)" }}>{n}</div>
                {k === "now" && (
                  <div style={{ fontSize: 10, color: TEAL, marginTop: 3, fontWeight: 600, letterSpacing: "0.02em" }}>Now · 7 min in</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 10, letterSpacing: "0.02em",  color: "rgba(255,255,255,0.5)", marginBottom: 10, fontWeight: 600 }}>Quiet whispers</div>
        <div style={{ flex: 1, overflowY: "auto", marginBottom: 12 }}>
          {[
            { who: "Maya", body: "Going to step out for water — 1 min" },
            { who: "Joon", body: "Resonating with what Gaurav just said" },
            { who: "Ari", body: "Could we revisit the prompt next time?" },
          ].map((w, i) => (
            <div key={i} style={{ marginBottom: 12, fontSize: 11 }}>
              <span style={{ color: "rgba(255,255,255,0.55)" }}>{w.who}</span>
              <span style={{ display: "block", color: "rgba(255,255,255,0.85)", marginTop: 3, lineHeight: 1.5 }}>{w.body}</span>
            </div>
          ))}
        </div>
        <input
          placeholder="Whisper to the room…"
          style={{
            width: "100%", padding: "9px 12px", fontSize: 11, fontFamily: "inherit",
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 99, color: "#fff" }}
        />
      </div>
    </div>
  </div>
);

window.CircleTwinScreens = { CC1_MemberHome, CC2_RitualThread, CC3_LiveCircle };
