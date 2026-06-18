/* ════════════════════════════════════════════════════════════
   Heelar Creator Studio — NOTICES (the practitioner side of
   notice-and-remedy). A careful colleague, never an accusation.
   Exposes: PnDashCard · PnThread · PnContentChip · PnStandingRow
   Self-injects its CSS (pn-*), Studio sand/green language.
   ════════════════════════════════════════════════════════════ */
const { useState: usePnS } = React;

(function pnCss(){
  if (document.getElementById('pn-css')) return;
  const s = document.createElement('style'); s.id = 'pn-css';
  s.textContent = `
.pn-card { background:var(--bg-surface,#fff); border-radius:var(--radius-3xl,20px); box-shadow:var(--shadow-card,0 1px 3px rgba(26,23,16,.07),0 10px 30px -12px rgba(26,23,16,.10)); padding:20px; font-family:var(--font-body,'Poppins',sans-serif); }
.pn-eye { display:flex; align-items:center; gap:8px; font-size:11px; font-weight:600; letter-spacing:.04em; color:var(--amber,#B45309); margin-bottom:10px; }
.pn-eye .dot { width:7px; height:7px; border-radius:50%; background:var(--amber,#B45309); }
.pn-eye.ok { color:var(--royale-green,#0F4E29); }
.pn-eye.ok .dot { background:var(--royale-green,#0F4E29); }
.pn-count { margin-left:auto; font-size:11.5px; font-weight:600; color:var(--fg-3,#575144); background:var(--bg-subtle,#f4f0e8); padding:4px 11px; border-radius:100px; }
.pn-t { font-size:16.5px; font-weight:600; color:var(--fg-1,#1a1710); letter-spacing:-.01em; margin:0 0 4px; }
.pn-item { display:flex; align-items:center; gap:11px; margin:12px 0; padding:11px; border-radius:14px; background:var(--bg-subtle,#f7f4ee); }
.pn-item img, .pn-item .pn-thumb { width:44px; height:44px; border-radius:11px; object-fit:cover; flex-shrink:0; display:grid; place-items:center; font-weight:600; }
.pn-item-t { font-size:13.5px; font-weight:600; color:var(--fg-1,#1a1710); }
.pn-item-s { font-size:11.5px; color:var(--fg-4,#8a8273); margin-top:1px; }
.pn-body { font-size:13px; line-height:1.6; color:var(--fg-2,#3d3929); text-wrap:pretty; }
.pn-body b { color:var(--fg-1,#1a1710); font-weight:600; }
.pn-term { display:inline-block; font-size:11.5px; color:var(--fg-3,#575144); background:var(--bg-subtle,#f4f0e8); border-radius:8px; padding:3px 9px; margin:6px 0; }
.pn-remedy { display:flex; gap:10px; align-items:flex-start; margin:12px 0; padding:12px 14px; border-radius:14px; background:color-mix(in oklab, var(--royale-green,#0F4E29) 6%, #fff); font-size:12.5px; line-height:1.55; color:var(--fg-2,#3d3929); }
.pn-remedy svg { width:15px; height:15px; flex-shrink:0; color:var(--royale-green,#0F4E29); margin-top:2px; }
.pn-clock { display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--fg-3,#575144); margin:10px 0 14px; }
.pn-clock b { font-size:14px; color:var(--fg-1,#1a1710); font-weight:600; }
.pn-clock.final b { color:var(--amber,#B45309); }
.pn-acts { display:flex; flex-wrap:wrap; gap:8px; }
.pn-go { padding:11px 18px; border:0; border-radius:100px; background:var(--royale-green,#0F4E29); color:#fff; font-family:inherit; font-size:13px; font-weight:600; cursor:pointer; }
.pn-ghost { padding:11px 16px; border:1px solid var(--border-soft,#e7e1d4); border-radius:100px; background:#fff; color:var(--fg-1,#1a1710); font-family:inherit; font-size:13px; font-weight:500; cursor:pointer; }
.pn-final { font-size:12.5px; color:var(--amber,#B45309); line-height:1.5; margin:0 0 12px; }
.pn-chip { display:inline-flex; align-items:center; gap:6px; font-size:11px; font-weight:600; color:var(--fg-3,#575144); background:var(--bg-subtle,#f1ece1); border-radius:100px; padding:4px 11px; }
.pn-chip .d { width:6px; height:6px; border-radius:50%; background:var(--amber,#B45309); }
.pn-sec { font-size:11px; font-weight:600; letter-spacing:.04em; color:var(--fg-4,#8a8273); margin:16px 0 8px; }
.pn-resp { width:100%; box-sizing:border-box; padding:12px 14px; border:1px solid var(--border-soft,#e7e1d4); border-radius:14px; font-family:inherit; font-size:13px; color:var(--fg-1,#1a1710); background:#fff; resize:vertical; outline:none; }
.pn-resp:focus { border-color:var(--royale-green,#0F4E29); }
.pn-line { display:flex; gap:9px; align-items:flex-start; font-size:12px; color:var(--fg-4,#8a8273); margin-top:9px; line-height:1.5; }
.pn-line svg { width:13px; height:13px; flex-shrink:0; margin-top:2px; }
.pn-sent { display:flex; gap:10px; align-items:center; padding:12px 14px; border-radius:14px; background:color-mix(in oklab, var(--royale-green,#0F4E29) 7%, #fff); font-size:12.5px; color:var(--fg-2,#3d3929); }
.pn-sent svg { width:16px; height:16px; color:var(--royale-green,#0F4E29); flex-shrink:0; }
.pn-standing { display:flex; align-items:center; gap:12px; }
.pn-standing .ok { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background:color-mix(in oklab, var(--royale-green,#0F4E29) 9%, #fff); color:var(--royale-green,#0F4E29); flex-shrink:0; }
`;
  document.head.appendChild(s);
})();

const PnI = {
  flag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 5 2 5H4"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  leaf:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 3v6a9 9 0 11-9 9H6M21 3l-9 9"/></svg>,
};

const PN_SAMPLE = {
  id: "FN-2031", item: "Sunday stillness", kind: "circle", cover: null,
  flagged: "the circle's description", term: "Community guideline 4.2 — claims of medical cure",
  concern: "The description promises ‘guaranteed calm by week three’ — an outcome no one can promise.",
  remedy: "Describe what the circle holds and how it works, without promising a result. For example: ‘a weekly hour many members find steadying.’",
  deadline: "11 June", days: "1 day", notice: 3,
};

// ── the dashboard card ──
function PnDashCard({ n = PN_SAMPLE, onOpen, compact }) {
  return (
    <div className="pn-card" style={compact ? { padding: 16 } : null}>
      <div className="pn-eye"><span className="dot" />Needs your attention<span className="pn-count">Notice {n.notice} of 3</span></div>
      <h3 className="pn-t">One of your offerings was flagged</h3>
      <div className="pn-item">
        <span className="pn-thumb" style={{ background: "var(--accent-circle-soft,#e3f0f2)", color: "var(--accent-circle,#0E7490)" }}>{n.item[0]}</span>
        <div><div className="pn-item-t">{n.item}</div><div className="pn-item-s">{n.flagged}</div></div>
      </div>
      <p className="pn-body">A member raised that <b>{n.concern}</b></p>
      <span className="pn-term">{n.term}</span>
      <div className="pn-remedy"><PnI.leaf /><span><b style={{ fontWeight: 600 }}>What would resolve this:</b> {n.remedy}</span></div>
      {n.notice === 3 && <p className="pn-final">This is the final notice. If it isn't resolved by the deadline, the circle may be hidden from discovery until it is — existing members keep access, and it returns the moment it's remedied.</p>}
      <div className={"pn-clock" + (n.notice === 3 ? " final" : "")}><PnI.clock style={{ width: 15, height: 15 }} /><span>Time to respond:</span><b>{n.days}</b><span>· by {n.deadline}</span></div>
      <div className="pn-acts">
        <button className="pn-go" onClick={() => onOpen && onOpen("remedied")}>I’ve remedied this</button>
        <button className="pn-ghost" onClick={() => onOpen && onOpen("respond")}>Respond</button>
        <button className="pn-ghost" onClick={() => onOpen && onOpen("open")}>Open the offering</button>
      </div>
      <div className="pn-line"><PnI.flag />Reviewed with care — this stays between you and Heelar. Clients never see it.</div>
    </div>
  );
}

// ── the thread (full notice + respond / remedied / extension) ──
function PnThread({ n = PN_SAMPLE, mode = "fresh" }) {
  const [state, setState] = usePnS(mode); // fresh | respond | responded | remedied | extension | extended
  return (
    <div className="pn-card">
      <div className="pn-eye"><span className="dot" />Notice {n.notice} of 3 · ref {n.id}<span className="pn-count">{n.days} left</span></div>
      <h3 className="pn-t">{n.item} — {n.flagged}</h3>
      <p className="pn-body" style={{ margin: "8px 0" }}>Hi Jon — a member raised a concern we've checked and need to pass on: <b>{n.concern}</b> This sits against <i>{n.term}</i>.</p>
      <div className="pn-remedy"><PnI.leaf /><span><b style={{ fontWeight: 600 }}>What would resolve this:</b> {n.remedy}</span></div>
      <div className={"pn-clock" + (n.notice === 3 ? " final" : "")}><PnI.clock style={{ width: 15, height: 15 }} /><span>By</span><b>{n.deadline}</b><span>· {n.days} left</span></div>

      {state === "fresh" && (
        <div className="pn-acts">
          <button className="pn-go" onClick={() => setState("remedied")}>I’ve remedied this</button>
          <button className="pn-ghost" onClick={() => setState("respond")}>Respond</button>
          <button className="pn-ghost" onClick={() => setState("extension")}>I need more time</button>
        </div>
      )}
      {state === "respond" && (
        <React.Fragment>
          <div className="pn-sec">Your response</div>
          <textarea className="pn-resp" rows="3" defaultValue="" placeholder="Tell us how you see it — your words go straight to the team, and the clock pauses while we read them."></textarea>
          <div className="pn-acts" style={{ marginTop: 10 }}>
            <button className="pn-go" onClick={() => setState("responded")}>Send response</button>
            <button className="pn-ghost" onClick={() => setState("fresh")}>Back</button>
          </div>
        </React.Fragment>
      )}
      {state === "responded" && <div className="pn-sent"><PnI.check /><span>Response sent — the deadline is paused while a founder reads it. We’ll come back to you here and by email.</span></div>}
      {state === "remedied" && <div className="pn-sent"><PnI.check /><span>Thank you. We’ll take a look at the change and close this — usually within a day. Nothing else needed from you.</span></div>}
      {state === "extension" && (
        <React.Fragment>
          <div className="pn-sec">Request more time</div>
          <p className="pn-body" style={{ fontSize: 12.5 }}>On pause or away? One tap — a founder approves it and your deadline moves.</p>
          <div className="pn-acts" style={{ marginTop: 10 }}>
            <button className="pn-go" onClick={() => setState("extended")}>Request +5 days</button>
            <button className="pn-ghost" onClick={() => setState("fresh")}>Back</button>
          </div>
        </React.Fragment>
      )}
      {state === "extended" && <div className="pn-sent"><PnI.check /><span>Request sent — we’ll confirm the new deadline shortly. The clock won’t run out while it’s being read.</span></div>}
      <div className="pn-line"><PnI.flag />This conversation is private to you and Heelar. The offering stays fully live while it's open.</div>
    </div>
  );
}

// ── the quiet chip for their content card ──
function PnContentChip({ days = "5 days" }) {
  return <span className="pn-chip"><span className="d" />In notice · {days}</span>;
}

// ── account standing row ──
function PnStandingRow({ count = 1 }) {
  return (
    <div className="pn-card pn-standing" style={{ padding: 16 }}>
      <span className="ok"><PnI.check /></span>
      <div><div className="pn-item-t">Good standing</div><div className="pn-item-s">{count} validated notice{count === 1 ? "" : "s"} this 12 months · disputes that are accepted never count</div></div>
    </div>
  );
}

// ── co-facilitation change notice (rides the notice anatomy, calm register) ──
const PN_COFAC = {
  workshop: "Cacao & breath evening", lead: "Yara Okonkwo",
  change: "moved from Fri 14 Jun, 7pm to Sat 15 Jun, 7pm \u2014 same room, same length.",
  share: "Your 40% share is unchanged and routes per your co-facilitation agreement.",
  next: "The registered guests have already been told. Nothing\u2019s needed from you \u2014 but if the new time doesn\u2019t work, tell Yara and we\u2019ll arrange cover together.",
  when: "Updated 2h ago",
};
function PnCoFacCard({ n = PN_COFAC, onOpen, compact }) {
  return (
    <div className="pn-card" style={compact ? { padding: 16 } : null}>
      <div className="pn-eye ok"><span className="dot" />A change to keep you in the loop<span className="pn-count">Co-facilitator</span></div>
      <h3 className="pn-t">A workshop you co-facilitate has changed</h3>
      <div className="pn-item">
        <span className="pn-thumb" style={{ background: "var(--accent-workshop-soft,#f6e9da)", color: "var(--accent-workshop,#A96127)" }}>{n.workshop[0]}</span>
        <div><div className="pn-item-t">{n.workshop}</div><div className="pn-item-s">led by {n.lead} · {n.when}</div></div>
      </div>
      <p className="pn-body">What changed: <b>{n.change}</b></p>
      <div className="pn-remedy"><PnI.check /><span><b style={{ fontWeight: 600 }}>Your share:</b> {n.share}</span></div>
      <p className="pn-body" style={{ margin: "10px 0 0" }}><b style={{ fontWeight: 600 }}>What happens next:</b> {n.next}</p>
      <div className="pn-acts" style={{ marginTop: 14 }}>
        <button className="pn-go" onClick={() => onOpen && onOpen("ack")}>Got it</button>
        <button className="pn-ghost" onClick={() => onOpen && onOpen("open")}>Open the workshop</button>
        <button className="pn-ghost" onClick={() => onOpen && onOpen("message")}>Message {n.lead.split(" ")[0]}</button>
      </div>
      <div className="pn-line"><PnI.flag />You’re a co-facilitator on this — you’re never the last to know.</div>
    </div>
  );
}

Object.assign(window, { PnDashCard, PnThread, PnContentChip, PnStandingRow, PnCoFacCard });
