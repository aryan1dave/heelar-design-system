/* global React, HeelarCreator */
const { Editor, StepFooter } = HeelarCreator;

// ════════════════════════════════════════════════════════════════
// VIDEO / AUDIO — 6 screens (parameterized by `kind` = "video" | "audio")
// ════════════════════════════════════════════════════════════════

const KIND_DETAIL = {
  video: {
    title: "Video", glyph: "▶",
    upload: { primary: "Drop a video file", secondary: "MP4, MOV — up to 4GB · we handle compression",
              alt: "or record one in browser", icon: "▶" },
    artifacts: ["Auto captions","Chapters","Thumbnail"],
  },
  audio: {
    title: "Audio", glyph: "♪",
    upload: { primary: "Drop an audio file", secondary: "MP3, WAV, M4A — up to 500MB",
              alt: "or record straight in browser", icon: "♪" },
    artifacts: ["Auto transcript","Chapters","Cover art"],
  },
};

const VA1 = ({ kind = "video" }) => {
  const k = KIND_DETAIL[kind];
  return (
    <Editor type={kind} step="Upload" active={0} saved="Just now" showPreview={false}>
      <div className="wf-eyebrow">Step 1 · Bring it in</div>
      <h1 className="wf-h1">Drop a <em>{kind}</em>.</h1>
      <p className="wf-sub">Upload, record, or pull from your library. Heelar auto-generates captions, chapters and a thumbnail.</p>
      <div className="wf-drop" style={{ padding: "56px 32px" }}>
        <div className="glyph">{k.upload.icon}</div>
        <h4>{k.upload.primary}</h4>
        <p>{k.upload.secondary}</p>
        <div style={{ display:"flex", gap:8, marginTop:14 }}>
          <button className="wf-btn primary">Choose file</button>
          <button className="wf-btn">{k.upload.alt}</button>
          <button className="wf-btn">From library</button>
        </div>
      </div>
      <div className="wf-sec-h"><h3>Recently uploaded</h3></div>
      <div className="wf-3col">
        {[1,2,3].map(i => (
          <div key={i} style={{ aspectRatio: kind==="audio"?"1":"16/9", borderRadius:12, background:"var(--sand-200)", border:"1px solid var(--sand-300)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--sand-500)", fontSize:11 }}>{kind} · 2025-03-{i+9}</div>
        ))}
      </div>
      <StepFooter back="← Cancel" next="Continue → Process" />
    </Editor>
  );
};

const VA2 = ({ kind = "video" }) => (
  <Editor type={kind} step="Process" active={1} saved="Saved 8s ago" showPreview={false}>
    <div className="wf-eyebrow">Step 2 · We're listening</div>
    <h1 className="wf-h1">Heelar is <em>processing</em>…</h1>
    <p className="wf-sub">This usually takes 1-3 minutes. You can keep editing the rest while we work.</p>
    <div className="wf-card" style={{ padding: 20 }}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
        <div style={{ width:80, height: kind==="audio"?80:48, borderRadius:8, background:"linear-gradient(135deg, var(--royale-green), var(--purple-900))", flexShrink:0 }} />
        <div style={{ flex:1 }}>
          <strong style={{ display:"block", fontSize:14, color:"var(--fg-1)" }}>Reset & rest sound bath.{kind==="video"?"mp4":"mp3"}</strong>
          <span style={{ fontSize:12, color:"var(--fg-4)" }}>{kind==="video"?"284 MB · 1080p · 14:32":"42 MB · 14:32"}</span>
        </div>
        <span style={{ fontSize:11, color:"var(--royale-green)", fontWeight:500 }}>67%</span>
      </div>
      <div style={{ height:6, borderRadius:3, background:"var(--sand-200)", overflow:"hidden" }}>
        <div style={{ width:"67%", height:"100%", background:"var(--royale-green)" }} />
      </div>
    </div>
    <div className="wf-card" style={{ padding:0, marginTop:16 }}>
      {[
        { t:"Upload complete", d:true },
        { t:"Transcribing…",   d:true, sub:"OpenAI Whisper · auto language detection" },
        { t:"Generating chapters", d:false, sub:"Identifying natural pauses" },
        { t:"Creating thumbnails", d:false, sub:"Picking 3 candidate frames" },
        { t:"Final encoding",  d:false },
      ].map((s,i,arr) => (
        <div key={s.t} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none" }}>
          <span style={{ width:18, height:18, borderRadius:9, background: s.d?"var(--green-50)":"var(--sand-200)", color: s.d?"var(--royale-green)":"var(--fg-4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, flexShrink:0 }}>{s.d?"✓":i===2?"…":""}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, color: s.d?"var(--fg-3)":"var(--fg-2)", fontWeight: s.d?400:500 }}>{s.t}</div>
            {s.sub && <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>{s.sub}</div>}
          </div>
        </div>
      ))}
    </div>
    <div className="wf-tip" style={{ marginTop:16 }}><span className="icn">✦</span><div><strong>Heads up:</strong> you can keep filling in the rest below — we'll merge in the auto-generated transcript and chapters when ready.</div></div>
    <StepFooter />
  </Editor>
);

const VA3 = ({ kind = "video" }) => (
  <Editor type={kind} step="Core details" active={2} saved="Saved 18s ago">
    <div className="wf-eyebrow">Step 3 · Title & description</div>
    <h1 className="wf-h1">What is this <em>{kind}</em>?</h1>
    <p className="wf-sub">Heelar drafts these from the transcript — edit before publishing.</p>
    <div className="wf-field"><label>Title</label>
      <input className="wf-input lg" defaultValue="A 14-minute sound bath to reset the day" />
      <div className="hint">✨ AI-suggested · 3 alternates available</div></div>
    <div className="wf-field"><label>Description</label>
      <textarea className="wf-textarea" rows={4} defaultValue={"Lie down, close your eyes, and let bowls and gongs settle the noise of the day. Best with headphones, in dim light."} />
      <div className="hint">✨ Drafted from transcript · edit freely</div></div>
    <div className="wf-field"><label>Series / collection</label>
      <select className="wf-select" defaultValue="reset"><option value="reset">Sound for the nervous system</option><option>+ New series</option></select></div>
    <div className="wf-field"><label>Tags</label>
      <div className="wf-taglist">
        <span className="wf-tagchip">Sound bath <span className="x">×</span></span>
        <span className="wf-tagchip">14 min <span className="x">×</span></span>
        <span className="wf-tagchip">Bowls <span className="x">×</span></span>
        <span className="wf-tagchip">Sleep-friendly <span className="x">×</span></span>
        <span style={{ color:"var(--fg-4)", fontSize:11 }}>+ tag</span>
      </div></div>
    <StepFooter />
  </Editor>
);

const VA4 = ({ kind = "video" }) => (
  <Editor type={kind} step="Polish" active={3} saved="Saved 30s ago" showPreview={false}>
    <div className="wf-eyebrow">Step 4 · Touch up</div>
    <h1 className="wf-h1">{kind === "video" ? "Pick a thumbnail" : "Cover art"} · <em>captions</em> · chapters.</h1>
    <p className="wf-sub">All auto-generated. Override anything you want.</p>
    <div className="wf-sec-h"><h3>{kind === "video" ? "Thumbnail" : "Cover"}</h3></div>
    <div className="wf-3col">
      {["a","b","c"].map((c,i) => (
        <div key={c} style={{ aspectRatio: kind==="audio"?"1":"16/9", borderRadius:12, background: i===0 ? "linear-gradient(135deg, var(--royale-green), var(--green-300))" : "linear-gradient(135deg, var(--sand-300), var(--sand-200))", border: i===0?"2px solid var(--royale-green)":"1px solid var(--sand-300)", position:"relative", display:"flex", alignItems:"end", padding:8 }}>
          {i===0 && <span className="wf-tagchip" style={{ background:"var(--royale-green)", color:"#fff", fontSize:10 }}>Selected</span>}
        </div>
      ))}
    </div>
    <button className="wf-add">{kind === "video" ? "Upload custom thumbnail" : "Use Heelar generative cover"}</button>

    <div className="wf-sec-h"><h3>Chapters</h3></div>
    <div className="wf-card" style={{ padding:0 }}>
      {[["00:00","Intro & breath"],["02:14","Bowls — first wave"],["07:30","Gongs"],["12:00","Closing & integration"]].map(([t,n],i,arr) => (
        <div key={t} className="wf-lesson" style={{ borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none" }}>
          <span className="icon" style={{ background:"var(--green-50)", color:"var(--royale-green)", fontFamily:"var(--font-system)", width:48 }}>{t}</span>
          <span className="title">{n}</span>
          <span className="meta">edit</span>
        </div>
      ))}
    </div>

    <div className="wf-sec-h"><h3>{kind === "video" ? "Captions" : "Transcript"}</h3></div>
    <div className="wf-card" style={{ padding:14, fontSize:12, color:"var(--fg-3)", lineHeight:1.7, maxHeight:140, overflow:"auto" }}>
      <div><strong style={{ color:"var(--fg-4)", fontFamily:"var(--font-system)", fontSize:11, marginRight:8 }}>00:04</strong>Welcome. Let's begin with three slow breaths.</div>
      <div><strong style={{ color:"var(--fg-4)", fontFamily:"var(--font-system)", fontSize:11, marginRight:8 }}>00:18</strong>Feel the floor under you, and let the body soften…</div>
      <div><strong style={{ color:"var(--fg-4)", fontFamily:"var(--font-system)", fontSize:11, marginRight:8 }}>02:14</strong>[bowls]</div>
      <div style={{ color:"var(--fg-4)", marginTop:8 }}>… 14 min · 218 lines · <span style={{ color:"var(--royale-green)", cursor:"pointer" }}>Open editor</span></div>
    </div>
    <StepFooter />
  </Editor>
);

const VA5 = ({ kind = "video" }) => (
  <Editor type={kind} step="Pricing & access" active={4} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 5 · Who can listen</div>
    <h1 className="wf-h1">Who is this <em>for</em>?</h1>
    <p className="wf-sub">Standalone {kind}s often live free as discovery. Premium {kind}s sit behind Heelar+ or paid access.</p>
    <div className="wf-field"><label>Visibility</label>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Free · public</h5><p>Anyone on Heelar can play. Funds your reach.</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Heelar+ subscribers</h5><p>Members-only. You're paid per minute streamed.</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>One-time purchase</h5><p>Listeners pay $4.99 for permanent access.</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Course / circle members only</h5><p>Linked to one of your existing offerings.</p></div></div>
      </div></div>
    <div className="wf-field"><label>Allow downloads</label>
      <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="wf-toggle on"><div className="dot" /></div>
        <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Listeners can download for offline use</strong>
          <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Recommended for sleep / morning practice content</div>
        </div>
      </div></div>
    <StepFooter />
  </Editor>
);

const VA6 = ({ kind = "video" }) => (
  <Editor type={kind} step="Review & publish" active={5} saved="Saved 2m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 6 · Last look</div>
    <h1 className="wf-h1">Send it <em>out</em>?</h1>
    <div className="wf-checklist">
      {[["File","14:32 · processed",true],["Title & description","Drafted from transcript",true],[kind==="video"?"Thumbnail":"Cover art","Heelar-suggested · approved",true],["Chapters","4 · auto-generated",true],[kind==="video"?"Captions":"Transcript","218 lines · auto",true],["Visibility","Free · public",true],["Series","Sound for the nervous system",true]].map(([k,v]) => (
        <div key={k} className="item"><span className="check">✓</span><strong style={{ flex:1, fontWeight:500 }}>{k}</strong><span style={{ color:"var(--fg-4)", fontSize:12 }}>{v}</span></div>
      ))}
    </div>
    <div className="wf-publish-hero" style={{ marginTop:28, background: kind==="audio" ? "var(--purple-900)" : "var(--royale-green)" }}>
      <h2>Publish to your <em>library</em>?</h2>
      <p>Existing followers will see this in their For You feed within an hour.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Schedule for Mon 7am</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color: kind==="audio"?"var(--purple-900)":"var(--royale-green)", border:"none", fontWeight:600 }}>Publish ↗</button>
      </div>
    </div>
  </Editor>
);

// ════════════════════════════════════════════════════════════════
// BLOG / ARTICLE — 5 screens
// ════════════════════════════════════════════════════════════════

const B1 = () => (
  <Editor type="blog" step="Type & intent" active={0} saved="Just now" showPreview={false}>
    <div className="wf-eyebrow">Step 1 · Begin</div>
    <h1 className="wf-h1">A blank page, with <em>structure</em>.</h1>
    <p className="wf-sub">Pick a starting shape, or begin with nothing.</p>
    <div className="wf-2col" style={{ marginBottom:16 }}>
      <div className="wf-typecard active">
        <div className="icon" style={{ background:"var(--orange-100)", color:"var(--orange-500)" }}>✎</div>
        <h4>Blank essay</h4><p>Just you and the page</p>
      </div>
      <div className="wf-typecard">
        <div className="icon" style={{ background:"var(--orange-100)", color:"var(--orange-500)" }}>❝</div>
        <h4>Reflection / journal entry</h4><p>Date-stamped, intimate format</p>
      </div>
      <div className="wf-typecard">
        <div className="icon" style={{ background:"var(--orange-100)", color:"var(--orange-500)" }}>≡</div>
        <h4>How-to guide</h4><p>Steps + photos, like a recipe</p>
      </div>
      <div className="wf-typecard">
        <div className="icon" style={{ background:"var(--orange-100)", color:"var(--orange-500)" }}>✦</div>
        <h4>Practice notes</h4><p>Short observations from sessions</p>
      </div>
    </div>
    <div className="wf-tip"><span className="icn">✦</span><div><strong>Or:</strong> paste a Google Doc, Notion page, or Substack URL — we'll bring it in.</div></div>
    <StepFooter back="← Cancel" next="Open editor →" />
  </Editor>
);

const B2 = () => (
  <Editor type="blog" step="Write" active={1} saved="Saving…" showPreview={false} showRail={false}>
    <div style={{ maxWidth: 720, margin:"0 auto", paddingTop: 8 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:24, fontSize:11, color:"var(--fg-4)", textTransform:"uppercase", letterSpacing:"0.12em", fontWeight:600 }}>
        <span style={{ color:"var(--orange-500)" }}>● Article</span>
        <span>·</span>
        <span>Draft</span>
        <span style={{ flex:1 }} />
        <span style={{ textTransform:"none", letterSpacing:0, fontWeight:400 }}>~6 min read · 1,142 words</span>
      </div>
      <input style={{ width:"100%", border:"none", outline:"none", background:"transparent", fontFamily:"var(--font-display)", fontSize:36, fontWeight:300, color:"var(--fg-1)", letterSpacing:"-0.01em", lineHeight:1.2, marginBottom:8 }} defaultValue="Stillness is not the absence of sound" />
      <input style={{ width:"100%", border:"none", outline:"none", background:"transparent", fontFamily:"var(--font-heart)", fontStyle:"italic", fontSize:20, color:"var(--fg-3)", marginBottom:24, fontWeight:400 }} defaultValue="On what I learned from a year of holding bowls." />

      <div style={{ display:"flex", alignItems:"center", gap:14, fontSize:12, color:"var(--fg-4)", marginBottom:32, paddingBottom:16, borderBottom:"1px solid var(--sand-200)" }}>
        <div style={{ width:28, height:28, borderRadius:14, background:"linear-gradient(135deg, var(--royale-green), var(--purple-900))" }} />
        <span>Gaurav Harchwani</span>
        <span>·</span>
        <span>March 12 · Ubud</span>
      </div>

      <p style={{ fontFamily:"var(--font-display)", fontSize:18, lineHeight:1.7, color:"var(--fg-2)", marginBottom:18 }}>The first time I held a singing bowl I dropped it. <span style={{ background:"rgba(245,158,66,0.18)", borderRadius:2, padding:"0 1px" }}>It rang anyway</span>, lopsided and ashamed of itself, and a woman in the back of the room laughed.</p>
      <p style={{ fontFamily:"var(--font-display)", fontSize:18, lineHeight:1.7, color:"var(--fg-2)", marginBottom:18 }}>I'm writing this a year later, after maybe four hundred sessions, mostly to remember what changed.</p>
      <div style={{ background: "var(--sand-100)", borderRadius:12, padding:"24px 32px", textAlign:"center", color:"var(--fg-4)", fontSize:13, margin:"24px 0", border:"1px dashed var(--sand-300)" }}>Image · drag here, or paste</div>
      <p style={{ fontFamily:"var(--font-display)", fontSize:18, lineHeight:1.7, color:"var(--fg-2)" }}>The thing nobody told me is that <span style={{ background:"rgba(15,78,41,0.12)", color:"var(--royale-green)", borderRadius:2, padding:"0 2px", fontWeight:500, position:"relative" }}>stillness has texture<span style={{ position:"absolute", left:0, right:0, bottom:-22, fontSize:10, fontFamily:"var(--font-body)", color:"var(--royale-green)", fontStyle:"italic", fontWeight:400, whiteSpace:"nowrap" }}>← Heelar Co-pilot · "expand?"</span></span>. It is not flat. It moves.</p>
    </div>

    <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", background:"#1a1710", color:"#fff", borderRadius:100, padding:"6px 8px", display:"flex", gap:2, alignItems:"center", boxShadow:"var(--shadow-float)", fontSize:12 }}>
      {["B","I","S","“","H1","H2","━","🔗","✦"].map((s,i) => (
        <span key={i} style={{ padding:"6px 10px", borderRadius:100, fontFamily: i<3?"serif":"inherit", fontWeight: i===0?700:i===1?400:500, fontStyle: i===1?"italic":"normal", textDecoration: i===2?"line-through":"none", cursor:"pointer", background: i===8?"var(--purple-900)":"transparent" }}>{s}</span>
      ))}
    </div>
  </Editor>
);

const B3 = () => (
  <Editor type="blog" step="Core details" active={2} saved="Saved 12s ago">
    <div className="wf-eyebrow">Step 3 · Cover & summary</div>
    <h1 className="wf-h1">Dress the <em>page</em>.</h1>
    <p className="wf-sub">Cover image, summary for previews, and tags.</p>
    <div className="wf-field"><label>Cover image</label>
      <div className="wf-hero-zone" style={{ background:"linear-gradient(135deg, var(--orange-500), var(--orange-200))" }}><div className="label">Drop a photo · or pick from this article's images</div></div></div>
    <div className="wf-field"><label>Summary <span style={{ color:"var(--fg-4)", fontWeight:400 }}>(for previews)</span></label>
      <textarea className="wf-textarea" rows={3} defaultValue={"Notes from a year of holding bowls — and what I'd tell anyone arriving at the bench for the first time."} />
      <div className="hint">✨ AI-suggested from first paragraph</div></div>
    <div className="wf-field"><label>Tags</label>
      <div className="wf-taglist">
        <span className="wf-tagchip">Sound healing <span className="x">×</span></span>
        <span className="wf-tagchip">Notes <span className="x">×</span></span>
        <span className="wf-tagchip">First year <span className="x">×</span></span>
      </div></div>
    <div className="wf-field"><label>Series</label><select className="wf-select"><option>Notes from the bench</option><option>+ New series</option></select></div>
    <StepFooter />
  </Editor>
);

const B4 = () => (
  <Editor type="blog" step="Pricing & access" active={3} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 4 · Who can read</div>
    <h1 className="wf-h1">Who can <em>read</em> this?</h1>
    <p className="wf-sub">Articles can be open, members-only, or paywalled after a preview.</p>
    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
      <div className="wf-radio-card active"><div className="ring" /><div><h5>Free · public</h5><p>Anyone with the link can read. Best for reach.</p></div></div>
      <div className="wf-radio-card"><div className="ring" /><div><h5>Free preview, paywall after</h5><p>First 300 words public, rest behind purchase</p></div></div>
      <div className="wf-radio-card"><div className="ring" /><div><h5>Heelar+ members only</h5><p>Subscriber-only · you're paid per read</p></div></div>
      <div className="wf-radio-card"><div className="ring" /><div><h5>My circle / course members only</h5><p>Linked to a specific offering</p></div></div>
    </div>
    <div className="wf-sec-h"><h3>SEO & sharing</h3></div>
    <div className="wf-field"><label>URL slug</label>
      <input className="wf-input" defaultValue="/notes/stillness-is-not-the-absence-of-sound" style={{ fontFamily:"var(--font-system)", fontSize:12 }} /></div>
    <div className="wf-field"><label>Social card preview</label>
      <div style={{ display:"flex", gap:12, padding:12, border:"1px solid var(--sand-200)", borderRadius:12, background:"#fff" }}>
        <div style={{ width:120, height:80, borderRadius:8, background:"linear-gradient(135deg, var(--orange-500), var(--orange-200))", flexShrink:0 }} />
        <div style={{ fontSize:12 }}>
          <div style={{ fontSize:10, color:"var(--fg-4)", textTransform:"uppercase", letterSpacing:"0.06em" }}>heelar.app</div>
          <strong style={{ display:"block", margin:"3px 0", color:"var(--fg-1)" }}>Stillness is not the absence of sound</strong>
          <span style={{ color:"var(--fg-4)" }}>Notes from a year of holding bowls — and what I'd tell anyone arriving at the bench for the first time.</span>
        </div>
      </div></div>
    <StepFooter />
  </Editor>
);

const B5 = () => (
  <Editor type="blog" step="Review & publish" active={4} saved="Saved 2m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 5 · Send it out</div>
    <h1 className="wf-h1">Push it <em>live</em>?</h1>
    <div className="wf-checklist">
      {[["Title & subtitle","Set",true],["Cover image","Uploaded · 1600×900",true],["Body","1,142 words · 6 min read",true],["Tags","3 tags · series assigned",true],["Visibility","Free · public",true],["URL","/notes/stillness-is-not-…",true],["Newsletter","Will send to 642 subscribers",true]].map(([k,v]) => (
        <div key={k} className="item"><span className="check">✓</span><strong style={{ flex:1, fontWeight:500 }}>{k}</strong><span style={{ color:"var(--fg-4)", fontSize:12 }}>{v}</span></div>
      ))}
    </div>
    <div className="wf-publish-hero" style={{ marginTop:28, background: "var(--orange-500)" }}>
      <h2>Publish & <em>send</em>?</h2>
      <p>This goes live and sends to your 642 newsletter subscribers.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Schedule for Sun morning</button>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Publish without email</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color:"var(--orange-500)", border:"none", fontWeight:600 }}>Publish + send ↗</button>
      </div>
    </div>
  </Editor>
);

window.MediaScreens = { VA1, VA2, VA3, VA4, VA5, VA6 };
window.BlogScreens = { B1, B2, B3, B4, B5 };
