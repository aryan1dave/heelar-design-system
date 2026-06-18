/* global React, HeelarCreator */
const { Editor, StepFooter } = HeelarCreator;

// WORKSHOP — 8 screens
const W1 = () => (
  <Editor type="workshop" step="Type & intent" active={0} saved="Just now">
    <div className="wf-eyebrow">Step 1 · The gathering</div>
    <h1 className="wf-h1">A <em>workshop</em> is a one-time gathering.</h1>
    <p className="wf-sub">A peak experience — usually 1 day to 1 weekend. People show up, do the work together, leave changed.</p>
    <div className="wf-field"><label>Working title</label><input className="wf-input lg" defaultValue="Singing-bowl gathering — Spring equinox" /></div>
    <div className="wf-field"><label>Format</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Single session</h5><p>One date, one block of time</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Multi-day</h5><p>A weekend or week-long immersion</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Recurring</h5><p>Same workshop, multiple dates</p></div></div>
      </div></div>
    <div className="wf-field"><label>Why now? <span style={{ color:"var(--fg-4)", fontWeight:400 }}>(seasonal, occasion)</span></label>
      <textarea className="wf-textarea" rows={2} defaultValue="To mark the equinox — a threshold worth holding together." /></div>
    <StepFooter />
  </Editor>
);

const W2 = () => (
  <Editor type="workshop" step="Core details" active={1} saved="Saved 6s ago">
    <div className="wf-eyebrow">Step 2 · The invitation</div>
    <h1 className="wf-h1">Make the <em>invitation</em>.</h1>
    <p className="wf-sub">Workshops sell on feeling. Be specific about who and what.</p>
    <div className="wf-field"><label>Headline</label><input className="wf-input lg" defaultValue="A 3-hour sound bath to mark the turning of the season" /></div>
    <div className="wf-field"><label>Description</label>
      <textarea className="wf-textarea" rows={5} defaultValue={"We'll gather at sunset for tea, settle the body with breath, and move into a long sound bath with bowls, gongs and shruti. We close with a quiet shared meal."} /></div>
    <div className="wf-field"><label>Hero image</label>
      <div className="wf-hero-zone" style={{ background:"linear-gradient(135deg, var(--orange-600), var(--orange-300))" }}><div className="label">Photo of past gathering or the space</div></div></div>
    <div className="wf-field"><label>Capacity</label>
      <div className="wf-2col">
        <div><input className="wf-input" defaultValue="12" style={{ fontFamily:"var(--font-system)" }} /><div className="hint">Max attendees</div></div>
        <div><input className="wf-input" defaultValue="6" style={{ fontFamily:"var(--font-system)" }} /><div className="hint">Min to run</div></div>
      </div></div>
    <StepFooter />
  </Editor>
);

const W3 = () => (
  <Editor type="workshop" step="Structure" active={2} saved="Saved 12s ago">
    <div className="wf-eyebrow">Step 3 · Run-of-show</div>
    <h1 className="wf-h1">Walk people <em>through</em> the day.</h1>
    <p className="wf-sub">Optional. Visible to attendees as a "what to expect" timeline.</p>
    {[
      { t:"17:00", n:"Arrival & tea", m:"Settle, no rush" },
      { t:"17:30", n:"Welcome circle & breath", m:"15 min" },
      { t:"17:45", n:"Sound bath I — Bowls", m:"45 min · supine" },
      { t:"18:30", n:"Pause & tea", m:"15 min" },
      { t:"18:45", n:"Sound bath II — Gongs", m:"45 min" },
      { t:"19:30", n:"Closing & shared meal", m:"60 min" },
    ].map((p,i) => (
      <div key={i} className="wf-time" style={{ marginBottom:8 }}>
        <span className="when" style={{ background:"var(--orange-100)", color:"var(--orange-600)" }}>{p.t}</span>
        <div className="what"><strong style={{ fontWeight:500 }}>{p.n}</strong><em>{p.m}</em></div>
        <span style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span>
      </div>
    ))}
    <button className="wf-add">+ Add a moment</button>
    <StepFooter />
  </Editor>
);

const W4 = () => (
  <Editor type="workshop" step="Schedule" active={3} saved="Saved 22s ago">
    <div className="wf-eyebrow">Step 4 · The date</div>
    <h1 className="wf-h1">When does this <em>happen</em>?</h1>
    <p className="wf-sub">Pick a date and time. We'll handle timezone display per attendee.</p>
    <div className="wf-2col" style={{ alignItems:"start" }}>
      <div className="wf-card">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, fontSize:13 }}><strong style={{ fontWeight:500 }}>March 2025</strong><span style={{ color:"var(--fg-4)" }}>← →</span></div>
        <div className="wf-cal">{["S","M","T","W","T","F","S"].map(d => <div key={d} className="h">{d}</div>)}
          {Array.from({length:35}).map((_,i) => {
            const d = i - 5;
            const sel = d === 20;
            return <div key={i} className={`d ${d<1||d>31?"muted":""} ${sel?"sel":""}`} style={{ position:"relative" }}>{d>0&&d<32?d:""}{d===15&&<span style={{ position:"absolute", bottom:4, width:4, height:4, borderRadius:2, background:"var(--orange-500)" }} />}</div>;
          })}
        </div>
      </div>
      <div>
        <div className="wf-field"><label>Start</label><input className="wf-input" defaultValue="Thu Mar 20 · 17:00" /></div>
        <div className="wf-field"><label>End</label><input className="wf-input" defaultValue="Thu Mar 20 · 20:30" /></div>
        <div className="wf-field"><label>Timezone</label><select className="wf-select" defaultValue="IST"><option>Asia/Kolkata (IST)</option><option>UTC</option></select></div>
        <div className="wf-field"><label>Sales close</label><select className="wf-select" defaultValue="2h"><option>1 hour before</option><option>2 hours before</option><option>24 hours before</option></select></div>
      </div>
    </div>
    <StepFooter />
  </Editor>
);

const W5 = () => (
  <Editor type="workshop" step="Logistics" active={4} saved="Saved 40s ago">
    <div className="wf-eyebrow">Step 5 · The space</div>
    <h1 className="wf-h1">Where will you <em>gather</em>?</h1>
    <div className="wf-field"><label>Format</label>
      <div className="wf-3col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>In person</h5><p>A physical address</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Online</h5><p>Heelar Meet / Zoom</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Hybrid</h5><p>Both, simulcast</p></div></div>
      </div></div>
    <div className="wf-field"><label>Venue</label><input className="wf-input" defaultValue="The Yoga Barn · Ubud, Bali" /></div>
    <div className="wf-field"><label>Address visibility</label>
      <div className="wf-2col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>After purchase only</h5><p>Send 24h before</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Public</h5><p>Listed on the page</p></div></div>
      </div></div>
    <div className="wf-field"><label>What to bring</label>
      <textarea className="wf-textarea" rows={3} defaultValue={"• A blanket and pillow\n• A water bottle\n• An open evening — don't rush off"} /></div>
    <div className="wf-field"><label>Parking / access notes</label>
      <textarea className="wf-textarea" rows={2} defaultValue="Step-free access from the back entrance. Closest parking is 2 min walk." /></div>
    <StepFooter />
  </Editor>
);

const W6 = () => (
  <Editor type="workshop" step="Pricing & access" active={5} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 6 · Tickets</div>
    <h1 className="wf-h1">Set up <em>tickets</em>.</h1>
    <div className="wf-card" style={{ padding:0, overflow:"hidden" }}>
      {[
        { n:"Early bird", p:"$45", l:"First 6 spots · until Mar 10", a:true },
        { n:"Standard",   p:"$60", l:"Until sales close", a:true },
        { n:"Pay-it-forward", p:"$90", l:"Funds 1 scholarship spot", a:true },
        { n:"Sliding scale", p:"$25 — $60", l:"You set what feels right", a:false },
      ].map((t,i,arr) => (
        <div key={t.n} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none" }}>
          <div className={`wf-toggle ${t.a?"on":""}`}><div className="dot" /></div>
          <div style={{ flex:1 }}>
            <strong style={{ fontWeight:500, fontSize:13 }}>{t.n}</strong>
            <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>{t.l}</div>
          </div>
          <strong style={{ fontFamily:"var(--font-system)", fontSize:14, color:"var(--fg-1)" }}>{t.p}</strong>
          <span style={{ color:"var(--fg-4)", fontSize:11 }}>···</span>
        </div>
      ))}
    </div>
    <button className="wf-add">+ Ticket type</button>
    <div className="wf-sec-h"><h3>Refund policy</h3></div>
    <select className="wf-select" defaultValue="7d"><option>Full refund up to 7 days before</option><option>50% up to 48h before</option><option>Non-refundable, transferable</option></select>
    <StepFooter />
  </Editor>
);

const W7 = () => (
  <Editor type="workshop" step="Polish" active={6} saved="Saved 2m ago">
    <div className="wf-eyebrow">Step 7 · Care touches</div>
    <h1 className="wf-h1">Hold them <em>before</em> & <em>after</em>.</h1>
    <div className="wf-tip"><span className="icn">✦</span><div><strong>Heelar Co-pilot:</strong> a "what to expect" email 48h out reduces no-shows by ~30%.</div></div>
    <div className="wf-sec-h"><h3>Communications</h3></div>
    <div className="wf-card" style={{ padding:0 }}>
      {[["On purchase","Confirmation + venue note",true],["7 days before","\"You're coming\" reminder",true],["48 hours before","What to expect + parking",true],["Day of","Quick \"can't wait\"",false],["Day after","Reflection prompt + audio",true]].map(([w,t,a],i,arr) => (
        <div key={w} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none", fontSize:13 }}>
          <div className={`wf-toggle ${a?"on":""}`}><div className="dot" /></div>
          <strong style={{ width:130, fontWeight:500, fontSize:12 }}>{w}</strong>
          <span style={{ flex:1, color:"var(--fg-3)" }}>{t}</span>
          <span style={{ color:"var(--fg-4)", fontSize:11 }}>edit</span>
        </div>
      ))}
    </div>
    <div className="wf-sec-h"><h3>Recording</h3></div>
    <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div className="wf-toggle on"><div className="dot" /></div>
      <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Send recording to attendees afterward</strong>
        <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Available for 30 days · attendees only</div>
      </div>
    </div>
    <StepFooter />
  </Editor>
);

const W8 = () => (
  <Editor type="workshop" step="Review & publish" active={7} saved="Saved 3m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 8 · Going live</div>
    <h1 className="wf-h1">Open <em>doors</em>?</h1>
    <div className="wf-checklist">
      {[["Date","Thu Mar 20 · 17:00 IST",true],["Venue","The Yoga Barn · address hidden",true],["Capacity","12 max · 6 min to run",true],["Tickets","3 active · early bird, standard, PIF",true],["Comms","4 emails scheduled",true],["Hero image","Uploaded",true],["Refund policy","Full refund up to 7 days",true]].map(([k,v]) => (
        <div key={k} className="item"><span className="check">✓</span><strong style={{ flex:1, fontWeight:500, color:"var(--fg-1)" }}>{k}</strong><span style={{ color:"var(--fg-4)", fontSize:12 }}>{v}</span></div>
      ))}
    </div>
    <div className="wf-publish-hero" style={{ marginTop:28, background:"var(--orange-600)" }}>
      <h2>Open <em>tickets</em>?</h2>
      <p>People will be able to buy in within minutes.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Pre-sale (waitlist only)</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color:"var(--orange-600)", border:"none", fontWeight:600 }}>Open ticket sales ↗</button>
      </div>
    </div>
  </Editor>
);

// CIRCLE — 7 screens
const C1 = () => (
  <Editor type="circle" step="Type & intent" active={0} saved="Just now">
    <div className="wf-eyebrow">Step 1 · The container</div>
    <h1 className="wf-h1">A <em>circle</em> is a recurring container.</h1>
    <p className="wf-sub">Members pay a subscription to gather with you and each other on a rhythm.</p>
    <div className="wf-field"><label>Circle name</label><input className="wf-input lg" defaultValue="The Stillness Circle" /></div>
    <div className="wf-field"><label>What is this circle for?</label>
      <textarea className="wf-textarea" rows={3} defaultValue="A monthly online gathering for people committed to slowness — reading, reflecting, and meeting our edges in good company." /></div>
    <div className="wf-field"><label>Cadence</label>
      <div className="wf-3col">
        <div className="wf-radio-card"><div className="ring" /><div><h5>Weekly</h5></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Bi-weekly</h5></div></div>
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Monthly</h5></div></div>
      </div></div>
    <StepFooter />
  </Editor>
);

const C2 = () => (
  <Editor type="circle" step="Core details" active={1} saved="Saved 6s ago">
    <div className="wf-eyebrow">Step 2 · The invitation</div>
    <h1 className="wf-h1">Who will <em>arrive</em>?</h1>
    <div className="wf-field"><label>Headline</label><input className="wf-input lg" defaultValue="A monthly home for slow practice" /></div>
    <div className="wf-field"><label>Description</label><textarea className="wf-textarea" rows={4} defaultValue={"Each month we read a short text together, sit for 30 minutes, and talk for an hour. No homework. No catching up. Show up however you arrive."} /></div>
    <div className="wf-field"><label>Cover</label>
      <div className="wf-hero-zone" style={{ background:"linear-gradient(135deg, var(--teal-600), var(--teal-300))" }}><div className="label">Calm cover image</div></div></div>
    <div className="wf-field"><label>Membership cap</label>
      <div className="wf-2col">
        <div><input className="wf-input" defaultValue="40" style={{ fontFamily:"var(--font-system)" }} /><div className="hint">Max members</div></div>
        <div><input className="wf-input" defaultValue="14" style={{ fontFamily:"var(--font-system)" }} /><div className="hint">Currently joined</div></div>
      </div></div>
    <StepFooter />
  </Editor>
);

const C3 = () => (
  <Editor type="circle" step="Structure" active={2} saved="Saved 14s ago">
    <div className="wf-eyebrow">Step 3 · Rituals</div>
    <h1 className="wf-h1">What's the <em>rhythm</em>?</h1>
    <p className="wf-sub">A circle lives on its rituals. Define what members can rely on.</p>
    <div className="wf-card" style={{ padding:0 }}>
      {[
        { i:"live", w:"Every 1st Sunday", n:"Group sit + reading", m:"90 min · live" },
        { i:"text", w:"Each week",         n:"Reflection prompt",   m:"In community feed" },
        { i:"audio",w:"Mid-month",         n:"Audio note from me",  m:"~10 min" },
        { i:"live", w:"Every 3rd Sunday",  n:"Open office hour",   m:"60 min · drop-in" },
      ].map((r,i,arr) => (
        <div key={i} className="wf-lesson" style={{ borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none" }}>
          <span className={`icon ${r.i}`}>{r.i==="live"?"●":r.i==="audio"?"♪":"✎"}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:500, color:"var(--fg-1)" }}>{r.n}</div>
            <div style={{ fontSize:11, color:"var(--fg-4)" }}>{r.w}</div>
          </div>
          <span className="meta">{r.m}</span>
          <span style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span>
        </div>
      ))}
    </div>
    <button className="wf-add">+ Add a ritual</button>
    <div className="wf-sec-h"><h3>Community space</h3></div>
    <div className="wf-2col">
      <div className="wf-radio-card active"><div className="ring" /><div><h5>Threaded feed</h5><p>Slow, considered conversation</p></div></div>
      <div className="wf-radio-card"><div className="ring" /><div><h5>Direct messages only</h5><p>Closer to a guide-led group</p></div></div>
    </div>
    <StepFooter />
  </Editor>
);

const C4 = () => (
  <Editor type="circle" step="Logistics" active={3} saved="Saved 30s ago">
    <div className="wf-eyebrow">Step 4 · Joining the circle</div>
    <h1 className="wf-h1">How do <em>new members</em> arrive?</h1>
    <div className="wf-field"><label>Joining gate</label>
      <div className="wf-3col">
        <div className="wf-radio-card"><div className="ring" /><div><h5>Open</h5><p>Anyone can subscribe</p></div></div>
        <div className="wf-radio-card active"><div className="ring" /><div><h5>Application</h5><p>Short form before joining</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>Invite-only</h5><p>You send links</p></div></div>
      </div></div>
    <div className="wf-sec-h"><h3>Application questions</h3></div>
    <div className="wf-card" style={{ padding:0 }}>
      {["What draws you to a circle right now?","What kind of community have you found nourishing before?","Anything else I should know?"].map((q,i) => (
        <div key={q} className="wf-lesson"><span className="grip" style={{ color:"var(--fg-5)", cursor:"grab" }}>⋮⋮</span><span className="title">{q}</span><span className="meta">Required</span></div>
      ))}
    </div>
    <button className="wf-add">+ Question</button>
    <div className="wf-sec-h"><h3>Onboarding ritual</h3></div>
    <textarea className="wf-textarea" rows={3} defaultValue="When someone is welcomed in, I'll see a notification and can send a personal greeting. New members are invited to introduce themselves in a dedicated thread." />
    <StepFooter />
  </Editor>
);

const C5 = () => (
  <Editor type="circle" step="Pricing & access" active={4} saved="Saved 1m ago">
    <div className="wf-eyebrow">Step 5 · Subscription</div>
    <h1 className="wf-h1">Set the <em>monthly</em> exchange.</h1>
    <div className="wf-2col">
      <div className="wf-field"><label>Monthly</label><input className="wf-input lg" defaultValue="$22 / mo" style={{ fontFamily:"var(--font-system)" }} /></div>
      <div className="wf-field"><label>Annual <span style={{ color:"var(--fg-4)", fontWeight:400 }}>(15% off)</span></label><input className="wf-input lg" defaultValue="$224 / yr" style={{ fontFamily:"var(--font-system)" }} /></div>
    </div>
    <div className="wf-field"><label>Free trial</label>
      <div className="wf-2col">
        <div className="wf-radio-card active"><div className="ring" /><div><h5>14-day trial</h5><p>Full access, cancel anytime</p></div></div>
        <div className="wf-radio-card"><div className="ring" /><div><h5>No trial</h5><p>Pay to join</p></div></div>
      </div></div>
    <div className="wf-field"><label>Pause / pause-as-you-like</label>
      <div className="wf-card" style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div className="wf-toggle on"><div className="dot" /></div>
        <div style={{ flex:1, fontSize:13 }}><strong style={{ fontWeight:500 }}>Members can pause for up to 2 months</strong>
          <div style={{ fontSize:11, color:"var(--fg-4)", marginTop:2 }}>Reduces churn — recommended for circles</div>
        </div>
      </div></div>
    <StepFooter />
  </Editor>
);

const C6 = () => (
  <Editor type="circle" step="Polish" active={5} saved="Saved 2m ago">
    <div className="wf-eyebrow">Step 6 · Atmosphere</div>
    <h1 className="wf-h1">The <em>feel</em> of the room.</h1>
    <div className="wf-tip"><span className="icn">✦</span><div><strong>Heelar Co-pilot:</strong> circles with a written "agreements" page have 40% higher year-1 retention.</div></div>
    <div className="wf-sec-h"><h3>Agreements</h3></div>
    <textarea className="wf-textarea" rows={5} defaultValue={"• What is shared in the circle stays in the circle.\n• We speak from our own experience.\n• We give each other generous silence.\n• We pause more than we explain."} />
    <div className="wf-sec-h"><h3>Welcome flow</h3></div>
    <div className="wf-card" style={{ padding:0 }}>
      {[["On approval","Welcome email + agreements",true],["Day 1","\"Introduce yourself\" thread invite",true],["Day 7","Personal check-in from me",true],["Month 3","Anniversary note + audio",true]].map(([w,t,a],i,arr) => (
        <div key={w} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderBottom: i<arr.length-1?"1px solid var(--sand-100)":"none", fontSize:13 }}>
          <div className={`wf-toggle ${a?"on":""}`}><div className="dot" /></div>
          <strong style={{ width:120, fontWeight:500, fontSize:12 }}>{w}</strong>
          <span style={{ flex:1, color:"var(--fg-3)" }}>{t}</span>
        </div>
      ))}
    </div>
    <StepFooter />
  </Editor>
);

const C7 = () => (
  <Editor type="circle" step="Review & publish" active={6} saved="Saved 3m ago" showPreview={false}>
    <div className="wf-eyebrow">Step 7 · Open the circle</div>
    <h1 className="wf-h1">Ready to <em>open</em>?</h1>
    <div className="wf-checklist">
      {[["Cadence","Monthly · 1st & 3rd Sundays",true],["Cap","40 members · 14 currently",true],["Application","3 questions · me-reviewed",true],["Pricing","$22/mo or $224/yr · 14-day trial",true],["Agreements","Written + visible on join",true],["Onboarding","4-step welcome flow",true]].map(([k,v]) => (
        <div key={k} className="item"><span className="check">✓</span><strong style={{ flex:1, fontWeight:500 }}>{k}</strong><span style={{ color:"var(--fg-4)", fontSize:12 }}>{v}</span></div>
      ))}
    </div>
    <div className="wf-publish-hero" style={{ marginTop:28, background:"var(--teal-600)" }}>
      <h2>Open the <em>doors</em>?</h2>
      <p>Existing members from your old container will be invited automatically.</p>
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button className="wf-btn" style={{ background:"transparent", color:"#fff", borderColor:"rgba(255,255,255,0.3)" }}>Soft-open to existing members</button>
        <span className="wf-flex" />
        <button className="wf-btn primary" style={{ background:"#fff", color:"var(--teal-600)", border:"none", fontWeight:600 }}>Open the circle ↗</button>
      </div>
    </div>
  </Editor>
);

window.WorkshopScreens = { W1, W2, W3, W4, W5, W6, W7, W8 };
window.CircleScreens = { C1, C2, C3, C4, C5, C6, C7 };
