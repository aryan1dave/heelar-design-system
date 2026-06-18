/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner Messages. Mirrors the client app's Messages
// EXACTLY (reuses the mgn- system: list→thread, bubbles, voice, compose,
// unread, support) — from the practitioner's seat: threads are with
// CLIENTS, with booking context; Heelar Support is separate. Reuses
// app-messages.css. Web = the same pieces in a two-pane Studio layout.
// ════════════════════════════════════════════════════════════
const { useState: usePm, useRef: usePmR, useEffect: usePmE } = React;
const PMI = {
  back:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 18l-6-6 6-6"/></svg>,
  search:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>,
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
  cal:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/></svg>,
  spark:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/></svg>,
  shield:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"/></svg>,
  mic:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>,
  plus:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  play:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  check2:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 7l-8 8-4-4"/></svg>,
  video:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 10l5-3v10l-5-3v-4zM3 6h12v12H3z"/></svg>,
  retry:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8M3 4v4h4"/></svg>,
  dots:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1121 11.5z"/></svg>,
  arrR:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  image:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5L5 20"/></svg>,
  doc:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/></svg>,
  dl:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 11l5 5 5-5M5 21h14"/></svg>,
};
const PmWave = ({n=24}) => <span className="mgn-voice-wave">{Array.from({length:n}).map((_,i)=><span key={i} style={{height:`${22+Math.sin(i*1.1)*58+(i%3)*8}%`}} />)}</span>;
const PmCtx = ({ t }) => <div className={"mgn-conv-ctx "+(t.kind==='session'?'journey':'general')}>{t.booking?<PMI.cal />:<PMI.spark />}{t.context}</div>;

// booking-context banner shown atop a client thread (the practitioner's edge)
function PmBookingBar({ b }){
  if(!b) return null;
  return (
    <div className="pm-bookbar">
      <span className="pm-bookbar-ic"><PMI.cal /></span>
      <div className="pm-bookbar-tx"><div className="pm-bookbar-t">{b.title}</div><div className="pm-bookbar-s">{b.when}{b.intake==='in' && <> · intake in</>}</div></div>
      <button className="pm-bookbar-join"><PMI.video />Join</button>
    </div>
  );
}

// ── message rows (shared by mobile + web) ──
function PmMsgs({ th, support, msgsRef }){
  return (
    <div className="mgn-msgs" ref={msgsRef}>
      {!support && <PmBookingBar b={th.booking} />}
      {support
        ? <div className="mgn-support-intro"><PMI.shield />A real person from the Heelar studio team — usually replies within a day</div>
        : <div className="mgn-guard"><PMI.shield />Keep contact and payment on Heelar — for your protection and your client’s.</div>}
      {!support && <div className="mgn-daysep">Monday</div>}
      {th.msgs.map((m,i)=>(
        <div key={i} className={"mgn-row "+m.from}>
          {m.from==='them' && <span className={"mgn-row-av"+(support?' system':'')}>{support?<PMI.star />:<img src={th.av} alt="" />}</span>}
          <div>
            {m.kind==='voice'
              ? <div className="mgn-bubble mgn-voice"><span className="mgn-voice-play"><PMI.play /></span><PmWave /><span className="mgn-voice-dur">{m.dur}</span></div>
              : m.kind==='image'
              ? <div className="mgn-bubble mgn-imgbubble"><img src={m.src} alt="" />{m.cap&&<span className="mgn-imgcap">{m.cap}</span>}</div>
              : m.kind==='file'
              ? <div className="mgn-bubble mgn-filebubble"><span className="mgn-file-ic"><PMI.doc /></span><span className="mgn-file-tx"><span className="mgn-file-n">{m.fname}</span><span className="mgn-file-m">{m.meta}</span></span><span className="mgn-file-dl"><PMI.dl /></span></div>
              : <div className={"mgn-bubble"+(m.from==='them'&&support?' system':'')+(m.state==='failed'?' failed':'')}>{m.t}</div>}
            <div className="mgn-meta">
              {m.state==='failed' ? <span className="pm-failed"><button className="pm-retry"><PMI.retry />Tap to retry</button></span>
                : m.state==='sending' ? <span className="pm-sending">Sending…</span>
                : <>{m.time}{m.state==='read'&&<span className="mgn-read"><PMI.check2 /></span>}</>}
            </div>
          </div>
        </div>
      ))}
      {support && <div className="mgn-topics">{th.topics.map(t=><button key={t} className="mgn-topic">{t}</button>)}</div>}
    </div>
  );
}

const PmAttachPop = () => (
  <div className="mgn-attach-pop">
    <button><PMI.image />Photo</button>
    <button><PMI.doc />Document</button>
    <button><PMI.mic />Voice note</button>
  </div>
);
function PmCompose({ who, support, recording, onAttach }){
  return (
    <div className="mgn-compose">
      <button className="mgn-compose-attach" onClick={onAttach}><PMI.plus /></button>
      {recording
        ? <div className="mgn-compose-field pm-recording"><span className="pm-rec-dot" />Recording… <span className="pm-rec-time">0:06</span><PmWave n={14} /></div>
        : <div className="mgn-compose-field"><input placeholder={support?'Tell the studio team what’s going on…':'Write to '+(who||'').split(' ')[0]+'…'} /></div>}
      <button className="mgn-compose-send"><PMI.mic /></button>
    </div>
  );
}

// ════ MOBILE — list → full-screen thread (faithful to the client app) ════
function PracMessagesApp({ start='list', view='client', state='ready', recording=false, attach=false, dark=false }){
  const [pushed,setPushed]=usePm(start==='thread');
  const [att,setAtt]=usePm(attach);
  const [open,setOpen]=usePm(view);
  const msgsRef=usePmR(null);
  const support = open==='support';
  const th = support ? window.PM_SUPPORT_THREAD : window.PM_THREAD;
  usePmE(()=>{ if(pushed && msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, [pushed, open]);
  const openThread=(w)=>{ setOpen(w); setPushed(true); };
  const totalUnread = window.PM_THREADS.reduce((a,t)=>a+(t.unread||0),0);

  const List = (
    <div className="mgn-screen mgn-list">
      <div className="mgn-lhead">
        <div className="mgn-ltitle">Your <em>messages</em></div>
        <div className="mgn-search"><PMI.search /><input placeholder="Search clients…" /></div>
      </div>
      <div className="mgn-list-scroll">
        {state==='loading' ? (<>
          <div className="mgn-pinned">Heelar</div>
          {[0].map(i=><div key={'h'+i} className="mgn-sk-conv"><span className="mgn-sk" style={{width:54,height:54,borderRadius:'50%',flexShrink:0}} /><div style={{flex:1}}><span className="mgn-sk" style={{width:'45%',height:12,display:'block'}} /><span className="mgn-sk" style={{width:'70%',height:11,display:'block',marginTop:8}} /></div></div>)}
          <div className="mgn-pinned">Clients</div>
          {[0,1,2].map(i=><div key={i} className="mgn-sk-conv"><span className="mgn-sk" style={{width:54,height:54,borderRadius:'50%',flexShrink:0}} /><div style={{flex:1}}><span className="mgn-sk" style={{width:'45%',height:12,display:'block'}} /><span className="mgn-sk" style={{width:'70%',height:11,display:'block',marginTop:8}} /></div></div>)}
        </>) : state==='empty' ? null : (<>
          <div className="mgn-pinned">Heelar</div>
          <button className="mgn-conv system" onClick={()=>openThread('support')}>
            <span className="mgn-conv-av"><PMI.star /></span>
            <span className="mgn-conv-mid">
              <span className="mgn-conv-row1"><span className="mgn-conv-name">Heelar Support</span></span>
              <div className="mgn-conv-ctx support"><PMI.shield />Studio care team · usually replies within a day</div>
              <span className="mgn-conv-row2"><span className="mgn-conv-last">{window.PM_SUPPORT_CONV.last}</span></span>
            </span>
          </button>
          <div className="mgn-pinned">Clients</div>
          {window.PM_THREADS.map(t=>(
            <button key={t.id} className={"mgn-conv"+(t.unread?' unread':'')} onClick={()=>openThread('client')}>
              <span className="mgn-conv-av">{t.former ? <window.FormerMember label={false} size={54} /> : <><img src={t.av} alt="" />{t.online&&<span className="mgn-conv-online" />}</>}</span>
              <span className="mgn-conv-mid">
                <span className="mgn-conv-row1">{t.former ? <span className="mgn-conv-name" style={{fontStyle:'italic',color:'var(--fg-3)'}}>A former member</span> : <span className="mgn-conv-name lora">{t.who}</span>}<span className="mgn-conv-time">{t.time}</span></span>
                <PmCtx t={t} />
                <span className="mgn-conv-row2">{t.attach&&<span className="mgn-conv-attach"><PMI.mic /></span>}<span className="mgn-conv-last">{t.last}</span>{t.unread>0&&<span className="mgn-conv-badge">{t.unread}</span>}</span>
              </span>
            </button>
          ))}
        </>)}
      </div>
      {state==='empty' && (
        <div className="mgn-empty">
          <div className="mgn-empty-ico"><PMI.msg /><PMI.star className="mgn-empty-star" /></div>
          <h3>No messages <em>yet</em></h3>
          <p>When a client books or writes to you, your conversations live here — a calm, private line to the people you’re holding space for.</p>
        </div>
      )}
      {window.PracMsgTabbar && <window.PracMsgTabbar unread={totalUnread} />}
    </div>
  );

  const Thread = (
    <div className="mgn-screen mgn-thread">
      <div className="mgn-thead">
        <button className="mgn-th-back" onClick={()=>setPushed(false)}><PMI.back /></button>
        <span className={"mgn-th-av"+(support?' system':'')}>{support?<PMI.star />:<><img src={th.av} alt="" />{th.online&&<span className="mgn-conv-online" />}</>}</span>
        <div className="mgn-th-id">
          <div className={"mgn-th-name"+(support?'':' lora')}>{th.who}</div>
          <div className={"mgn-th-ctx "+(support?'support':'general')}>{support?<PMI.shield />:<PMI.cal />}{support?th.mod:(th.booking?th.booking.when:th.mod)}</div>
        </div>
        <button className="mgn-th-menu"><PMI.dots /></button>
      </div>
      <PmMsgs th={th} support={support} msgsRef={msgsRef} />
      <PmCompose who={th.who} support={support} recording={recording} onAttach={()=>setAtt(a=>!a)} />
      {att && <PmAttachPop />}
    </div>
  );

  return (
    <div className={"mgn"+(pushed?' pushed':'')+(dark?' dark':'')}>
      {List}
      {Thread}
    </div>
  );
}

// ════ WEB — two-pane (conversation list + chat panel) in the Studio frame ════
function PracMessagesWeb({ view='client', state='ready', recording=false, attach=false, dark=false }){
  const [open,setOpen]=usePm(view);
  const [att,setAtt]=usePm(attach);
  const [activeId,setActiveId]=usePm('c1');
  const msgsRef=usePmR(null);
  const support = open==='support';
  const th = support ? window.PM_SUPPORT_THREAD : window.PM_THREAD;
  usePmE(()=>{ if(msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, [open]);
  return (
    <div className={"pc web pmw-host"+(dark?' dark':'')}>
      <div className="pc-wrap" style={{paddingTop:88}}>
        <div className="pc-head"><div className="pc-eye"><span className="dot" />Your studio</div><h1 className="pc-h">Your <em>messages</em></h1><p className="pc-sub">The same threads as your clients see — from your seat.</p></div>
        <div className="pmw">
          <div className="pmw-list">
            <div className="pmw-search"><PMI.search /><input placeholder="Search clients…" /></div>
            <div className="mgn-pinned">Heelar</div>
            <button className={"mgn-conv system"+(support?' on':'')} onClick={()=>setOpen('support')}>
              <span className="mgn-conv-av"><PMI.star /></span>
              <span className="mgn-conv-mid"><span className="mgn-conv-row1"><span className="mgn-conv-name">Heelar Support</span></span><div className="mgn-conv-ctx support"><PMI.shield />Studio care team</div><span className="mgn-conv-row2"><span className="mgn-conv-last">{window.PM_SUPPORT_CONV.last}</span></span></span>
            </button>
            <div className="mgn-pinned">Clients</div>
            {window.PM_THREADS.map(t=>(
              <button key={t.id} className={"mgn-conv"+(t.unread?' unread':'')+(!support&&activeId===t.id?' on':'')} onClick={()=>{ setOpen('client'); setActiveId(t.id); }}>
                <span className="mgn-conv-av">{t.former ? <window.FormerMember label={false} size={54} /> : <><img src={t.av} alt="" />{t.online&&<span className="mgn-conv-online" />}</>}</span>
                <span className="mgn-conv-mid"><span className="mgn-conv-row1">{t.former ? <span className="mgn-conv-name" style={{fontStyle:'italic',color:'var(--fg-3)'}}>A former member</span> : <span className="mgn-conv-name lora">{t.who}</span>}<span className="mgn-conv-time">{t.time}</span></span><PmCtx t={t} /><span className="mgn-conv-row2">{t.attach&&<span className="mgn-conv-attach"><PMI.mic /></span>}<span className="mgn-conv-last">{t.last}</span>{t.unread>0&&<span className="mgn-conv-badge">{t.unread}</span>}</span></span>
              </button>
            ))}
          </div>
          <div className="pmw-thread">
            <div className="pmw-thead">
              <span className={"mgn-th-av"+(support?' system':'')}>{support?<PMI.star />:<><img src={th.av} alt="" />{th.online&&<span className="mgn-conv-online" />}</>}</span>
              <div className="mgn-th-id"><div className={"mgn-th-name"+(support?'':' lora')}>{th.who}</div><div className={"mgn-th-ctx "+(support?'support':'general')}>{support?<PMI.shield />:<PMI.cal />}{support?th.mod:(th.booking?th.booking.when:th.mod)}</div></div>
              <button className="mgn-th-menu"><PMI.dots /></button>
            </div>
            <PmMsgs th={th} support={support} msgsRef={msgsRef} />
            <PmCompose who={th.who} support={support} recording={recording} onAttach={()=>setAtt(a=>!a)} />
            {att && <PmAttachPop />}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PracMessagesApp, PracMessagesWeb });
