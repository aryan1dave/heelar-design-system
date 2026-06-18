/* ════════════════════════════════════════════════════════════
   Heelar — Report a concern (consumer · native sheet).
   Shared across all detail surfaces (session/workshop/course/
   journey/circle/video/audio). The front door of notice-and-remedy:
   confidential, reason-first, never punitive in tone.
   Exposes window.ReportFab — a ⋯ fab that owns its own sheet.
   ════════════════════════════════════════════════════════════ */
const { useState: useRpS, useRef: useRpR } = React;

(function injectRpCss(){
  if (document.getElementById('rp-css')) return;
  const s = document.createElement('style'); s.id = 'rp-css';
  s.textContent = `
.rp-scrim { position:absolute; inset:0; z-index:80; background:rgba(26,23,16,.42); -webkit-backdrop-filter:blur(3px); backdrop-filter:blur(3px); display:flex; align-items:flex-end; }
.rp-sheet { width:100%; background:var(--sand-50,#FBF9F5); border-radius:24px 24px 0 0; box-shadow:0 -18px 50px rgba(26,23,16,.28); overflow:hidden; animation:rp-up .42s ease-in-out both; font-family:var(--font-body,'Poppins',system-ui,sans-serif); }
@keyframes rp-up { from { transform:translateY(40px); opacity:.4; } to { transform:none; opacity:1; } }
.rp-grab { width:36px; height:4px; border-radius:100px; background:rgba(26,23,16,.16); margin:10px auto 2px; }
.rp-body { padding:14px 20px calc(22px + env(safe-area-inset-bottom,0px)); }
.rp-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:6px; }
.rp-head b { font-size:17px; font-weight:600; color:var(--ink-900,#1a1710); letter-spacing:-.01em; }
.rp-x { width:30px; height:30px; border:0; border-radius:50%; background:rgba(26,23,16,.06); color:var(--ink-700,#3d3929); display:grid; place-items:center; cursor:pointer; }
.rp-menu-row { display:flex; align-items:center; gap:12px; width:100%; padding:14px 6px; border:0; background:0; font-family:inherit; font-size:15px; color:#B45309; font-weight:500; cursor:pointer; text-align:left; }
.rp-menu-row svg { width:18px; height:18px; }
.rp-note { font-size:13px; line-height:1.55; color:var(--ink-700,#6b6353); margin:2px 0 14px; text-wrap:pretty; }
.rp-reason { display:block; width:100%; text-align:left; padding:13px 15px; margin-bottom:8px; border:1px solid var(--sand-300,#e2dccc); border-radius:14px; background:#fff; font-family:inherit; font-size:14px; color:var(--ink-900,#1a1710); cursor:pointer; transition:border-color .2s, box-shadow .2s; }
.rp-reason.on { border-color:var(--royale-green,#0F4E29); box-shadow:0 0 0 1px var(--royale-green,#0F4E29); }
.rp-text { width:100%; box-sizing:border-box; margin-top:2px; padding:11px 13px; border:1px solid var(--sand-300,#e2dccc); border-radius:14px; background:#fff; font-family:inherit; font-size:13px; color:var(--ink-900,#1a1710); resize:none; outline:none; }
.rp-text:focus { border-color:var(--royale-green,#0F4E29); }
.rp-foot { display:flex; gap:10px; margin-top:14px; }
.rp-ghost { flex:1; padding:13px; border:0; border-radius:100px; background:rgba(26,23,16,.06); font-family:inherit; font-size:14px; font-weight:500; color:var(--ink-900,#1a1710); cursor:pointer; }
.rp-go { flex:1.4; padding:13px; border:0; border-radius:100px; background:var(--royale-green,#0F4E29); color:#fff; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; transition:opacity .2s; }
.rp-sent { text-align:center; padding:8px 6px 4px; }
.rp-sent .tick { width:46px; height:46px; border-radius:50%; margin:0 auto 12px; display:grid; place-items:center; background:rgba(15,78,41,.1); color:var(--royale-green,#0F4E29); }
.rp-sent .tick svg { width:20px; height:20px; }
.rp-sent b { display:block; font-family:var(--font-heart,Georgia,serif); font-style:italic; font-weight:500; font-size:20px; color:var(--ink-900,#1a1710); margin-bottom:8px; }
.rp-sent p { font-size:13px; line-height:1.6; color:var(--ink-700,#6b6353); max-width:36ch; margin:0 auto 16px; }
`;
  document.head.appendChild(s);
})();

const RpI = {
  more:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p} width="18" height="18"><path d="M12 12h.01M5 12h.01M19 12h.01"/></svg>,
  flag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 5 2 5H4"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p} width="15" height="15"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
};

const RP_REASONS = ['A safety concern', 'Misleading claims', "Someone's rights or work", 'Quality isn’t as described', 'Something else'];

function ReportFab({ kind = 'offering' }) {
  const [stage, setStage] = useRpS(null); // null | menu | form | sent
  const [reason, setReason] = useRpS(null);
  const btn = useRpR(null);
  const close = () => { setStage(null); setReason(null); };
  const host = stage && btn.current ? (btn.current.closest('.phone-screen') || btn.current.closest('[class$="-host"]') || document.body) : null;

  const sheet = stage && (
    <div className="rp-scrim" onClick={close}>
      <div className="rp-sheet" onClick={e => e.stopPropagation()}>
        <div className="rp-grab" />
        <div className="rp-body">
          {stage === 'menu' && (
            <React.Fragment>
              <div className="rp-head"><b>This {kind}</b><button className="rp-x" onClick={close} aria-label="Close"><RpI.x /></button></div>
              <button className="rp-menu-row" onClick={() => setStage('form')}><RpI.flag />Report a concern</button>
            </React.Fragment>
          )}
          {stage === 'form' && (
            <React.Fragment>
              <div className="rp-head"><b>Report a concern</b><button className="rp-x" onClick={close} aria-label="Close"><RpI.x /></button></div>
              <p className="rp-note">Heelar reviews every report with care and confidentiality — the practitioner won’t know who reported. What feels off about this {kind}?</p>
              {RP_REASONS.map(r => (
                <button key={r} className={'rp-reason' + (reason === r ? ' on' : '')} onClick={() => setReason(r)}>{r}</button>
              ))}
              <textarea className="rp-text" rows="2" placeholder="Anything that helps us understand (optional)…"></textarea>
              <div className="rp-foot">
                <button className="rp-ghost" onClick={close}>Cancel</button>
                <button className="rp-go" disabled={!reason} style={{ opacity: reason ? 1 : .45 }} onClick={() => reason && setStage('sent')}>Send report</button>
              </div>
            </React.Fragment>
          )}
          {stage === 'sent' && (
            <div className="rp-sent">
              <div className="tick"><RpI.check /></div>
              <b>Thank you.</b>
              <p>We’ve let the practitioner know something needs their attention. We’ll send you a note when it’s closed — reviewed with care, always confidential.</p>
              <div className="rp-foot"><button className="rp-go" onClick={close}>Done</button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <React.Fragment>
      <button className="sd-fab" aria-label="More" ref={btn} onClick={() => setStage('menu')}><RpI.more /></button>
      {host && ReactDOM.createPortal(sheet, host)}
    </React.Fragment>
  );
}

function ReportSheet({ kind = 'session', who, onClose }) {
  const [stage, setStage] = useRpS('form');
  const [reason, setReason] = useRpS(null);
  return (
    <div className="rp-scrim" onClick={onClose}>
      <div className="rp-sheet" onClick={e => e.stopPropagation()}>
        <div className="rp-grab" />
        <div className="rp-body">
          {stage === 'form' ? (
            <React.Fragment>
              <div className="rp-head"><b>Report a concern</b><button className="rp-x" onClick={onClose} aria-label="Close"><RpI.x /></button></div>
              <p className="rp-note">Heelar reviews every report with care and confidentiality — {who ? who.split(' ')[0] : 'the practitioner'} won’t know who reported. What felt off about this {kind}?</p>
              {RP_REASONS.map(r => (
                <button key={r} className={'rp-reason' + (reason === r ? ' on' : '')} onClick={() => setReason(r)}>{r}</button>
              ))}
              <textarea className="rp-text" rows="2" placeholder="Anything that helps us understand (optional)…"></textarea>
              <div className="rp-foot">
                <button className="rp-ghost" onClick={onClose}>Cancel</button>
                <button className="rp-go" disabled={!reason} style={{ opacity: reason ? 1 : .45 }} onClick={() => reason && setStage('sent')}>Send report</button>
              </div>
            </React.Fragment>
          ) : (
            <div className="rp-sent">
              <div className="tick"><RpI.check /></div>
              <b>Thank you.</b>
              <p>We’ve let the practitioner know something needs their attention. We’ll send you a note when it’s closed — reviewed with care, always confidential.</p>
              <div className="rp-foot"><button className="rp-go" onClick={onClose}>Done</button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.ReportFab = ReportFab;
window.ReportSheet = ReportSheet;
