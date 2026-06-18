/* global React, EditorialShared */

// ════════════════════════════════════════════════════════════════
// ARTICLE editorial — 5 phases, orange-500 accent (v2)
// "Writing a piece of writing — long-form, shorter than a course."
// ════════════════════════════════════════════════════════════════

const { HeelarStar: HS_A, Phase: BasePhase_A } = EditorialShared;

const A_PHASES = ["Subject", "Write", "Cover & meta", "Release", "Review"];
const A_CRUMB = "writing a piece";

const aPhone = (phase) => ({
  eyebrow: phase >= 2 ? "Article · 7 min read" : "Article",
  title: phase >= 1 ? "Why I stopped teaching meditation, and what I do instead" : "Your piece",
  meta: phase >= 1 ? [{ t: "★ 4.9", star: true }, { t: phase >= 1 ? "7 min read" : "—" }] : null,
  price: phase >= 3 ? { label: "Free", value: "" } : null,
  cta: phase >= 2 ? "Read" : "Coming soon",
});

const APhase = (props) => (
  <BasePhase_A type="blog" phases={A_PHASES} crumb={A_CRUMB} phone={aPhone} {...props} />
);

// ─── 1 · Subject ───
const A_E1 = () => (
  <APhase
    active={0} saved="Just now"
    eyebrow="Phase one · what is this piece"
    title="What are you <em>writing</em> about?"
    lede="A working title and a sentence about who it's for. The rest follows from the page itself."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Working title</span></label>
      <input className="ed-input lg" defaultValue="Why I stopped teaching meditation, and what I do instead" />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>One-sentence subject</span><span className="ed-ai"><HS_A size={10} /> Co-pilot</span></label>
      <textarea className="ed-textarea" defaultValue="An honest piece about why instructional meditation began to feel hollow, and the slower, less-named practice that replaced it." />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Tags</span></label>
      <div className="ed-chips">
        {["Meditation", "Practice", "Reflection"].map(c => <span key={c} className="ed-chip on">{c}</span>)}
        <span className="ed-chip add">+ tag</span>
      </div>
    </div>
  </APhase>
);

// ─── 2 · Write ───
const A_E2 = () => (
  <APhase
    active={1} saved="Saved 14s ago"
    eyebrow="Phase two · the piece itself"
    title="A page to <em>write</em> on."
    lede="No formatting menus to fight with. Plain text, headings, a few quotes. Heelar handles the rest."
  >
    <div className="ed-card flat" style={{ padding: 32, minHeight: 460, fontFamily: "var(--font-body)", color: "var(--ink-900)" }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 28, lineHeight: 1.2, margin: "0 0 18px", letterSpacing: "-0.01em" }}>
        Why I stopped teaching meditation
      </h2>
      <p style={{ fontSize: 17, color: "var(--ink-700)", margin: "0 0 28px", lineHeight: 1.5 }}>
        And what I do instead, on the cushion at six in the morning.
      </p>
      <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 18px" }}>
        For seven years I taught a thing called mindfulness meditation. I had decks. I had timing. I had a soft voice I would put on when I said the word <em>arrive</em>.
      </p>
      <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 18px" }}>
        Then one Sunday in February, fifteen minutes into a session with a woman in her sixties who had just lost her husband, I heard myself say <em>let the thoughts pass like clouds</em> and I wanted to stop the call. Her thoughts were not clouds. Her thoughts were her dead husband.
      </p>
      <blockquote style={{ borderLeft: "3px solid var(--ed-accent)", paddingLeft: 20, margin: "28px 0", fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 19, lineHeight: 1.4, color: "var(--ink-900)" }}>
        Practice, when you've been doing it long enough, stops being a thing you teach and starts being a thing you sit beside someone in.
      </blockquote>
      <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 18px", color: "var(--sand-500)" }}>
        I don't have a tidy ending for this piece yet. I'll keep writing.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 24, paddingTop: 16, borderTop: "1px dotted var(--sand-300)", fontFamily: "var(--font-system)", fontSize: 12, color: "var(--ink-700)" }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "var(--ed-accent)" }} />
        <span>1,247 words · 7 min read · saved 14s ago</span>
      </div>
    </div>
    <div className="ed-tip" style={{ marginTop: 18 }}>
      <span className="star"><HS_A size={14} /></span>
      <div className="ed-tip-body">
        <strong>Co-pilot:</strong> when you're closer to done, I can suggest a tighter close, or read it back for places where the voice slips.
      </div>
      <button className="ed-btn ghost sm" style={{ alignSelf: "flex-start" }}>Read it back</button>
    </div>
  </APhase>
);

// ─── 3 · Cover & meta ───
const A_E3 = () => (
  <APhase
    active={2} saved="Saved 1m ago"
    eyebrow="Phase three · how it appears"
    title="A <em>cover</em>, a subtitle, a hint of voice."
    lede="What appears on the listing card and at the top of the page."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Final title</span></label>
      <input className="ed-input lg" defaultValue="Why I stopped teaching meditation" />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Subtitle</span></label>
      <input className="ed-input" defaultValue="And what I do instead, on the cushion at six in the morning." />
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Cover image</span></label>
      <div className="ed-hero-zone">
        <div className="actions">
          <button className="ed-btn sm">Replace</button>
          <button className="ed-btn ghost sm">Use a Heelar still</button>
          <button className="ed-btn ghost sm">Type-only cover</button>
        </div>
        <span className="label">"Empty cushion at first light" · 1600×900</span>
      </div>
    </div>
    <div className="ed-field">
      <label className="ed-field-label"><span>Pull-quote (shown on the listing)</span></label>
      <textarea className="ed-textarea" rows={2} defaultValue="Practice, when you've been doing it long enough, stops being a thing you teach and starts being a thing you sit beside someone in." />
    </div>
  </APhase>
);

// ─── 4 · Release ───
const A_E4 = () => (
  <APhase
    active={3} saved="Saved 2m ago"
    eyebrow="Phase four · how it goes out"
    title="Public, members-only, or <em>quietly</em>."
    lede="Articles are usually free; sometimes you want to send a piece to your closest readers first."
  >
    <div className="ed-field">
      <label className="ed-field-label"><span>Visibility</span></label>
      <div className="ed-choices cols-3">
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Public</h4><p>On your studio page and the marketplace.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Members only</h4><p>Just the people who pay.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Unlisted</h4><p>Link-only, hidden from feeds.</p></div></div>
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>Send it to <em>your readers</em></h2></div>
      <div className="ed-card">
        {[
          { t: "Email it to subscribers", on: true, n: "248 people · the full piece, in the inbox." },
          { t: "Pin to studio homepage", on: true, n: "First piece visitors see for 7 days." },
          { t: "Allow comments", on: false, n: "Replies in private, only you see them." },
        ].map((row, i, arr) => (
          <div key={row.t} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px dotted var(--sand-300)" : "none" }}>
            <div className={`ed-toggle ${row.on ? "on" : ""}`}><div className="dot" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink-900)", fontWeight: 500 }}>{row.t}</div>
              <div style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{row.n}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="ed-section">
      <div className="ed-section-head"><h2>When</h2></div>
      <div className="ed-choices cols-3">
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Now</h4><p>Live the moment you publish.</p></div></div>
        <div className="ed-choice on"><div className="ring" /><div className="body"><h4>Sunday morning</h4><p>The slow-read window.</p></div></div>
        <div className="ed-choice"><div className="ring" /><div className="body"><h4>Custom</h4><p>Pick a day & time.</p></div></div>
      </div>
    </div>
  </APhase>
);

// ─── 5 · Review ───
const A_E5 = () => (
  <APhase
    active={4} saved="Saved 3m ago"
    eyebrow="Phase five · the final read"
    title="<em>Send</em> it?"
    lede="A last look before this lands in inboxes and on your studio page."
  >
    <div className="ed-card" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--sand-200)" }}>
        <div className="ed-eyebrow" style={{ marginBottom: 6 }}><HS_A size={11} /><span>Your piece</span></div>
        <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 22, color: "var(--ink-900)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>Why I stopped teaching meditation</h3>
        <p style={{ fontFamily: "var(--font-heart)", fontStyle: "italic", fontSize: 14, color: "var(--ink-700)", margin: 0, lineHeight: 1.5 }}>And what I do instead, on the cushion at six in the morning.</p>
      </div>
      <div style={{ padding: "8px 24px" }}>
        <div className="ed-check">
          {[
            ["Length", "1,247 words · 7 min read", "ok"],
            ["Cover", "Empty cushion at first light", "ok"],
            ["Pull-quote", "Set", "ok"],
            ["Visibility", "Public · marketplace + studio", "ok"],
            ["Email", "Sending to 248 subscribers Sunday 9am", "ok"],
            ["Closing paragraph", "Reads as a placeholder — wants a final pass", "todo"],
          ].map(([k, v, state]) => (
            <div className="row" key={k}>
              <span className={`tick ${state === "todo" ? "todo" : ""}`}>{state === "todo" ? "!" : "✓"}</span>
              <span className="label">{k}</span>
              <span className="v">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="ed-publish">
      <h2>One paragraph from <em>done</em>.</h2>
      <p>The closing reads as a placeholder. You can keep going, save as a draft, or publish and edit live — articles can be edited after they're sent.</p>
      <div className="actions">
        <button className="ed-btn">Schedule for Sunday 9am ↗</button>
        <button className="ed-btn ghost">Keep writing</button>
        <button className="ed-btn ghost">Save as draft</button>
      </div>
    </div>
  </APhase>
);

window.ArticleEditorial = { A_E1, A_E2, A_E3, A_E4, A_E5 };
