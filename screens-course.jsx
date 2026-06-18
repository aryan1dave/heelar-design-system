/* global React, HeelarCreator */
const { TYPE_META, Topbar, Rail, PhonePreview, StepFooter, Editor } = HeelarCreator;

// ════════════════════════════════════════════════════════════════
// COURSE — 8 screens
// ════════════════════════════════════════════════════════════════

const Course_1_Intent = () => (
  <Editor type="course" step="Type & intent" active={0} saved="Just now">
    <div className="wf-eyebrow">Step 1 · The container</div>
    <h1 className="wf-h1">What's the <em>arc</em> of this course?</h1>
    <p className="wf-sub">A course is a body of work students travel through. Start with the destination.</p>
    <div className="wf-field">
      <label>Working title</label>
      <input className="wf-input lg" defaultValue="Inner Child — A 6-week journey home" />
    </div>
    <div className="wf-field">
      <label>By the end, students will…</label>
      <textarea className="wf-textarea" rows={3} defaultValue={"Have met their younger self with compassion. Built three daily practices for re-parenting. Made peace with one core wound."} />
    </div>
    <div className="wf-field">
      <label>Pace</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Self-paced</h5><p>Students start anytime, move at their pace</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Cohort</h5><p>Everyone starts the same week</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Drip</h5><p>One module per week, auto-released</p></div></div>
      </div>
    </div>
    <div className="wf-field">
      <label>Estimated total time</label>
      <input className="wf-input" defaultValue="~6 hours of video + 30 min/week practice" />
    </div>
    <StepFooter />
  </Editor>
);

const Course_2_Core = () => (
  <Editor type="course" step="Core details" active={1} saved="Saved 8s ago">
    <div className="wf-eyebrow">Step 2 · The pitch</div>
    <h1 className="wf-h1">Why this <em>course</em>?</h1>
    <p className="wf-sub">A clear promise reads better than a clever one. <span className="wf-ai">✨ Co-pilot draft</span></p>
    <div className="wf-field"><label>Headline</label>
      <input className="wf-input lg" defaultValue="Re-parent the part of you that never grew up" /></div>
    <div className="wf-field"><label>Description</label>
      <textarea className="wf-textarea" rows={5} defaultValue={"Six weeks of guided practice — short videos, daily journal prompts, two live group calls — designed to soften the edges around your earliest wounds. We move slowly. There's no homework you must finish."} /></div>
    <div className="wf-field"><label>Course cover</label>
      <div className="wf-hero-zone" style={{ background:"linear-gradient(135deg, var(--purple-900), var(--purple-300))" }}>
        <div className="label">Heelar can generate a cover from your title</div>
      </div></div>
    <div className="wf-field"><label>What's included</label>
      <div className="wf-2col">
        {["6 video modules","Daily journal prompts","2 live group calls","Private community","Audio takeaways","Lifetime access"].map(f => (
          <div key={f} style={{ display:"flex", gap:8, alignItems:"center", padding:"8px 12px", border:"1px solid var(--sand-200)", borderRadius:10, fontSize:13, background:"#fff" }}>
            <span style={{ color:"var(--royale-green)" }}>✓</span>{f}
          </div>
        ))}
      </div>
    </div>
    <StepFooter />
  </Editor>
);

const Course_3_Structure = () => (
  <Editor type="course" step="Structure" active={2} saved="Saved 14s ago" showPreview={false}>
    <div className="wf-eyebrow">Step 3 · Curriculum</div>
    <h1 className="wf-h1">The <em>curriculum</em>.</h1>
    <p className="wf-sub">Modules and lessons. Drag to reorder. <span className="wf-ai">✨ Outline with AI</span></p>

    {[
      { n: "01", t: "Meeting the inner child", l: [
        { i:"video", n:"Welcome", m:"4 min" },
        { i:"video", n:"Who is the inner child?", m:"12 min" },
        { i:"audio", n:"First meeting meditation", m:"18 min" },
        { i:"text",  n:"Journal: My earliest memory", m:"Prompt" },
      ]},
      { n: "02", t: "Listening", l: [
        { i:"video", n:"How the body holds story", m:"14 min" },
        { i:"audio", n:"Body scan", m:"22 min" },
        { i:"live",  n:"Group call · Week 1", m:"60 min · scheduled" },
      ]},
      { n: "03", t: "Tending wounds", l: [
        { i:"video", n:"Re-parenting basics", m:"16 min" },
        { i:"text",  n:"Letter to younger you", m:"Prompt" },
      ]},
    ].map(m => (
      <div key={m.n} className="wf-module">
        <div className="wf-module-head">
          <span className="grip">⋮⋮</span>
          <span className="num">Module {m.n}</span>
          <strong>{m.t}</strong>
          <span className="count">{m.l.length} lessons</span>
          <span style={{ color:"var(--fg-4)", fontSize:11 }}>···</span>
        </div>
        <div className="wf-lessons">
          {m.l.map((l, i) => (
            <div key={i} className="wf-lesson">
              <span className="grip" style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span>
              <span className={`icon ${l.i}`}>{l.i==="video"?"▶":l.i==="audio"?"♪":l.i==="text"?"✎":"●"}</span>
              <span className="title">{l.n}</span>
              <span className="meta">{l.m}</span>
            </div>
          ))}
          <div className="wf-lesson" style={{ color:"var(--fg-4)" }}>
            <span style={{ width:24 }} />
            <button className="wf-add" style={{ marginTop:0, padding:"4px 10px", fontSize:11 }}>+ Add lesson</button>
          </div>
        </div>
      </div>
    ))}
    <button className="wf-add">+ Add module</button>
    <StepFooter />
  </Editor>
);

const Course_4_Schedule = () => (
  <Editor type="course" step="Schedule" active={3} saved="Saved 30s ago">
    <div className="wf-eyebrow">Step 4 · Pacing & releases</div>
    <h1 className="wf-h1">When does each <em>module</em> open?</h1>
    <p className="wf-sub">Drip releases keep students paced and reduce overwhelm.</p>
    <div className="wf-field">
      <label>Release schedule</label>
      <div className="wf-2col">
        <div className="wf-radio-card"><div className="ring" /><div><h5>All at once</h5><p>Students see everything immediately</p></div></div>
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Drip weekly</h5><p>One module per week from enrollment</p></div></div>
      </div>
    </div>
    <div className="wf-card" style={{ padding: 0 }}>
      {[
        { w:"Week 1", t:"Meeting the inner child", d:"Day 0" },
        { w:"Week 2", t:"Listening", d:"Day 7" },
        { w:"Week 3", t:"Tending wounds", d:"Day 14" },
        { w:"Week 4", t:"Boundaries from love", d:"Day 21" },
        { w:"Week 5", t:"Integration", d:"Day 28" },
        { w:"Week 6", t:"Closing ritual", d:"Day 35" },
      ].map((r,i) => (
        <div key={r.w} className="wf-lesson">
          <span className="icon" style={{ background:"var(--purple-50)", color:"var(--purple-900)", fontFamily:"var(--font-system)", fontWeight:600, width:36 }}>{r.w.split(" ")[1]}</span>
          <span className="title"><strong style={{ fontWeight:500 }}>{r.w}</strong> · {r.t}</span>
          <span className="meta">Opens {r.d}</span>
        </div>
      ))}
    </div>
    <div className="wf-sec-h"><h3>Live calls</h3></div>
    <div className="wf-card">
      <div className="wf-time">
        <span className="when" style={{ background:"var(--purple-50)", color:"var(--purple-900)" }}>WEEK 2 · WED 18:00</span>
        <div className="what"><strong>Group call · Listening</strong><em>60 min · Heelar Meet</em></div>
      </div>
    </div>
    <button className="wf-add">+ Schedule another call</button>
    <StepFooter />
  </Editor>
);

const Course_5_Logistics = () => (
  <Editor type="course" step="Logistics" active={4} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 5 · Community & support</div>
    <h1 className="wf-h1">How will you <em>support</em> them?</h1>
    <p className="wf-sub">Containers students stay in finish at 3-5× the rate of solo courses.</p>
    <div className="wf-field"><label>Community space</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Heelar Circle</h5><p>Built-in, threaded, calm</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>External link</h5><p>Discord, Telegram</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>None</h5><p>Self-paced solo</p></div></div>
      </div></div>
    <div className="wf-field"><label>Direct messages</label>
      <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="wf-toggle on"><div className="dot" /></div>
        <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Allow students to message me</strong>
          <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Quiet hours: after 9pm IST</div>
        </div>
      </div></div>
    <div className="wf-field"><label>Completion certificate</label>
      <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="wf-toggle on"><div className="dot" /></div>
        <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Issue a Heelar certificate</strong>
          <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Generated automatically when 100% complete</div>
        </div>
      </div></div>
    <div className="wf-field"><label>Prerequisites <span style={{ color:"var(--fg-4)", fontWeight:400 }}>(optional)</span></label>
      <textarea className="wf-textarea" rows={2} placeholder="None — open to anyone curious. Or describe what they should bring." /></div>
    <StepFooter />
  </Editor>
);

const Course_6_Pricing = () => (
  <Editor type="course" step="Pricing & access" active={5} saved="Saved 2m ago">
    <div className="wf-eyebrow">Step 6 · Exchange</div>
    <h1 className="wf-h1">What's the <em>investment</em>?</h1>
    <p className="wf-sub">Most 6-week courses on Heelar price between $120-$280.</p>
    <div className="wf-field"><label>Pricing model</label>
      <div className="wf-2col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>One-time</h5><p>$240 — full access on enrollment</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Instalments</h5><p>3 × $85 over 3 months</p></div></div>
      </div></div>
    <div className="wf-2col">
      <div className="wf-field"><label>Price</label>
        <input className="wf-input lg" defaultValue="$240" style={{ fontFamily:"var(--font-system)" }} /></div>
      <div className="wf-field"><label>Currency</label>
        <select className="wf-select" defaultValue="USD"><option>USD</option><option>EUR</option><option>INR</option></select></div>
    </div>
    <div className="wf-field"><label>Sliding-scale & scholarships</label>
      <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="wf-toggle on"><div className="dot" /></div>
        <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Offer 3 scholarship spots per cohort</strong>
          <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Heelar will route applications to you</div>
        </div>
      </div></div>
    <div className="wf-summary">
      <div className="wf-summary-row"><span>List price</span><span>$240.00</span></div>
      <div className="wf-summary-row"><span>Heelar service fee · 5%</span><span>− $12.00</span></div>
      <div className="wf-summary-row"><span>Payment processing</span><span>− $7.20</span></div>
      <div className="wf-summary-row total"><span>You receive per enrollment</span><span>$220.80</span></div>
    </div>
    <StepFooter />
  </Editor>
);

const Course_7_Polish = () => (
  <Editor type="course" step="Polish" active={6} saved="Saved 3m ago">
    <div className="wf-eyebrow">Step 7 · Course room</div>
    <h1 className="wf-h1">The <em>welcome</em> & cadence.</h1>
    <p className="wf-sub">What students see when they enroll, and the rhythm of your check-ins.</p>
    <div className="wf-tip"><span className="icn">✦</span><div><strong>Heelar Co-pilot:</strong> a welcome video doubles week-1 retention. Want a 60-second script outline?</div></div>
    <div className="wf-sec-h"><h3>Welcome message</h3></div>
    <textarea className="wf-textarea" rows={4} defaultValue={"Welcome. The first thing — slow down. Module 1 will open in your dashboard right now. There's no rush. We move at the pace your nervous system can hold."} />
    <div className="wf-sec-h"><h3>Email cadence</h3></div>
    <div className="wf-card" style={{ padding:0 }}>
      {[
        ["On enrollment","Welcome + Module 1 unlock", true],
        ["Each Monday","Weekly nudge with prompt", true],
        ["Mid-course (week 3)","Check-in + space for reply", true],
        ["On completion","Closing reflection + offer", true],
        ["30 days after","\"How is it landing?\" follow-up", false],
      ].map(([w,t,a],i,arr) => (
        <div key={w} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none", fontSize:13 }}>
          <div className={`wf-toggle ${a?"on":""}`}><div className="dot" /></div>
          <strong style={{ width:140, fontWeight:500, fontSize:12 }}>{w}</strong>
          <span style={{ flex:1, color:"var(--fg-3)" }}>{t}</span>
        </div>
      ))}
    </div>
    <StepFooter />
  </Editor>
);

const Course_8_Review = () => (
  <Editor type="course" step="Review & publish" active={7} saved="Saved 4m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 8 · Final look</div>
    <h1 className="wf-h1">All <em>set</em>?</h1>
    <p className="wf-sub">A pre-flight before you publish — common gaps caught here.</p>
    <div className="wf-checklist">
      {[["Curriculum","6 modules · 18 lessons",true],["Cover image","Generated · re-roll if needed",true],["Pricing","$240 one-time + scholarships",true],["Drip schedule","Weekly, Mon morning UTC",true],["Welcome message","Drafted",true],["Live calls","2 scheduled · Heelar Meet",true],["Captions","Auto-generated for video lessons",false]].map(([k,v,d]) => (
        <div key={k} className="item">
          <span className={`check ${d?"":"todo"}`}>{d?"✓":"!"}</span>
          <strong style={{ flex:1, fontWeight:500, color:"var(--fg-1)" }}>{k}</strong>
          <span style={{ color: d?"var(--fg-4)":"var(--orange-600)", fontSize:12 }}>{v}</span>
        </div>
      ))}
    </div>
    <div className="wf-publish-hero" style={{ marginTop:28, background:"var(--purple-900)" }}>
      <h2>Publish to <em>your students</em>?</h2>
      <p>You'll be the 4th course on Heelar this week. Welcome.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Soft-launch (invite-only)</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color:"var(--purple-900)", border:"none", fontWeight:600 }}>Publish ↗</button>
      </div>
    </div>
  </Editor>
);

window.CourseScreens = { Course_1_Intent, Course_2_Core, Course_3_Structure, Course_4_Schedule, Course_5_Logistics, Course_6_Pricing, Course_7_Polish, Course_8_Review };
