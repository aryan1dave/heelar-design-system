/* global React, HeelarCreator */
const { Editor, TYPE_META } = HeelarCreator;

// ════════════════════════════════════════════════════════════════
// SHARED CHROME — drafts, AI assist, preview overlay, autosave conflict
// ════════════════════════════════════════════════════════════════

// 1. Drafts drawer — what you see when you click "Drafts" in the topbar
const DraftsDrawer = () => (
  <div className="wf">
    <div className="wf-accentbar shared" />
    <div className="wf-top">
      <button className="wf-back">←</button>
      <div className="wf-crumb"><span>Studio</span><span>/</span><strong>Drafts</strong></div>
      <span className="wf-flex" />
      <span className="wf-savestate"><span className="dot" />4 in progress</span>
      <button className="wf-btn primary">+ New offering</button>
    </div>
    <div style={{ flex:1, padding:"32px 48px", overflowY:"auto", background:"var(--sand-100)" }}>
      <div style={{ maxWidth:760, margin:"0 auto" }}>
        <div className="wf-eyebrow">Pick up where you left off</div>
        <h1 className="wf-h1" style={{ fontSize:24 }}>Your <em>drafts</em></h1>

        <div className="wf-draftslist" style={{ width:"100%", marginTop:20 }}>
          <div className="wf-draftslist-head">
            <span>Last edited</span>
            <span style={{ display:"flex", gap:12 }}><span style={{ cursor:"pointer", color:"var(--fg-3)" }}>Type ▾</span><span style={{ cursor:"pointer", color:"var(--fg-3)" }}>Sort ▾</span></span>
          </div>
          {[
            { c:"course", n:"Inner Child Course",          when:"2 minutes ago", p:"6 modules · pricing not set", pct:75 },
            { c:"session",n:"Sound healing — Reset & rest", when:"Yesterday",   p:"Logistics in progress",        pct:60 },
            { c:"workshop",n:"Singing-bowl gathering — Spring equinox", when:"3 days ago", p:"Tickets drafted",  pct:80 },
            { c:"blog",   n:"Notes on coherence",           when:"Last week",   p:"~430 words · cover missing",   pct:30 },
          ].map(d => (
            <div key={d.n} className="wf-draft-item" style={{ alignItems:"center", padding:"14px" }}>
              <span className={`dot ${d.c}`} />
              <div style={{ flex:1 }}>
                <div className="name" style={{ fontSize:13, marginBottom:2 }}>{d.n}</div>
                <div style={{ fontSize:11, color:"var(--fg-4)" }}>{d.p}</div>
              </div>
              <div style={{ width:80, height:4, borderRadius:2, background:"var(--sand-200)", overflow:"hidden", marginRight:14 }}>
                <div style={{ width:`${d.pct}%`, height:"100%", background:TYPE_META[d.c].color }} />
              </div>
              <span className="when" style={{ width:80 }}>{d.when}</span>
              <button className="wf-btn sm" style={{ marginLeft:12 }}>Resume →</button>
            </div>
          ))}
        </div>

        <div className="wf-eyebrow" style={{ marginTop:32 }}>Recently published</div>
        <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span className="dot session" style={{ width:8, height:8, borderRadius:4, background:"var(--royale-green)" }} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:500, color:"var(--fg-1)" }}>Morning practice — 12 min audio</div>
            <div style={{ fontSize:11, color:"var(--fg-4)" }}>Published Mar 8 · 84 plays</div>
          </div>
          <button className="wf-btn sm">View</button>
          <button className="wf-btn sm">Duplicate</button>
        </div>
      </div>
    </div>
  </div>
);

// 2. Autosave + conflict handling micro-state, shown as an in-context flag
const AutosaveStates = () => (
  <div className="wf" style={{ background: "var(--sand-100)" }}>
    <div className="wf-accentbar shared" />
    <div className="wf-top">
      <button className="wf-back">←</button>
      <div className="wf-crumb"><span>Studio</span><span>/</span><strong>States · Autosave</strong></div>
      <span className="wf-flex" />
    </div>
    <div style={{ flex:1, padding:"32px 48px", overflowY:"auto" }}>
      <div style={{ maxWidth:640, margin:"0 auto" }}>
        <div className="wf-eyebrow">Autosave — micro-states</div>
        <h1 className="wf-h1" style={{ fontSize:22 }}>Quiet by default. <em>Loud</em> when needed.</h1>
        <p className="wf-sub">Five states the savestate indicator cycles through. Annotated for handoff.</p>

        {[
          { dot:"var(--accent-green)", t:"Saved 12s ago", n:"Default — quiet, gray text. Confirms work is held without demanding attention." },
          { dot:"var(--royale-green)", t:"Saving…",       n:"Active write in flight. Gentle pulse on the dot. Lasts 200-600ms.", pulse:true },
          { dot:"var(--orange-600)",   t:"Offline · changes held locally", n:"Network failed. We keep typing in localStorage and replay on reconnect." },
          { dot:"var(--orange-500)",   t:"Older version on this device — restore?", n:"User opened on a 2nd device after editing here. Single-button restore." },
          { dot:"var(--purple-900)",   t:"Last saved by you · 4 days ago", n:"Returning to a stale draft. Confirms time gap clearly." },
        ].map((s,i) => (
          <div key={i} className="wf-card" style={{ display:"flex", alignItems:"center", gap:14 }}>
            <span style={{ width:10, height:10, borderRadius:5, background:s.dot, boxShadow: s.pulse?`0 0 0 4px ${s.dot}33`:"none", flexShrink:0 }} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:500, color:"var(--fg-1)" }}>{s.t}</div>
              <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>{s.n}</div>
            </div>
          </div>
        ))}

        <div className="wf-sec-h" style={{ marginTop:28 }}><h3>Conflict resolution modal</h3></div>
        <div className="wf-card" style={{ background:"#fff", padding:24 }}>
          <div style={{ display:"flex", alignItems:"start", gap:14 }}>
            <span style={{ width:36, height:36, borderRadius:18, background:"var(--orange-100)", color:"var(--orange-600)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>↻</span>
            <div style={{ flex:1 }}>
              <h4 style={{ margin:"0 0 6px", fontSize:15, fontWeight:600, color:"var(--fg-1)" }}>You edited this on another device.</h4>
              <p style={{ margin:0, fontSize:12, color:"var(--fg-4)", lineHeight:1.6 }}>Your laptop saved 4 days ago · your phone saved 23 minutes ago. Pick which to keep working from. We'll archive the other so nothing is lost.</p>
              <div className="wf-2col" style={{ marginTop:14, gap:10 }}>
                <div style={{ padding:14, border:"1px solid var(--sand-200)", borderRadius:10 }}>
                  <div style={{ fontSize:11, color:"var(--fg-4)", marginBottom:4 }}>Laptop · Mar 8</div>
                  <div style={{ fontSize:13, fontWeight:500 }}>"Inner Child Course"</div>
                  <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:4 }}>6 modules · pricing set</div>
                </div>
                <div style={{ padding:14, border:"2px solid var(--royale-green)", borderRadius:10, background:"var(--green-50)" }}>
                  <div style={{ fontSize:11, color:"var(--royale-green)", marginBottom:4, fontWeight:500 }}>Phone · 23m ago · newer</div>
                  <div style={{ fontSize:13, fontWeight:500 }}>"Inner Child — A 6-week journey home"</div>
                  <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:4 }}>renamed · added Module 7</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8, marginTop:14, justifyContent:"end" }}>
                <button className="wf-btn">Keep laptop version</button>
                <button className="wf-btn primary">Keep phone version</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// 3. AI assist inline panel — Heelar Co-pilot
const AIAssist = () => (
  <Editor type="course" step="Core details" active={1} saved="Saving…">
    <div className="wf-eyebrow">Step 2 · The pitch</div>
    <h1 className="wf-h1">Why this <em>course</em>?</h1>
    <p className="wf-sub">A clear promise reads better than a clever one.</p>
    <div className="wf-field"><label>Headline</label><input className="wf-input lg" defaultValue="Re-parent the part of you that never grew up" /></div>
    <div className="wf-field" style={{ position:"relative" }}>
      <label style={{ display:"flex", alignItems:"center", gap:8 }}>
        Description
        <span className="wf-ai" style={{ background:"var(--purple-900)", color:"#fff" }}>✦ Co-pilot · open</span>
      </label>
      <textarea className="wf-textarea" rows={5} defaultValue={"Six weeks of guided practice — short videos, daily journal prompts, two live group calls — designed to soften the edges around your earliest wounds."} />

      {/* Inline co-pilot panel — anchored under the textarea */}
      <div style={{ marginTop:12, background:"var(--purple-50)", border:"1px solid var(--purple-300)", borderRadius:14, overflow:"hidden" }}>
        <div style={{ padding:"10px 14px", borderBottom:"1px solid var(--purple-300)", display:"flex", alignItems:"center", gap:8, fontSize:12, background:"#fff" }}>
          <span style={{ width:22, height:22, borderRadius:11, background:"var(--purple-900)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11 }}>✦</span>
          <strong style={{ fontWeight:500, color:"var(--purple-900)" }}>Heelar Co-pilot</strong>
          <span style={{ color:"var(--fg-4)", fontSize:11 }}>· tuned to your voice from past offerings</span>
          <span className="wf-flex" />
          <span style={{ color:"var(--fg-4)", cursor:"pointer", fontSize:14 }}>×</span>
        </div>
        <div style={{ padding:14, display:"flex", flexDirection:"column", gap:10 }}>
          <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"var(--purple-900)" }}>Three rewrites in your voice</div>
          {[
            { t:"Warmer", b:"There's a younger version of you still doing the heavy lifting. This is six weeks of slowing down enough to meet her — to listen, and to relieve her." },
            { t:"More concrete", b:"6 modules. 18 short videos. Daily prompts. Two live calls. By week 6, you'll have built three reliable practices for re-parenting yourself." },
            { t:"More poetic", b:"We move toward the part of you that never quite grew up. Not to fix her. To finally hear what she's been trying to say." },
          ].map((o,i) => (
            <div key={i} style={{ background:"#fff", border:"1px solid var(--sand-200)", borderRadius:10, padding:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                <span style={{ fontSize:10, fontWeight:600, letterSpacing:"0.06em", textTransform:"uppercase", color:"var(--purple-900)" }}>{o.t}</span>
                <span className="wf-flex" />
                <button className="wf-btn sm" style={{ padding:"3px 8px", fontSize:10 }}>Use</button>
                <button className="wf-btn sm" style={{ padding:"3px 8px", fontSize:10 }}>↻</button>
              </div>
              <p style={{ margin:0, fontSize:12, color:"var(--fg-2)", lineHeight:1.55 }}>{o.b}</p>
            </div>
          ))}
          <div style={{ display:"flex", gap:6, paddingTop:8, borderTop:"1px solid var(--purple-300)", marginTop:4 }}>
            <button className="wf-btn sm">Make warmer</button>
            <button className="wf-btn sm">Shorter</button>
            <button className="wf-btn sm">More specific</button>
            <button className="wf-btn sm">Cut clichés</button>
            <span className="wf-flex" />
            <span style={{ fontSize:10, color:"var(--fg-4)", alignSelf:"center" }}>Always your draft · never auto-applied</span>
          </div>
        </div>
      </div>
    </div>
    <div className="wf-tip" style={{ marginTop:16 }}><span className="icn">✦</span><div><strong>Privacy:</strong> Co-pilot reads only what you've explicitly shared with it. It learns your voice from offerings you've published — never from drafts.</div></div>
  </Editor>
);

// 4. Live preview overlay — full-page modal of your offering on phone + web
const LivePreview = () => (
  <div className="wf" style={{ background:"#1a1710" }}>
    <div className="wf-top" style={{ background:"#241f17", borderBottom:"1px solid #3a3328", color:"#fff" }}>
      <button className="wf-back" style={{ background:"#1a1710", border:"1px solid #3a3328", color:"rgba(255,255,255,0.7)" }}>←</button>
      <div className="wf-crumb" style={{ color:"rgba(255,255,255,0.6)" }}>
        <span>Preview</span><span>/</span><strong style={{ color:"#fff" }}>Sound healing — Reset & rest</strong>
      </div>
      <div className="wf-seg" style={{ background:"#3a3328", marginLeft:8 }}>
        <button className="active" style={{ background:"#fff", color:"#1a1710" }}>Phone</button>
        <button style={{ color:"rgba(255,255,255,0.7)" }}>Web</button>
        <button style={{ color:"rgba(255,255,255,0.7)" }}>As shared link</button>
      </div>
      <span className="wf-flex" />
      <span style={{ fontSize:11, color:"rgba(255,255,255,0.5)" }}>This is exactly how clients will see it</span>
      <button className="wf-btn" style={{ background:"transparent", color:"#fff", border:"1px solid rgba(255,255,255,0.2)" }}>Continue editing</button>
      <button className="wf-btn primary">Publish ↗</button>
    </div>

    <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:32, padding:"24px 48px", overflow:"hidden" }}>
      {/* Phone */}
      <div style={{ width:280, height:580, background:"#fff", borderRadius:32, border:"10px solid #1a1710", boxShadow:"0 20px 60px rgba(0,0,0,0.5)", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
        <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:80, height:18, background:"#1a1710", borderRadius:"0 0 12px 12px", zIndex:2 }} />
        <div style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
          <div style={{ height:200, background:"linear-gradient(135deg, var(--royale-green), var(--green-500))", position:"relative", flexShrink:0 }}>
            <div style={{ position:"absolute", top:32, left:16, right:16, color:"#fff", fontSize:10, opacity:0.85 }}>← Back</div>
            <div style={{ position:"absolute", bottom:14, left:16, color:"#fff" }}>
              <div style={{ fontSize:9, fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", opacity:0.85 }}>Healing Session · 60 min</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:18, fontWeight:300, lineHeight:1.2, marginTop:4, paddingRight:24 }}>Sound healing — <em style={{ fontFamily:"var(--font-heart)", fontStyle:"italic" }}>Reset & rest</em></div>
            </div>
          </div>
          <div style={{ padding:"14px 16px", flex:1, overflow:"hidden", display:"flex", flexDirection:"column", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:24, height:24, borderRadius:12, background:"linear-gradient(135deg, var(--royale-green), var(--purple-900))" }} />
              <span style={{ fontSize:11, color:"var(--fg-2)", fontWeight:500 }}>Gaurav Harchwani</span>
              <span style={{ marginLeft:"auto", fontSize:10, color:"#F9A333" }}>★ 4.9</span>
            </div>
            <p style={{ fontSize:10.5, color:"var(--fg-3)", lineHeight:1.55, margin:0 }}>A 60-minute sound bath for nervous-system release. You'll lie down, fully clothed, on a mat or your own bed…</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:4 }}>
              {["Sound healing","Beginner","Online"].map(t => <span key={t} style={{ fontSize:9, padding:"2px 7px", borderRadius:8, background:"var(--sand-100)" }}>{t}</span>)}
            </div>
            <div style={{ marginTop:"auto", paddingTop:10, borderTop:"1px solid var(--sand-200)", display:"flex", alignItems:"center", gap:8 }}>
              <strong style={{ fontFamily:"var(--font-system)", fontSize:14, color:"var(--fg-1)" }}>$85</strong>
              <span style={{ fontSize:10, color:"var(--fg-4)" }}>· 60 min</span>
              <button style={{ marginLeft:"auto", background:"var(--royale-green)", color:"#fff", border:"none", padding:"7px 14px", borderRadius:8, fontSize:11, fontWeight:600 }}>Book →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Annotations / inspector */}
      <div style={{ width:300, color:"#fff" }}>
        <div style={{ fontSize:11, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.5)", marginBottom:14 }}>Live preview · phone</div>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:300, lineHeight:1.3, margin:0, color:"#fff", letterSpacing:"-0.01em" }}>This is exactly what people will see — pulled from your draft, live.</h2>
        <p style={{ fontSize:13, color:"rgba(255,255,255,0.7)", lineHeight:1.6, marginTop:12 }}>Tap anywhere to interact. Booking flow is fully wired against your test mode — try it.</p>
        <div style={{ marginTop:24, padding:14, background:"rgba(255,255,255,0.05)", borderRadius:12, border:"1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:8 }}>Auto-checks</div>
          {[["Image meets minimum size","var(--accent-green)","✓"],["Description ≥ 200 chars","var(--accent-green)","✓"],["Pre-booking questions added","var(--orange-500)","!"],["Cancellation policy set","var(--accent-green)","✓"]].map(([t,c,g]) => (
            <div key={t} style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 0", fontSize:12, color:"#fff" }}>
              <span style={{ width:14, height:14, borderRadius:7, background:c, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:9 }}>{g}</span>
              <span style={{ flex:1, opacity: 0.85 }}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop:14, padding:14, background:"rgba(255,255,255,0.05)", borderRadius:12, border:"1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", marginBottom:8 }}>Share this preview</div>
          <div style={{ fontFamily:"var(--font-system)", fontSize:11, color:"rgba(255,255,255,0.85)", padding:"6px 8px", background:"rgba(255,255,255,0.05)", borderRadius:6 }}>heelar.app/preview/sn-rr-2k4f</div>
          <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:6 }}>Anyone with the link can preview · expires in 7 days</div>
        </div>
      </div>
    </div>
  </div>
);

window.SharedScreens = { DraftsDrawer, AutosaveStates, AIAssist, LivePreview };
