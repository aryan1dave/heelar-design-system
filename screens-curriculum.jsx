/* global React, HeelarCreator */
const { Editor, TYPE_META } = HeelarCreator;

// ════════════════════════════════════════════════════════════════
// CURRICULUM STUDIO — three deeper screens for course content authoring
// (sits inside Course Step 3 → "Open in Curriculum Studio")
// ════════════════════════════════════════════════════════════════

// --- shared mini atoms for this section --------------------------
const TypeChip = ({ k }) => {
  const M = {
    video: { c: "var(--purple-900)", g: "▶", l: "Video" },
    audio: { c: "var(--royale-green)", g: "♪", l: "Audio" },
    text: { c: "var(--orange-600)", g: "✎", l: "Text" },
    live: { c: "var(--teal-600)", g: "◉", l: "Live" },
    quiz: { c: "var(--purple-900)", g: "✓", l: "Quiz" },
    pdf: { c: "var(--orange-600)", g: "▤", l: "PDF" },
  }[k] || { c: "var(--fg-4)", g: "·", l: k };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4, padding: "1px 7px",
      borderRadius: 4, fontSize: 10, fontWeight: 500, letterSpacing: "0.04em",
      textTransform: "uppercase", color: M.c, background: "color-mix(in oklab," + M.c + " 9%, transparent)",
    }}>
      <span style={{ fontSize: 9 }}>{M.g}</span>{M.l}
    </span>
  );
};

const StatusDot = ({ s }) => {
  const M = {
    ready: { c: "var(--accent-green)", l: "Ready" },
    draft: { c: "var(--orange-500)", l: "Draft" },
    processing: { c: "var(--purple-900)", l: "Processing" },
    locked: { c: "var(--fg-4)", l: "Locked" },
    scheduled: { c: "var(--teal-600)", l: "Scheduled" },
  }[s] || { c: "var(--fg-4)", l: s };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--fg-4)" }}>
      <span style={{ width: 6, height: 6, borderRadius: 3, background: M.c }} />{M.l}
    </span>
  );
};

// ---- CS1 ─────────────────────────────────────────────────────────
// Curriculum tree — full-width, the actual deepened authoring surface
const CS1_Tree = () => {
  const modules = [
    {
      n: "01", t: "Meeting the inner child", count: "4 lessons · 38 min", open: true, status: "ready",
      l: [
        { i: "video", n: "Welcome", m: "4 min · captions", s: "ready", preview: true },
        { i: "video", n: "Who is the inner child?", m: "12 min", s: "ready" },
        { i: "audio", n: "First-meeting meditation", m: "18 min · transcript", s: "ready" },
        { i: "text", n: "Journal: My earliest memory", m: "Reflection prompt", s: "draft" },
      ],
    },
    {
      n: "02", t: "Listening", count: "3 lessons · 96 min", open: true, status: "ready",
      l: [
        { i: "video", n: "How the body holds story", m: "14 min", s: "ready" },
        { i: "audio", n: "Body scan", m: "22 min · processing captions", s: "processing" },
        { i: "live", n: "Group call · Week 1", m: "60 min · Wed, Apr 24 · 18:00 IST", s: "scheduled" },
      ],
    },
    {
      n: "03", t: "Tending wounds", count: "2 lessons · 16 min", open: false, status: "draft",
      l: [],
    },
    {
      n: "04", t: "Boundaries from love", count: "Empty — drag lessons in", open: false, status: "locked",
      l: [],
    },
  ];

  return (
    <div className="wf">
      <div className="wf-accentbar course" />
      <div className="wf-top">
        <button className="wf-back">←</button>
        <div className="wf-crumb">
          <span>Studio</span><span>/</span><span>Inner Child Course</span><span>/</span>
          <strong>Curriculum</strong>
        </div>
        <span className="wf-typepill"><span className="dot" style={{ background: "var(--purple-900)" }} />Course</span>
        <span className="wf-flex" />
        <span className="wf-savestate"><span className="dot" />Saved 4s ago</span>
        <button className="wf-btn">Outline with AI ✦</button>
        <button className="wf-btn">Bulk import ↥</button>
        <button className="wf-btn primary">Continue → Schedule</button>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden", background: "var(--sand-100)" }}>
        {/* Left: outline summary */}
        <div style={{ width: 240, padding: "20px 18px", borderRight: "1px solid var(--sand-200)", background: "#fff", overflowY: "auto", flexShrink: 0 }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-4)", marginBottom: 10 }}>Outline</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 300, lineHeight: 1.2, color: "var(--fg-1)", letterSpacing: "-0.01em" }}>
            Inner Child<br /><em style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", color: "var(--purple-900)" }}>A 6-week journey</em>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 14, padding: "10px 0", borderTop: "1px solid var(--sand-100)", borderBottom: "1px solid var(--sand-100)" }}>
            <div><div style={{ fontSize: 18, fontWeight: 500, color: "var(--fg-1)" }}>4</div><div style={{ fontSize: 10, color: "var(--fg-4)" }}>modules</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 500, color: "var(--fg-1)" }}>9</div><div style={{ fontSize: 10, color: "var(--fg-4)" }}>lessons</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 500, color: "var(--fg-1)" }}>2.4h</div><div style={{ fontSize: 10, color: "var(--fg-4)" }}>video</div></div>
          </div>
          <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 16, lineHeight: 1.6 }}>
            <strong style={{ color: "var(--fg-2)", fontWeight: 500, display: "block", marginBottom: 4 }}>Tip</strong>
            Most enrolled courses have 5-8 modules. Yours is on the lighter side — that's fine for self-paced.
          </div>
          <div style={{ marginTop: 18, padding: "10px 12px", background: "var(--purple-50)", borderRadius: 8, fontSize: 11, color: "var(--purple-900)", lineHeight: 1.5 }}>
            <strong style={{ fontWeight: 600, display: "block", marginBottom: 3 }}>✦ Co-pilot suggests</strong>
            Add a closing module so students don't end on practice — try "Integration & next steps."
            <button className="wf-btn sm" style={{ marginTop: 8, padding: "3px 8px", fontSize: 10, background: "#fff" }}>+ Add module</button>
          </div>
        </div>

        {/* Main: tree */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 32px 32px" }}>
          {/* Toolbar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18, padding: "10px 14px", background: "#fff", border: "1px solid var(--sand-200)", borderRadius: 10 }}>
            <input className="wf-input" placeholder="Search lessons…" style={{ flex: 1, border: "none", padding: "4px 0", fontSize: 12, background: "transparent" }} />
            <span style={{ width: 1, height: 16, background: "var(--sand-200)" }} />
            <button className="wf-btn sm">All types ▾</button>
            <button className="wf-btn sm">All status ▾</button>
            <span className="wf-flex" />
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>Drag to reorder · Shift-click multi-select</span>
            <button className="wf-btn sm">Expand all</button>
          </div>

          {modules.map(m => (
            <div key={m.n} className="wf-module" style={{ marginBottom: 12 }}>
              <div className="wf-module-head">
                <span className="grip" style={{ cursor: "grab", color: "var(--fg-5)" }}>⋮⋮</span>
                <span style={{ width: 14, color: "var(--fg-4)", fontSize: 11 }}>{m.open ? "▾" : "▸"}</span>
                <span className="num">Module {m.n}</span>
                <strong style={{ flex: "0 1 auto" }}>{m.t}</strong>
                <span className="count">{m.count}</span>
                <span className="wf-flex" />
                <StatusDot s={m.status} />
                <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Rename</button>
                <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>···</button>
              </div>
              {m.open && (
                <div className="wf-lessons">
                  {m.l.map((l, i) => (
                    <div key={i} className="wf-lesson" style={{ alignItems: "center" }}>
                      <span style={{ cursor: "grab", color: "var(--fg-5)", fontSize: 12 }}>⋮⋮</span>
                      <span className={`icon ${l.i}`}>{l.i === "video" ? "▶" : l.i === "audio" ? "♪" : l.i === "text" ? "✎" : l.i === "live" ? "◉" : "·"}</span>
                      <span className="title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {l.n}
                        {l.preview && <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--royale-green)", background: "var(--green-50)", padding: "1px 6px", borderRadius: 3 }}>FREE PREVIEW</span>}
                      </span>
                      <span className="meta">{l.m}</span>
                      <StatusDot s={l.s} />
                      <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Open ↗</button>
                    </div>
                  ))}
                  {m.l.length === 0 && (
                    <div style={{ padding: "16px 14px", textAlign: "center", color: "var(--fg-4)", fontSize: 12, fontStyle: "italic", borderTop: "1px dashed var(--sand-200)" }}>
                      Drop a video, audio, or doc here — or click +
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 6, padding: "8px 12px", borderTop: "1px solid var(--sand-100)" }}>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ Video</button>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ Audio</button>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ Text</button>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ Live call</button>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ Quiz</button>
                    <button className="wf-add" style={{ marginTop: 0, padding: "5px 10px", fontSize: 11 }}>+ PDF</button>
                  </div>
                </div>
              )}
            </div>
          ))}

          <button className="wf-add" style={{ width: "100%" }}>+ Add module</button>

          {/* Floating multi-select bar (annotated state) */}
          <div style={{ position: "sticky", bottom: 0, marginTop: 24, padding: "10px 16px", background: "var(--fg-1)", color: "#fff", borderRadius: 10, display: "flex", alignItems: "center", gap: 12, fontSize: 12 }}>
            <span style={{ fontWeight: 500 }}>3 lessons selected</span>
            <span style={{ opacity: 0.5 }}>·</span>
            <button style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: 12 }}>Move to module ▾</button>
            <button style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: 12 }}>Mark as preview</button>
            <button style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: 12 }}>Schedule…</button>
            <span className="wf-flex" />
            <button style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", padding: "5px 12px", borderRadius: 6, fontSize: 11, cursor: "pointer" }}>Clear</button>
            <button style={{ background: "#fff", border: "none", color: "var(--fg-1)", padding: "5px 12px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontWeight: 600 }}>Open in Studio →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---- CS2 ─────────────────────────────────────────────────────────
// Lesson Studio — focused single-lesson editor
const CS2_LessonStudio = () => (
  <div className="wf">
    <div className="wf-accentbar course" />
    <div className="wf-top">
      <button className="wf-back">←</button>
      <div className="wf-crumb">
        <span>Studio</span><span>/</span><span>Inner Child</span><span>/</span>
        <span style={{ color: "var(--fg-4)" }}>Module 02 · Listening</span><span>/</span>
        <strong>How the body holds story</strong>
      </div>
      <span className="wf-typepill"><span className="dot" style={{ background: "var(--purple-900)" }} /><TypeChip k="video" /></span>
      <span className="wf-flex" />
      <button className="wf-btn sm">← Prev lesson</button>
      <button className="wf-btn sm">Next lesson →</button>
      <span style={{ width: 12 }} />
      <span className="wf-savestate"><span className="dot" />Saved 8s ago</span>
      <button className="wf-btn">Preview as student</button>
      <button className="wf-btn primary">Done →</button>
    </div>

    <div style={{ flex: 1, display: "flex", overflow: "hidden", background: "var(--sand-100)" }}>
      {/* Left: video & timeline */}
      <div style={{ flex: 1, padding: "20px 24px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: "linear-gradient(135deg, #1a1710, #2a2218)", borderRadius: 12, aspectRatio: "16/9", position: "relative", overflow: "hidden", flexShrink: 0 }}>
          {/* faux video thumbnail */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 40%, rgba(124,58,237,0.3), transparent 60%), radial-gradient(circle at 70% 70%, rgba(34,124,87,0.2), transparent 60%)" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 60, height: 60, borderRadius: 30, background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--fg-1)", fontSize: 22 }}>▶</div>
          <div style={{ position: "absolute", top: 12, left: 14, fontSize: 10, color: "rgba(255,255,255,0.6)", letterSpacing: "0.08em", textTransform: "uppercase" }}>1080p · uploaded.mov</div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "30px 14px 12px", background: "linear-gradient(transparent, rgba(0,0,0,0.7))" }}>
            <div style={{ height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2, position: "relative", marginBottom: 8 }}>
              <div style={{ width: "32%", height: "100%", background: "var(--purple-900)", borderRadius: 2 }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff", fontSize: 11 }}>
              <span>04:31</span><span style={{ opacity: 0.6 }}>/</span><span style={{ opacity: 0.6 }}>14:08</span>
              <span className="wf-flex" />
              <span style={{ opacity: 0.7 }}>Captions on</span>
              <span style={{ opacity: 0.7 }}>1.0×</span>
            </div>
          </div>
        </div>

        {/* AI chapters */}
        <div style={{ background: "#fff", border: "1px solid var(--sand-200)", borderRadius: 10, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <strong style={{ fontSize: 12, fontWeight: 500 }}>Chapters</strong>
            <span style={{ fontSize: 10, fontWeight: 600, color: "var(--purple-900)", background: "var(--purple-50)", padding: "2px 7px", borderRadius: 3, letterSpacing: "0.04em", textTransform: "uppercase" }}>✦ Auto-detected</span>
            <span className="wf-flex" />
            <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>+ Add</button>
            <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Re-detect</button>
          </div>
          {[
            ["00:00", "Why the body keeps stories"],
            ["02:48", "Three places we hold tension"],
            ["06:12", "Demonstration — soft belly"],
            ["10:30", "Practice you can do today"],
          ].map(([t, n], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", fontSize: 12, borderTop: i ? "1px solid var(--sand-100)" : "none" }}>
              <span style={{ fontFamily: "var(--font-system)", color: "var(--fg-4)", fontSize: 11, width: 44 }}>{t}</span>
              <span style={{ flex: 1, color: "var(--fg-2)" }}>{n}</span>
              <span style={{ color: "var(--fg-5)", cursor: "grab", fontSize: 11 }}>⋮⋮</span>
            </div>
          ))}
        </div>

        {/* Captions / transcript */}
        <div style={{ background: "#fff", border: "1px solid var(--sand-200)", borderRadius: 10, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <strong style={{ fontSize: 12, fontWeight: 500 }}>Transcript</strong>
            <StatusDot s="ready" />
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>· Auto-generated · 99.4% confidence</span>
            <span className="wf-flex" />
            <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Edit</button>
            <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Download .vtt</button>
          </div>
          <div style={{ fontSize: 12, lineHeight: 1.7, color: "var(--fg-3)", maxHeight: 90, overflow: "hidden", position: "relative" }}>
            <span style={{ color: "var(--fg-4)", fontFamily: "var(--font-system)", marginRight: 8 }}>00:04</span>
            The body keeps a record. Long after the moment has passed, your shoulders, your jaw, the small hollow under your sternum — they remember.
            <span style={{ color: "var(--fg-4)", fontFamily: "var(--font-system)", marginRight: 8, marginLeft: 8 }}>00:18</span>
            And what we want to do today is just notice. Not change. Not fix.
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 30, background: "linear-gradient(transparent, #fff)" }} />
          </div>
        </div>
      </div>

      {/* Right: meta panel with tabs */}
      <div style={{ width: 380, borderLeft: "1px solid var(--sand-200)", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ display: "flex", borderBottom: "1px solid var(--sand-200)", padding: "0 14px", flexShrink: 0 }}>
          {["Lesson", "Resources", "Reflection", "Access"].map((t, i) => (
            <button key={t} style={{
              padding: "12px 12px 11px", border: "none", background: "transparent",
              fontSize: 12, fontWeight: 500, cursor: "pointer",
              color: i === 0 ? "var(--fg-1)" : "var(--fg-4)",
              borderBottom: i === 0 ? "2px solid var(--purple-900)" : "2px solid transparent",
              fontFamily: "inherit",
            }}>{t}</button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 24px" }}>
          <div className="wf-field" style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 11 }}>Title</label>
            <input className="wf-input" defaultValue="How the body holds story" />
          </div>
          <div className="wf-field" style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 11 }}>Description <span style={{ color: "var(--fg-4)" }}>· shown under the player</span></label>
            <textarea className="wf-textarea" rows={4} defaultValue={"A 14-minute walk through the three places we hold the most — and a soft demo for the belly. Sit somewhere supported."} style={{ fontSize: 12 }} />
            <button className="wf-btn sm" style={{ marginTop: 6, padding: "3px 8px", fontSize: 10 }}>✦ Co-pilot rewrite</button>
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <div className="wf-field" style={{ marginBottom: 0, flex: 1 }}>
              <label style={{ fontSize: 11 }}>Duration</label>
              <input className="wf-input sm" defaultValue="14:08" style={{ fontFamily: "var(--font-system)" }} />
            </div>
            <div className="wf-field" style={{ marginBottom: 0, flex: 1 }}>
              <label style={{ fontSize: 11 }}>Module</label>
              <select className="wf-select" defaultValue="02"><option value="01">01 · Meeting</option><option value="02">02 · Listening</option><option value="03">03 · Tending</option></select>
            </div>
          </div>

          <div className="wf-field" style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 11 }}>Thumbnail</label>
            <div style={{ display: "flex", gap: 6 }}>
              {[
                "linear-gradient(135deg, var(--purple-900), var(--purple-300))",
                "linear-gradient(135deg, var(--royale-green), var(--green-500))",
                "linear-gradient(135deg, #2a2218, #1a1710)",
              ].map((bg, i) => (
                <div key={i} style={{
                  flex: 1, aspectRatio: "16/9", borderRadius: 6, background: bg,
                  border: i === 0 ? "2px solid var(--purple-900)" : "2px solid transparent",
                  cursor: "pointer", position: "relative",
                }}>
                  {i === 0 && <span style={{ position: "absolute", bottom: 4, left: 6, fontSize: 9, color: "#fff", opacity: 0.8 }}>frame · 02:14</span>}
                </div>
              ))}
            </div>
            <button className="wf-btn sm" style={{ marginTop: 6, padding: "3px 8px", fontSize: 10 }}>Upload custom</button>
          </div>

          <div className="wf-field" style={{ marginBottom: 6 }}>
            <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11 }}>
              <span>Free preview</span>
              <div className="wf-toggle"><div className="dot" /></div>
            </label>
            <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 2 }}>Anyone can watch this lesson without enrolling.</div>
          </div>

          <div style={{ marginTop: 16, padding: 12, background: "var(--purple-50)", borderRadius: 8, fontSize: 11, color: "var(--purple-900)", lineHeight: 1.5 }}>
            <strong style={{ fontWeight: 600, display: "block", marginBottom: 4 }}>✦ Co-pilot</strong>
            Pacing in the demo (06:12 - 09:40) feels long. Consider trimming or splitting into a chapter so students can rejoin easily.
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10, background: "#fff" }}>Auto-split chapter</button>
              <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10, background: "transparent", color: "var(--purple-900)" }}>Dismiss</button>
            </div>
          </div>
        </div>

        {/* Lesson nav */}
        <div style={{ padding: "10px 14px", borderTop: "1px solid var(--sand-200)", background: "var(--sand-50)", display: "flex", alignItems: "center", gap: 8, fontSize: 11, flexShrink: 0 }}>
          <span style={{ color: "var(--fg-4)" }}>Lesson 2 of 9</span>
          <span className="wf-flex" />
          <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>← Welcome</button>
          <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>Body scan →</button>
        </div>
      </div>
    </div>
  </div>
);

// ---- CS3 ─────────────────────────────────────────────────────────
// Bulk upload tray — drop a folder, watch it process
const CS3_BulkUpload = () => {
  const queue = [
    { n: "01-welcome.mov", s: "ready", p: 100, m: "4:12 · 720p · captions ready", k: "video", d: "Module 01" },
    { n: "02-who-is-the-inner-child.mov", s: "ready", p: 100, m: "12:08 · 1080p · captions ready", k: "video", d: "Module 01" },
    { n: "03-first-meeting.mp3", s: "ready", p: 100, m: "18:42 · transcript ready", k: "audio", d: "Module 01" },
    { n: "04-body-holds-story.mov", s: "processing", p: 78, m: "Transcoding 1080p · captions queued", k: "video", d: "Module 02" },
    { n: "05-body-scan.mp3", s: "processing", p: 42, m: "Generating transcript", k: "audio", d: "Module 02" },
    { n: "06-reparenting-basics.mov", s: "processing", p: 18, m: "Uploading · 124 MB / 680 MB", k: "video", d: "Unassigned" },
    { n: "letter-prompt.pdf", s: "draft", p: 100, m: "1 page · ready to attach", k: "pdf", d: "Unassigned" },
    { n: "broken-export.mov", s: "error", p: 0, m: "Couldn't read codec — try MP4 / H.264", k: "video", d: "—" },
  ];

  return (
    <div className="wf">
      <div className="wf-accentbar course" />
      <div className="wf-top">
        <button className="wf-back">←</button>
        <div className="wf-crumb">
          <span>Studio</span><span>/</span><span>Inner Child</span><span>/</span>
          <strong>Bulk import</strong>
        </div>
        <span className="wf-flex" />
        <span className="wf-savestate"><span className="dot" style={{ background: "var(--purple-900)" }} />3 still processing · safe to leave</span>
        <button className="wf-btn">Cancel all</button>
        <button className="wf-btn primary">Done → 5 lessons added</button>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden", background: "var(--sand-100)" }}>
        <div style={{ flex: 1, padding: "24px 32px", overflowY: "auto" }}>
          <div className="wf-eyebrow" style={{ paddingLeft: 0 }}>Step · Bulk import</div>
          <h1 className="wf-h1" style={{ fontSize: 24, marginBottom: 6 }}>Drop a <em>folder</em>. We'll do the rest.</h1>
          <p className="wf-sub" style={{ marginBottom: 18, fontSize: 13 }}>Heelar transcodes, generates captions and transcripts, suggests titles from filenames, and proposes a module structure. You confirm.</p>

          {/* Drop zone */}
          <div style={{
            border: "2px dashed var(--purple-300)", borderRadius: 14, padding: "32px 24px",
            background: "var(--purple-50)", textAlign: "center", marginBottom: 24,
          }}>
            <div style={{ fontSize: 32, marginBottom: 8, color: "var(--purple-900)" }}>↥</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "var(--purple-900)", marginBottom: 6 }}>Drop more files or a folder</div>
            <div style={{ fontSize: 11, color: "var(--fg-4)", marginBottom: 12 }}>MP4, MOV, MP3, WAV, PDF, MD · up to 4 GB per file</div>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="wf-btn">From your computer</button>
              <button className="wf-btn">From Drive ↗</button>
              <button className="wf-btn">From Dropbox ↗</button>
              <button className="wf-btn">From Zoom recordings ↗</button>
            </div>
          </div>

          {/* Queue header */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <strong style={{ fontSize: 13, fontWeight: 500 }}>Queue · {queue.length} files</strong>
            <span style={{ fontSize: 11, color: "var(--fg-4)" }}>· 3 ready · 3 processing · 1 awaiting · 1 error</span>
            <span className="wf-flex" />
            <button className="wf-btn sm">Auto-assign to modules ✦</button>
          </div>

          {/* Queue rows */}
          <div style={{ background: "#fff", border: "1px solid var(--sand-200)", borderRadius: 10, overflow: "hidden" }}>
            {queue.map((q, i) => {
              const sCol = q.s === "ready" ? "var(--accent-green)" : q.s === "error" ? "var(--orange-600)" : q.s === "draft" ? "var(--fg-4)" : "var(--purple-900)";
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderTop: i ? "1px solid var(--sand-100)" : "none", fontSize: 12 }}>
                  <span style={{ width: 24, height: 24, borderRadius: 5, background: "color-mix(in oklab," + sCol + " 12%, white)", color: sCol, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>
                    {q.k === "video" ? "▶" : q.k === "audio" ? "♪" : q.k === "pdf" ? "▤" : "·"}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--font-system)", fontSize: 12, color: "var(--fg-2)", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{q.n}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {q.s !== "ready" && q.s !== "draft" && q.s !== "error" && (
                        <div style={{ width: 100, height: 3, borderRadius: 2, background: "var(--sand-200)", overflow: "hidden", flexShrink: 0 }}>
                          <div style={{ width: `${q.p}%`, height: "100%", background: sCol }} />
                        </div>
                      )}
                      <span style={{ fontSize: 11, color: "var(--fg-4)" }}>{q.m}</span>
                    </div>
                  </div>
                  {/* Module assignment */}
                  <select className="wf-select sm" defaultValue={q.d} style={{ width: 130, fontSize: 11, padding: "4px 8px" }}>
                    <option>Unassigned</option>
                    <option>Module 01</option>
                    <option>Module 02</option>
                    <option>Module 03</option>
                    <option>+ New module…</option>
                  </select>
                  <StatusDot s={q.s === "error" ? "draft" : q.s} />
                  <button className="wf-btn sm" style={{ padding: "3px 8px", fontSize: 10 }}>{q.s === "error" ? "Retry" : "Open"}</button>
                </div>
              );
            })}
          </div>

          {/* Smart suggestions */}
          <div style={{ marginTop: 18, padding: 14, background: "#fff", border: "1px solid var(--purple-300)", borderRadius: 10, borderLeft: "3px solid var(--purple-900)" }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--purple-900)", marginBottom: 6 }}>✦ Co-pilot suggests</div>
            <div style={{ fontSize: 12, color: "var(--fg-2)", lineHeight: 1.6, marginBottom: 10 }}>
              Filenames suggest a 2-module structure. <em style={{ color: "var(--fg-4)" }}>"01-…" → Module 01 · Meeting</em> and <em style={{ color: "var(--fg-4)" }}>"02-…" / "04-…" → Module 02 · Listening</em>. PDF moves to "Module 03 · Tending" as a resource.
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="wf-btn sm" style={{ padding: "4px 10px", fontSize: 11 }}>Apply suggestion</button>
              <button className="wf-btn sm" style={{ padding: "4px 10px", fontSize: 11, background: "transparent" }}>Show me how it'll look</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.CurriculumScreens = { CS1_Tree, CS2_LessonStudio, CS3_BulkUpload };
