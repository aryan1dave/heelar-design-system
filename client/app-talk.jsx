/* global React */
// ════════════════════════════════════════════════════════════
// Heelar Talk — NATIVE translation of client/heelar-talk.jsx.
// The presence you talk to: Speak (immersive orb + voice) and
// Write (quiet dialogue), risen over the clearing (Today).
//
// TRANSLATION not redesign. The persona, the offers, the crisis
// resources and the distress safety-net all come from
// client/talk-data.jsx VERBATIM. The only changes here are phone
// conventions: status-bar + safe areas, a thumb-zone mic/compose,
// a native mic-permission primer, real tel:/sms: crisis deep-links,
// and loading/offline states. The [care] path is sacred — on a
// distress signal Heelar stops being the help; no soothe, no mirror.
// ════════════════════════════════════════════════════════════
const { useState: useTkS, useEffect: useTkE, useRef: useTkR } = React;

const TkI = {
  chevDown:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h13M12 5l7 7-7 7"/></svg>,
  call:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4L3 21l1.1-3.6A8.4 8.4 0 1 1 21 11.5z"/></svg>,
  emergency:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  arrR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  offline:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 1l22 22M16.7 11.3A6 6 0 0 0 12 9M5 12.5a10 10 0 0 1 3-2M2 8.8A15 15 0 0 1 7 6M22 8.8a15 15 0 0 0-5.6-3M8.5 16a5 5 0 0 1 5.8-.6M12 20h.01"/></svg>,
  search:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>,
};
const CIco = { call:TkI.call, text:TkI.text, emergency:TkI.emergency };

// status bar — white glyphs over the dark deep
function TkStatus(){
  return (
    <div className="tk-status">
      <span className="tk-status-time">9:41</span>
      <span className="tk-status-r">
        <svg viewBox="0 0 20 12" className="tk-st-ico"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor"/><rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity=".45"/></svg>
        <svg viewBox="0 0 18 13" className="tk-st-ico"><path d="M9 11.5 1.5 4A10.5 10.5 0 0 1 9 1a10.5 10.5 0 0 1 7.5 3L9 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5"/><path d="M9 11.5 4.7 7.2A6 6 0 0 1 9 5.4a6 6 0 0 1 4.3 1.8L9 11.5Z" fill="currentColor"/></svg>
        <span className="tk-st-batt"><span className="tk-st-batt-f" /></span>
      </span>
    </div>
  );
}

// ── practitioner results — surfaced when Heelar reads the conversation,
//    asks, and the person says yes. Real human work, not a chatbot answer. ──
function TkFinds({ field }){
  const list = (window.HL_PRACTITIONERS[field] || []).slice(0,2);
  const label = (window.HL_FIELD_LABEL || {})[field] || field;
  if(!list.length) return null;
  return (
    <div className="tk-finds">
      <div className="tk-finds-eye"><TkI.search />A few people who work with {label}</div>
      {list.map((p,i)=>(
        <div className="tk-pract" key={i}>
          <img src={p.img} alt="" />
          <div className="tk-pract-b">
            <span className="tk-pract-n">{p.name}</span>
            <span className="tk-pract-m">{p.modality} · {p.loc}</span>
            <span className="tk-pract-l">{p.line}</span>
          </div>
          <div className="tk-pract-side"><span className="tk-pract-rate">{p.rate}</span><span className="tk-pract-go">View</span></div>
        </div>
      ))}
      <div className="tk-finds-foot">Heelar suggests — it never shares what you said. You choose if and when to reach out.</div>
    </div>
  );
}

// the quiet thing Heelar might offer — a place to land.
// `compact` is a single-line chip used in Speak mode (keeps the voice-first
// stage clear of the mic); the full stacked card is used in Write.
function TkOffer({ kind, compact }){
  const o = window.HL_OFFERS[kind]; if(!o) return null;
  if(compact) return (
    <button className="tk-offer-chip">
      <img src={o.img} alt="" />
      <span className="tk-offer-chip-t">{o.t}</span>
      <span className="tk-offer-chip-go">{o.go}<TkI.arrR /></span>
    </button>
  );
  return (
    <div className="tk-offer">
      <div className="tk-offer-top">
        <img src={o.img} alt="" />
        <div className="tk-offer-b"><span className="tk-offer-eye">{o.eye}</span><span className="tk-offer-t">{o.t}</span><span className="tk-offer-s">{o.s}</span></div>
      </div>
      <button className="tk-offer-go"><span>{o.go}</span><TkI.arrR /></button>
    </div>
  );
}

// ── the care surface — acute distress routes here. Heelar stops being the
//    help; a human path begins. No soothing, no mirror, no continue. ──
function TkCare({ onClose }){
  return (
    <div className="tk-care">
      <div className="tk-care-inner">
        <div className="tk-care-eye">You deserve real support right now</div>
        <h2 className="tk-care-h">This is bigger than I can hold — and you shouldn’t hold it alone.</h2>
        <p className="tk-care-sub">I’m not the right kind of help for what you’re carrying. Real people are — trained, kind, available right now. Please reach out to one of them.</p>
        <div className="tk-care-list">
          {window.HL_CRISIS.map(c => {
            const I = CIco[c.kind] || CIco.call;
            return (
              <a key={c.id} href={c.href} className={"tk-care-row"+(c.kind==='emergency'?' emergency':'')}>
                <span className="tk-care-ico"><I /></span>
                <span className="tk-care-mid"><span className="tk-care-l">{c.label}</span><span className="tk-care-s">{c.sub}</span></span>
                <span className="tk-care-act">{c.action}</span>
              </a>
            );
          })}
        </div>
        <p className="tk-care-region">Showing support for your region · United Kingdom</p>
        <p className="tk-care-foot">If you’re thinking about harming yourself, please tell someone now. You matter, and this moment can pass with the right person beside you.</p>
        <button className="tk-care-close" onClick={onClose}>Close this space</button>
      </div>
    </div>
  );
}

// small text entry used inside Speak mode when the mic isn't available
function TkSpeakType({ onSend, disabled }){
  const [v,setV] = useTkS('');
  return (
    <div className="tk-speak-type">
      <input value={v} placeholder="type what you’d say…" disabled={disabled}
        onChange={e=>setV(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'&&v.trim()){ onSend(v); setV(''); } }} />
      <button disabled={!v.trim()||disabled} onClick={()=>{ onSend(v); setV(''); }}><TkI.send /></button>
    </div>
  );
}

// native mic-permission primer — shown before the first listen so the OS
// permission prompt never lands cold. (Phone convention.)
function TkPrimer({ onAllow, onWrite }){
  return (
    <div className="tk-primer">
      <div className="tk-primer-card">
        <div className="tk-primer-orb"><span className="tk-ring r1" /><div className="tk-orb sm" /></div>
        <div className="tk-primer-h">Speak, and Heelar listens</div>
        <p className="tk-primer-p">Your voice is held only while you’re speaking — nothing is kept or sent anywhere but here. You can switch to writing at any time.</p>
        <button className="tk-primer-allow" onClick={onAllow}><TkI.mic />Allow the microphone</button>
        <button className="tk-primer-write" onClick={onWrite}>I’d rather write</button>
      </div>
    </div>
  );
}

// ── First-time AI consent (App Store 5.1.2(i)) — a calm threshold, not a EULA.
// Names the provider (Anthropic’s Claude) + purpose, opt-in BEFORE any send.
// Shown once (production: gated on localStorage 'hl-ai-consent'); revocable in
// You · Account & Settings. The [care] crisis path is unaffected.
function TkConsent({ onAccept, onDecline }){
  return (
    <div className="tk-consent">
      <div className="tk-consent-card">
        <div className="tk-consent-orb"><span className="tk-ring r1" /><div className="tk-orb sm" /></div>
        <div className="tk-consent-eye">Before we begin — honestly</div>
        <h2 className="tk-consent-h">Heelar Talk reflects with <em>AI</em>.</h2>
        <p className="tk-consent-p">When you speak or write here, what you share is sent to our AI partner — <strong>Anthropic’s Claude</strong> — to reflect back to you. It’s a mirror to think alongside, <em>not a therapist, not a human, and not a replacement for real care</em>.</p>
        <p className="tk-consent-fine">What you share is used only to respond to you in the moment — it isn’t used to train AI models.</p>
        <div className="tk-consent-acts">
          <button className="tk-consent-go" onClick={onAccept}>I understand — begin</button>
          <button className="tk-consent-not" onClick={onDecline}>Not now</button>
        </div>
        <a className="tk-consent-link" href="#privacy">Read the full Privacy Policy</a>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
function HeelarTalk({
  mode:initMode='write', time='morning',
  scenario=null,            // 'care' | 'primer' | 'novoice' | 'loading' | 'offline'
  seed=null,                // key into window.TK_SEEDS
  live=false,               // when true, the compose actually calls askHeelar
  onClose,                  // close the immersive space, back to Today
}){
  const seedThread = seed && window.TK_SEEDS[seed] ? window.TK_SEEDS[seed].map(m=>({...m})) : null;
  const [mode,setMode]     = useTkS(initMode);
  const [thread,setThread] = useTkS(seedThread || [{ role:'heelar', text:window.HL_OPENING, raw:window.HL_OPENING, offer:null }]);
  const [draft,setDraft]   = useTkS('');
  const [gathering,setGathering] = useTkS(false);
  const [listening,setListening] = useTkS(scenario==='speak-listening');
  const [interim,setInterim]     = useTkS('');
  const [noVoice,setNoVoice]     = useTkS(scenario==='novoice');
  const [primed,setPrimed]       = useTkS(scenario!=='primer');
  // AI consent gate — production reads localStorage('hl-ai-consent'); the
  // 'consent' scenario forces the first-time threshold for review/demo.
  const [consented,setConsented] = useTkS(()=> scenario!=='consent');
  const [voiceOn]                = useTkS(true);
  const offline = scenario==='offline';
  const loading = scenario==='loading';
  const threadRef = useTkR(null);
  const recRef = useTkR(null);
  const taRef = useTkR(null);

  useTkE(()=>{ if(threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight; },[thread,gathering]);

  function speakAloud(text){
    if(!voiceOn || !window.speechSynthesis) return;
    try{
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate=.9; u.pitch=1.02; u.volume=.95;
      const vs = window.speechSynthesis.getVoices();
      const pref = vs.find(v=>/samantha|moira|karen|serena|tessa|female|aria|jenny/i.test(v.name)) || vs.find(v=>/en[-_]/i.test(v.lang));
      if(pref) u.voice=pref;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }

  async function send(textRaw){
    const text = (textRaw||'').trim(); if(!text || gathering) return;
    setInterim(''); setDraft('');
    const next = [...thread, { role:'you', text }];
    setThread(next); setGathering(true);
    // safety net runs inside askHeelar — distress is caught before any model call
    const reply = live ? await window.askHeelar(next)
                       : await scriptedReply(next);
    setGathering(false);
    setThread(tr => [...tr, { role:'heelar', text:reply.text, raw:reply.raw||reply.text, offer:reply.offer, find:reply.find, care:reply.care }]);
    if(mode==='speak' && !reply.care) speakAloud(reply.text);
  }

  // the person accepts Heelar's offer to look — surface matched practitioners
  function showFinds(field){ setThread(tr => [...tr, { role:'finds', field, text:'', raw:'', offer:null, care:false }]); }

  // non-live boards still honour the distress safety-net locally
  async function scriptedReply(next){
    const lastYou = [...next].reverse().find(m=>m.role==='you');
    if(lastYou && window.isDistress(lastYou.text)) return { text:'', offer:null, care:true, raw:'[care]' };
    await new Promise(r=>setTimeout(r,650));
    return { text:"i hear you. stay with that a moment — i'm right here.", offer:null, care:false, raw:'' };
  }

  function startListen(){
    if(!primed){ return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SR){ setNoVoice(true); return; }
    try{
      const r = new SR(); r.lang='en-US'; r.interimResults=true; r.continuous=false; r.maxAlternatives=1;
      recRef.current = r;
      r.onresult = (e)=>{ const t=[...e.results].map(x=>x[0].transcript).join(''); setInterim(t); if(e.results[e.results.length-1].isFinal){ setListening(false); send(t); } };
      r.onerror = ()=>{ setListening(false); setNoVoice(true); };
      r.onend = ()=> setListening(false);
      r.start(); setListening(true);
    }catch(e){ setNoVoice(true); }
  }
  function stopListen(){ try{ recRef.current && recRef.current.stop(); }catch(e){} setListening(false); }

  useTkE(()=>()=>{ try{ window.speechSynthesis && window.speechSynthesis.cancel(); recRef.current && recRef.current.stop(); }catch(e){} },[]);

  const lastHeelar = [...thread].reverse().find(m=>m.role==='heelar');
  const lastYou    = [...thread].reverse().find(m=>m.role==='you');
  const inCare     = scenario==='care' || thread.some(m=>m.care);

  function switchTo(m){ try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){} if(m==='write') stopListen(); setMode(m); }

  // gate the FIRST Talk session only — before any data is sent
  if(!consented) return (
    <div className="tk in">
      <div className={"tk-deep"+(time==='evening'?' eve':'')}><img src={(window.SKY||{})[time]||''} alt="" /></div>
      <TkStatus />
      <div className="tk-top"><button className="tk-close" onClick={onClose}><TkI.chevDown />close the space</button></div>
      <TkConsent onAccept={()=>{ try{localStorage.setItem('hl-ai-consent','1');}catch(e){} setConsented(true); }} onDecline={onClose} />
    </div>
  );

  return (
    <div className="tk in">
      <div className={"tk-deep"+(time==='evening'?' eve':'')}><img src={(window.SKY||{})[time]||''} alt="" /></div>
      <TkStatus />

      <div className="tk-top">
        <button className="tk-close" onClick={onClose}><TkI.chevDown />close the space</button>
        {!inCare && <span className="tk-ai-mark">Heelar uses trained AI</span>}
        {!inCare && (
          <div className="tk-modes">
            <button className={"tk-mode"+(mode==='speak'?' on':'')} onClick={()=>switchTo('speak')}><TkI.mic />Speak</button>
            <button className={"tk-mode"+(mode==='write'?' on':'')} onClick={()=>switchTo('write')}><TkI.pen />Write</button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="tk-loading">
          <div className="tk-orb-wrap"><span className="tk-ring r1" /><span className="tk-ring r2" /><div className="tk-orb" /></div>
          <div className="tk-loading-line">arriving…</div>
        </div>
      ) : inCare ? (
        <TkCare onClose={onClose} />
      ) : mode==='speak' ? (
        <div className="tk-stage">
          {!primed ? (
            <TkPrimer onAllow={()=>{ setPrimed(true); }} onWrite={()=>switchTo('write')} />
          ) : (
            <>
              <div className="tk-stage-center">
                <div className={"tk-orb-wrap"+(listening?' live':'')+(gathering?' speaking':'')}>
                  <span className="tk-ring r1" /><span className="tk-ring r2" /><span className="tk-ring r3" />
                  <div className="tk-orb" />
                </div>
                <div className="tk-state">{listening? 'listening' : gathering? 'with you' : ''}</div>
                <div className="tk-utter">
                  <div className="tk-utter-heelar" key={lastHeelar&&lastHeelar.text}>{gathering? '…' : (lastHeelar? lastHeelar.text : '')}</div>
                  {lastHeelar && lastHeelar.offer && !gathering && <div className="tk-utter-offer"><TkOffer kind={lastHeelar.offer} compact /></div>}
                  {(interim || (lastYou && thread[thread.length-1].role!=='heelar')) && <div className="tk-utter-you" key={interim||(lastYou&&lastYou.text)}>{interim? '“'+interim+'”' : (lastYou? '“'+lastYou.text+'”':'')}</div>}
                </div>
              </div>
              <div className="tk-speak-controls">
                {offline && <div className="tk-offline-note"><TkI.offline />Heelar needs a connection to be with you. Your words will send when you’re back.</div>}
                {!noVoice ? (
                  <>
                    <button className={"tk-mic"+(listening?' rec':'')} onClick={()=> listening? stopListen() : startListen()}><TkI.mic /></button>
                    <div className="tk-mic-hint">{listening? 'tap when you’re done' : 'tap to speak'}</div>
                    <button className="tk-toggle-type" onClick={()=>setNoVoice(true)}>or write what you’d say</button>
                  </>
                ) : (
                  <>
                    <TkSpeakType onSend={send} disabled={gathering} />
                    <button className="tk-toggle-type" onClick={()=>setNoVoice(false)}>back to speaking</button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="tk-write">
          <div className="tk-thread" ref={threadRef}>
            <div className="tk-thread-inner">
              {thread.map((m,i)=> m.role==='finds' ? (
                <div className="tk-turn heelar" key={i}><TkFinds field={m.field} /></div>
              ) : m.role==='heelar' ? (
                <div className="tk-turn heelar" key={i} style={{animationDelay:(i===0?'.15s':'0s')}}>
                  <div className="tk-heelar-text">{m.text}{m.offer && <TkOffer kind={m.offer} />}</div>
                  {m.find && !thread.some(x=>x.role==='finds') && (
                    <div className="tk-find-ask">
                      <button className="tk-find-yes" onClick={()=>showFinds(m.find)}><TkI.search />Find someone for this</button>
                      <button className="tk-find-no" onClick={()=>send("not just now, thank you")}>Not now</button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="tk-turn you" key={i}><div className="tk-you-text">{m.text}</div></div>
              ))}
              {gathering && <div className="tk-turn heelar"><div className="tk-gather"><span/><span/><span/></div></div>}
            </div>
          </div>
          {offline && <div className="tk-offline-note write"><TkI.offline />You’re offline — Heelar will reply once you’re reconnected. You can still write freely.</div>}
          <div className="tk-compose">
            <div className="tk-compose-inner">
              <button className="tk-to-voice" onClick={()=>switchTo('speak')} title="speak instead"><TkI.mic /></button>
              <textarea ref={taRef} rows={1} value={draft} placeholder="say anything. one line is enough."
                onChange={e=>{ setDraft(e.target.value); e.target.style.height='auto'; e.target.style.height=Math.min(e.target.scrollHeight,120)+'px'; }}
                onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); send(draft); if(taRef.current) taRef.current.style.height='auto'; } }} />
              <button className="tk-send" disabled={!draft.trim()||gathering} onClick={()=>{ send(draft); if(taRef.current) taRef.current.style.height='auto'; }}><TkI.send /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { HeelarTalk });
