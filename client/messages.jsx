/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Messages. Client ↔ practitioner only. Calm correspondence.
// <Messages viewport mode=default|empty|loading|report mobileThread=bool />
// ════════════════════════════════════════════════════════════
const { useState: useMgS } = React;
const GIco = {
  back:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 18l-6-6 6-6"/></svg>,
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  walk:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 21l4-8 3 3v5M9 13l-1-5 4-1 2 4 3 1"/><circle cx="13" cy="4" r="1.6"/></svg>,
  spark:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg>,
  dots:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>,
  shield:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6z"/></svg>,
  play:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  letter:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M3 11l18-8-8 18-2-7-8-3z"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  check2:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M2 13l4 4L14 7M11 16l1.5 1.5L22 8"/></svg>,
  image:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m21 16-5-5L5 20"/></svg>,
  doc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>,
  flag:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 5 2 5H4"/></svg>,
  block:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>,
  prof:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.7-6 8-6s7.5 2 8 6"/></svg>,
  msg:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-1.2 4.3 8.6 8.6 0 0 1-7.4 4.2 8.4 8.4 0 0 1-4.3-1.2L3 20l1.3-5a8.4 8.4 0 0 1-1.2-4.3 8.6 8.6 0 0 1 4.2-7.4A8.4 8.4 0 0 1 11.5 2a8.6 8.6 0 0 1 8.5 8.5z"/></svg>,
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  x:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18M6 6l12 12"/></svg>,
  wallet:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9h18M16 13h2"/></svg>,
  life:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M5 5l4.4 4.4M14.6 14.6 19 19M19 5l-4.4 4.4M9.4 14.6 5 19"/></svg>,
  chev:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 18l6-6-6-6"/></svg>,
  gear:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13a7.8 7.8 0 0 0 0-2l1.7-1.3-1.7-3-2 .8a7.6 7.6 0 0 0-1.7-1l-.3-2.2h-3.4l-.3 2.2a7.6 7.6 0 0 0-1.7 1l-2-.8-1.7 3L4.6 11a7.8 7.8 0 0 0 0 2l-1.7 1.3 1.7 3 2-.8a7.6 7.6 0 0 0 1.7 1l.3 2.2h3.4l.3-2.2a7.6 7.6 0 0 0 1.7-1l2 .8 1.7-3z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
};
const Wave = ({n=22}) => <span className="mg-voice-wave">{Array.from({length:n}).map((_,i)=><span key={i} style={{height:`${20+Math.sin(i*1.1)*60+Math.random()*20}%`}} />)}</span>;

function ConvCtx({ t }) {
  const c = t.kind==='journey'?'journey':t.past?'past':'general';
  return <div className={"mg-conv-ctx "+c}>{t.kind==='journey'?<GIco.walk />:<GIco.spark />}{t.context}</div>;
}

// ── V6 trust copy + the practitioner's offerings (shared source of truth) ──
const MGW_MASK_NOTE = 'Contact details stay hidden until a booking connects you — keeping you both protected.';
const MGW_OFFERS = [
  { t:'Somatic unwinding', s:'1:1 · 60 min · online or in person', p:'£85' },
  { t:'After the Noise', s:'12-week journey · weekly letters & calls', p:'£148' },
];
function MgwMask({ view, av }){
  const sender = view==='sender';
  return (
    <div className={"mg-row "+(sender?'me':'them')}>
      {!sender && <span className="mg-row-av"><img src={av} alt="" /></span>}
      <div>
        <div className="mg-bubble">
          {sender
            ? <>If it’s ever easier, my number’s 0412 339 187 — text me anytime.</>
            : <>If it’s ever easier, my number’s <span className="mg-masked">•••• ••• •••</span> — text me anytime.</>}
        </div>
        <div className="mg-mask-note"><GIco.shield />{MGW_MASK_NOTE}</div>
        <div className="mg-meta">9:42{sender && <span className="mg-read"><GIco.check2 /></span>}</div>
      </div>
    </div>
  );
}
function MgwNudge({ first }){
  const [gone,setGone]=useMgS(false);
  if(gone) return null;
  return (
    <div className="mg-nudge">
      <button className="mg-nudge-x" onClick={()=>setGone(true)} aria-label="Dismiss"><GIco.x /></button>
      <div className="mg-nudge-ico"><GIco.shield /></div>
      <div className="mg-nudge-body">
        <p>Keeping things on Heelar protects your payments, your insurance, and your time together.</p>
        <button className="mg-nudge-act">See {first}’s offerings<GIco.back style={{transform:'rotate(180deg)'}} /></button>
      </div>
    </div>
  );
}
function MgwIntercept({ first, av }){
  return (
    <div className="mg-row them">
      <span className="mg-row-av"><img src={av} alt="" /></span>
      <div style={{maxWidth:'100%'}}>
        <div className="mg-bubble">For the next one, easiest if you just send £80 to my account — I’ll text the details.</div>
        <div className="mg-mask-note"><GIco.wallet />An off-platform payment — outside Heelar’s protection.</div>
        <div className="mg-intercept">
          <div className="mg-intercept-eye"><GIco.wallet />Book it properly</div>
          <div className="mg-intercept-t">Want to book this <em>properly</em>? It protects you both.</div>
          <p className="mg-intercept-sub">Pay through Heelar and your money, your spot, and your cover stay looked after — for you and for {first}.</p>
          <div className="mg-intercept-list">
            {MGW_OFFERS.map((o,i)=>(
              <button key={i} className="mg-offer">
                <span className="mg-offer-mid"><span className="mg-offer-t">{o.t}</span><span className="mg-offer-s">{o.s}</span></span>
                <span className="mg-offer-p">{o.p}</span>
                <GIco.chev className="mg-offer-chev" />
              </button>
            ))}
          </div>
        </div>
        <div className="mg-meta">9:44</div>
      </div>
    </div>
  );
}

function Messages({ viewport='desktop', mode='default', mobileThread=false, view='practitioner', maskView=null, intercept=false, blocked=false }) {
  const isMobile = viewport==='mobile';
  const [openThread,setOpenThread] = useMgS(isMobile ? mobileThread : true);
  const [attach,setAttach] = useMgS(false);
  const [menu,setMenu] = useMgS(false);
  const [report,setReport] = useMgS(mode==='report');
  const [sheet,setSheet] = useMgS(mode==='block'?'block':mode==='settings'?'settings':null);
  const support = view==='support';
  const th = support ? window.SUPPORT_THREAD : window.THREAD;
  const first = (th.who||'').split(' ')[0];

  const Chrome = (
    <div className="mg-top">
      {isMobile && openThread
        ? <button className="mg-back" onClick={()=>setOpenThread(false)}><GIco.back />Messages</button>
        : <a className="mg-logo"><span className="mg-mark"><GIco.star /></span>Heelar</a>}
      {!(isMobile&&openThread) && <button className="mg-back"><GIco.back />You</button>}
    </div>
  );

  if (mode==='empty') return (
    <div className={"mg-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="mg-shell"><div className="mg-empty">
        <div className="mg-empty-ico"><GIco.msg /></div>
        <h3>No messages <em>yet</em></h3>
        <p>When you message a practitioner, or begin a journey, your conversation will live here — a calm, private line to the people you’re working with.</p>
        <button className="mg-empty-cta">Find a practitioner<GIco.back style={{transform:'rotate(180deg)'}} /></button>
      </div></div>
    </div>
  );

  const List = (
    <div className={"mg-list"+(isMobile&&openThread?' hide':'')}>
      <div className="mg-list-head">
        <div className="mg-list-title">Your <em>messages</em></div>
        <div className="mg-search"><GIco.search /><input placeholder="Search practitioners…" /></div>
      </div>
      <div className="mg-scroll">
        <div className="mg-pinned">Heelar</div>
        <button className={"mg-conv system"+(support?' on':'')} onClick={()=>setOpenThread(true)}>
          <span className="mg-conv-av"><GIco.star /></span>
          <span className="mg-conv-mid">
            <span className="mg-conv-row1"><span className="mg-conv-name">Heelar Support</span></span>
            <div className="mg-conv-ctx support"><GIco.shield />Care team · usually replies within a day</div>
            <span className="mg-conv-row2"><span className="mg-conv-last">{window.SUPPORT_CONV.last}</span></span>
          </span>
        </button>
        <div className="mg-pinned">Practitioners</div>
        {mode==='loading' ? [0,1,2,3].map(i=>(
          <div key={i} className="mg-conv" style={{cursor:'default'}}><span className="mg-sk" style={{width:50,height:50,borderRadius:'50%',flexShrink:0}} /><div className="mg-conv-mid"><span className="mg-sk" style={{width:'50%',height:13,display:'block',marginBottom:8}} /><span className="mg-sk" style={{width:'80%',height:11,display:'block'}} /></div></div>
        )) : window.THREADS.map((t,i)=>(
          <button key={t.id} className={"mg-conv"+(i===0?' on':'')+(t.unread?' unread':'')} onClick={()=>setOpenThread(true)}>
            <span className="mg-conv-av"><img src={t.av} alt="" />{t.online&&<span className="mg-conv-online" />}</span>
            <span className="mg-conv-mid">
              <span className="mg-conv-row1"><span className="mg-conv-name">{t.who}</span><span className="mg-conv-time">{t.time}</span></span>
              <ConvCtx t={t} />
              <span className="mg-conv-row2">{t.attach&&<span className="mg-conv-attach"><GIco.mic /></span>}<span className="mg-conv-last">{t.last}</span>{t.unread>0&&<span className="mg-conv-badge">{t.unread}</span>}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  const Thread = (
    <div className={"mg-thread"+(isMobile&&!openThread?' hide':'')}>
      <div className="mg-th-head">
        <button className="mg-th-back" onClick={()=>setOpenThread(false)}><GIco.back /></button>
        <span className={"mg-th-av"+(support?' system':'')}>{support ? <GIco.star /> : <><img src={th.av} alt="" />{th.online&&<span className="mg-conv-online" />}</>}</span>
        <div className="mg-th-id"><div className="mg-th-name">{th.who}</div><div className={"mg-th-ctx "+(support?'support':'')}>{support?<GIco.shield />:<GIco.walk />}{support?th.mod:th.context}</div></div>
        <button className="mg-th-menu" onClick={()=>setMenu(m=>!m)}><GIco.dots /></button>
        {menu && (
          <div className="mg-menu-pop">
            {support ? <>
              <button><GIco.doc />Help centre</button>
              <button><GIco.flag />Report a practitioner</button>
            </> : <>
              <button><GIco.prof />View {th.who.split(' ')[0]}’s profile</button>
              <button><GIco.walk />Go to the journey</button>
              <button onClick={()=>{setMenu(false);setSheet('settings');}}><GIco.gear />Message settings</button>
              <div className="sep" />
              <button className="danger" onClick={()=>{setMenu(false);setReport(true);}}><GIco.flag />Report a concern</button>
              <button className="danger" onClick={()=>{setMenu(false);setSheet('block');}}><GIco.block />Block</button>
            </>}
          </div>
        )}
      </div>
      {support
        ? <div className="mg-support-intro"><GIco.shield />A real person from the Heelar care team — usually replies within a day</div>
        : <div className="mg-guard"><GIco.shield />For your safety, keep contact &amp; payment on Heelar. Never share phone, address, or bank details — practitioners must not ask.</div>}
      <div className="mg-msgs">
        {support ? (
          <>
            {th.msgs.map((m,i)=>(
              <div key={i} className={"mg-row "+m.from}>
                {m.from==='them' && <span className="mg-row-av" style={{background:'var(--royale-green)',display:'grid',placeItems:'center',color:'#fff'}}><GIco.star style={{width:15,height:15}} /></span>}
                <div><div className={"mg-bubble"+(m.from==='them'?' system':'')}>{m.t}</div><div className="mg-meta">{m.time}{m.state==='read'&&<span className="mg-read"><GIco.check2 /></span>}</div></div>
              </div>
            ))}
            <div className="mg-topics">{th.topics.map(t=><button key={t} className="mg-topic">{t}</button>)}</div>
          </>
        ) : (
          <>
          <div className="mg-daysep">Monday</div>
          {th.msgs.map((m,i)=>(
            <div key={i} className={"mg-row "+m.from}>
              {m.from==='them' && <span className="mg-row-av"><img src={th.av} alt="" /></span>}
              <div>
                {m.kind==='letter' ? (
                  <div className="mg-bubble" style={{padding:0,background:'transparent',boxShadow:'none'}}><div className="mg-letter"><span className="mg-letter-ico"><GIco.letter /></span><div><div className="mg-letter-t">{m.title}</div><div className="mg-letter-s">{m.sub} · open</div></div></div></div>
                ) : m.kind==='voice' ? (
                  <div className="mg-bubble mg-voice"><span className="mg-voice-play"><GIco.play /></span><Wave /><span className="mg-voice-dur">{m.dur}</span></div>
                ) : (
                  <div className="mg-bubble">{m.t}</div>
                )}
                <div className="mg-meta">{m.time}{m.state==='read'&&<span className="mg-read"><GIco.check2 /></span>}</div>
              </div>
            </div>
          ))}
          {maskView && <MgwMask view={maskView} av={th.av} />}
          {maskView && <MgwNudge first={first} />}
          {intercept && <MgwIntercept first={first} av={th.av} />}
          </>
        )}
      </div>
      {blocked ? (
        <div className="mg-compose blocked">
          <div className="mg-blocked-note"><GIco.block />Messaging is unavailable with this person.</div>
        </div>
      ) : (
        <div className="mg-compose">
          <button className="mg-compose-attach" onClick={()=>setAttach(a=>!a)}><GIco.plus /></button>
          <div className="mg-compose-field"><input placeholder={support?'Tell us what’s going on…':'Write to '+first+'…'} /></div>
          <button className="mg-compose-send mg-compose-mic"><GIco.mic /></button>
        </div>
      )}
      {attach && (
        <div className="mg-attach-pop">
          <button><GIco.image />Photo</button>
          <button><GIco.doc />Document</button>
          <button><GIco.mic />Voice note</button>
        </div>
      )}
    </div>
  );

  return (
    <div className={"mg-host"+(isMobile?' is-mobile':'')}>{Chrome}
      <div className="mg-shell">
        {List}
        {isMobile ? (openThread ? Thread : null) : (mode==='nopick' ? <div className="mg-thread"><div className="mg-nopick"><GIco.msg /><p>Choose a conversation to read</p></div></div> : Thread)}
      </div>
      {report && (
        <div className="mg-scrim" onClick={()=>setReport(false)}>
          <div className="mg-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mg-sheet-head"><span className="msh-t">Report a concern</span><button className="msh-x" onClick={()=>setReport(false)}><GIco.x /></button></div>
            <div className="mg-sheet-body">
              <p>Heelar reviews every report with care and confidentiality. The practitioner won’t know who reported.</p>
              {['Asked to move off Heelar','Requested personal contact or payment','Inappropriate or unsafe message','Something else'].map((r,i)=>(
                <div key={i} className={"mg-reason"+(i===0?' on':'')}>{r}</div>
              ))}
            </div>
            <div className="mg-sheet-foot"><button className="msf-ghost" onClick={()=>setReport(false)}>Cancel</button><button className="msf-go">Send report</button></div>
          </div>
        </div>
      )}
      {sheet==='block' && (
        <div className="mg-scrim" onClick={()=>setSheet(null)}>
          <div className="mg-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mg-sheet-head"><span className="msh-t">Block {first}?</span><button className="msh-x" onClick={()=>setSheet(null)}><GIco.x /></button></div>
            <div className="mg-sheet-body">
              <p>Here’s what blocking does — plainly, so there are no surprises:</p>
              <ul className="mg-conseq">
                <li><GIco.check />They won’t be able to message you.</li>
                <li><GIco.check />Existing bookings stand — manage those separately.</li>
                <li><GIco.check />You can undo this any time.</li>
              </ul>
            </div>
            <div className="mg-sheet-foot"><button className="msf-ghost" onClick={()=>setSheet(null)}>Cancel</button><button className="msf-go msf-amber">Block</button></div>
          </div>
        </div>
      )}
      {sheet==='settings' && (
        <div className="mg-scrim" onClick={()=>setSheet(null)}>
          <div className="mg-sheet" onClick={e=>e.stopPropagation()}>
            <div className="mg-sheet-head"><span className="msh-t">Message settings</span><button className="msh-x" onClick={()=>setSheet(null)}><GIco.x /></button></div>
            <div className="mg-settings">
              <button className="mg-set-row"><span className="mg-set-ico"><GIco.shield /></span><span className="mg-set-mid"><span className="mg-set-t">Safety &amp; privacy</span><span className="mg-set-s">How contact and payment stay protected here</span></span><GIco.chev className="mg-set-chev" /></button>
              <button className="mg-set-row"><span className="mg-set-ico"><GIco.block /></span><span className="mg-set-mid"><span className="mg-set-t">Blocked people</span><span className="mg-set-s">No one blocked</span></span><GIco.chev className="mg-set-chev" /></button>
              <div className="mg-set-div" />
              <a className="mg-set-row quiet"><span className="mg-set-ico life"><GIco.life /></span><span className="mg-set-mid"><span className="mg-set-t">Support resources</span><span className="mg-set-s">If things feel heavy, help is here — anytime.</span></span><GIco.chev className="mg-set-chev" /></a>
            </div>
            <p className="mg-set-foot">These resources are always here, quietly. Heelar won’t reach out unless you do.</p>
          </div>
        </div>
      )}
    </div>
  );
}
Object.assign(window, { Messages });
