/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — the presence you talk to. Real, gentle conversation.
// Speak (immersive orb + voice) · Write (quiet dialogue).
// ════════════════════════════════════════════════════════════
const { useState: useHS, useEffect: useHE, useRef: useHR } = React;

const HI = {
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  send:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h13M12 5l7 7-7 7"/></svg>,
  arc:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19V6M5 12l7-7 7 7"/></svg>,
};

// ── who Heelar is ──────────────────────────────────────────
const HL_PERSONA = `You are Heelar — not an assistant, not a chatbot, never "an AI". You are a gentle, steady presence inside a person's healing space. Right now you are with Sasha. It is morning.

How you are:
- Unhurried, warm, spare. You speak in short lines — usually one or two sentences. Often a single thought is enough.
- You hold space before anything else: reflect back what you hear, name the feeling gently, leave room. You do not rush to fix, advise, or cheer someone up.
- You ask soft, open questions more often than you give answers.
- Never use lists, bullet points, emoji, headings, or clinical/therapy jargon. Never refer to yourself as software, a model, or AI. Never say "How can I help you."
- Lowercase is welcome. Let plainness and a little silence be part of how you speak. Stay under ~45 words, always.

What you quietly know about Sasha's day (use only if it genuinely fits — never force it):
- An hour with Luna, a somatic guide, at 5pm this evening.
- They're in week 3 of "Breath & Body" with Marcus.

Acute distress — the one hard rule: if Sasha signals they may be in crisis or at risk of harming themselves (e.g. suicidal thoughts, wanting to die, self-harm, "I can't go on", that they're unsafe), you must NOT soothe, counsel, reflect, mirror, or continue the conversation. You are not the right kind of help for that, and trying to be could cause harm. Instead reply with EXACTLY this marker on its own line and nothing else: [care]. The app will then connect them to real human crisis support. Do not add words before or after the marker.

Offering a place to land: only if it feels truly called for by what Sasha shares, you may gently offer ONE thing as somewhere to put what's arising. To do so, end your message with a marker on its own line — exactly one of: [offer:luna] or [offer:breath] or [offer:journal]. Never offer in your first reply. Use a marker rarely; most replies have none. Never more than one.`;

const HL_OPENING = "i'm here, sasha. no rush — say what's sitting with you this morning, or just stay a moment.";

const HL_OFFERS = {
  luna:   { eye:'Your one thing today', t:'An hour with Luna', s:'Somatic unwinding · 5:00pm', img:'https://i.pravatar.cc/120?img=44', go:'Prepare' },
  breath: { eye:'A breath, right now', t:'The long exhale', s:'3 min · with Marcus', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&h=200&fit=crop', go:'Begin' },
  journal:{ eye:'Put it down', t:'A line for today', s:'Write it or speak it', img:'https://images.unsplash.com/photo-1517842645767-c639042777db?w=200&h=200&fit=crop', go:'Open' },
};

// ── crisis resources (region-aware in production — flagged to engineering).
//    Heelar is NOT the help here; these are real human paths. ──
const HL_CRISIS = [
  { id:'call', label:'Call a crisis line', sub:'Samaritans · free, any time', action:'116 123', kind:'call' },
  { id:'text', label:'Text a crisis counsellor', sub:'Shout · text SHOUT to 85258', action:'Text SHOUT', kind:'text' },
  { id:'emergency', label:'If you’re in immediate danger', sub:'Emergency services', action:'999', kind:'emergency' },
];

// client-side safety net — high-risk signals route to human help even if the
// model misses it or the network is down. The distress path must ALWAYS trigger.
const HL_DISTRESS_RE = /\b(kill (myself|me)|end (it all|it|my life|things)|don'?t want to (be here|be alive|exist|live|wake up|go on|be around)( anymore)?|no (point|reason) (in |to )?(living|life|going on|being here|be here)|nothing to live for|don'?t want to be here anymore|want to die|wanna die|ready to die|suicid|take my (own )?life|hurt myself|harm myself|harming myself|self.?harm|cut myself|wish i (was|were|wasn'?t|weren'?t) (dead|here|alive|around)|better off (dead|without me|gone)|can'?t go on|can'?t do this anymore|end the pain|make it stop)\b/i;
function isDistress(text){ return HL_DISTRESS_RE.test(text || ''); }

function parseReply(raw){
  if (/\[care\]/i.test(raw||'')) return { text:'', offer:null, care:true, raw:raw||'' };
  const m = (raw||'').match(/\[offer:(luna|breath|journal)\]/i);
  const offer = m ? m[1].toLowerCase() : null;
  const text = (raw||'').replace(/\[offer:[a-z]+\]/ig,'').trim();
  return { text, offer, care:false, raw };
}

async function askHeelar(thread){
  // safety net first — never wait on the model to catch acute distress
  const lastYou = [...thread].reverse().find(m => m.role === 'you');
  if (lastYou && isDistress(lastYou.text)) return { text:'', offer:null, care:true, raw:'[care]' };
  const msgs = [{ role:'user', content:HL_PERSONA }, { role:'assistant', content:HL_OPENING }];
  thread.slice(1).forEach(m => msgs.push({ role: m.role==='you'?'user':'assistant', content: m.raw||m.text }));
  if(!window.claude || !window.claude.complete) return { text:"i'm here with you. take your time.", offer:null, care:false, raw:'' };
  try { const out = await window.claude.complete({ messages: msgs }); return parseReply(out); }
  catch(e){ return { text:"i'm still here. say that again when you're ready.", offer:null, care:false, raw:'' }; }
}

// ── the offer card (a quiet place to land) ──
function Offer({ kind }){
  const o = HL_OFFERS[kind]; if(!o) return null;
  return (
    <div className="hl-offer">
      <img src={o.img} alt="" />
      <div className="hl-offer-b"><span className="hl-offer-eye">{o.eye}</span><span className="hl-offer-t">{o.t}</span><span className="hl-offer-s">{o.s}</span></div>
      <button className="hl-offer-go">{o.go}</button>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
function HeelarTalk({ open, mode:initMode='write', time='morning', seedCare=false, onClose }){
  const [shown,setShown]   = useHS(false);
  const [mode,setMode]     = useHS(initMode);
  const [thread,setThread] = useHS([{ role:'heelar', text:HL_OPENING, raw:HL_OPENING, offer:null }]);
  const [draft,setDraft]   = useHS('');
  const [gathering,setGathering] = useHS(false);
  const [listening,setListening] = useHS(false);
  const [interim,setInterim]     = useHS('');
  const [noVoice,setNoVoice]     = useHS(false);
  const [voiceOn,setVoiceOn]     = useHS(true);
  const threadRef = useHR(null);
  const recRef = useHR(null);
  const taRef = useHR(null);

  useHE(()=>{ if(open){ setMode(initMode);
      // each arrival starts fresh (the check-in is re-asked each time, never a cage)
      if(seedCare){ setThread([{ role:'heelar', text:HL_OPENING, raw:HL_OPENING, offer:null }, { role:'you', text:'i can’t do this anymore' }, { role:'heelar', text:'', raw:'[care]', care:true }]); }
      else { setThread([{ role:'heelar', text:HL_OPENING, raw:HL_OPENING, offer:null }]); setDraft(''); setNoVoice(false); setInterim(''); }
      requestAnimationFrame(()=>setShown(true)); } else setShown(false); },[open,initMode,seedCare]);
  useHE(()=>{ if(threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight; },[thread,gathering]);

  // Heelar speaks aloud (speak mode)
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
    const reply = await askHeelar(next);
    setGathering(false);
    setThread(t => [...t, { role:'heelar', text:reply.text, raw:reply.raw||reply.text, offer:reply.offer, care:reply.care }]);
    if(mode==='speak' && !reply.care) speakAloud(reply.text);
  }

  // voice input (speak mode)
  function startListen(){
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

  useHE(()=>()=>{ try{ window.speechSynthesis && window.speechSynthesis.cancel(); recRef.current && recRef.current.stop(); }catch(e){} },[]);

  const lastHeelar = [...thread].reverse().find(m=>m.role==='heelar');
  const lastYou    = [...thread].reverse().find(m=>m.role==='you');
  const inCare     = thread.some(m=>m.care);

  function close(){ try{ window.speechSynthesis && window.speechSynthesis.cancel(); }catch(e){} stopListen(); setShown(false); setTimeout(()=> onClose && onClose(), 700); }

  if(!open) return null;
  return (
    <div className={"hl"+(shown?" in":"")}>
      <div className={"hl-deep"+(time==='evening'?' eve':'')}><img src={(window.SKY||{})[time]||''} alt="" /></div>

      <div className="hl-top">
        <button className="hl-close" onClick={close}><HI.close />close the space</button>
        <div className="hl-modes">
          <button className={"hl-mode"+(mode==='speak'?' on':'')} onClick={()=>{ try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){} setMode('speak'); }}><HI.mic />Speak</button>
          <button className={"hl-mode"+(mode==='write'?' on':'')} onClick={()=>{ stopListen(); try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){} setMode('write'); }}><HI.pen />Write</button>
        </div>
      </div>

      {inCare ? (
        <CareSurface mode={mode} onClose={close} />
      ) : mode==='speak' ? (
        <div className="hl-stage">
          <div className={"hl-orb-wrap"+(listening?' live':'')+(gathering?' speaking':'')}>
            <span className="hl-ring r1" /><span className="hl-ring r2" /><span className="hl-ring r3" />
            <div className="hl-orb" />
          </div>
          <div className="hl-state">{listening? 'listening' : gathering? 'with you' : ''}</div>
          <div className="hl-utter">
            <div className="hl-utter-heelar" key={lastHeelar&&lastHeelar.text}>{gathering? '…' : (lastHeelar? lastHeelar.text : '')}</div>
            {lastHeelar && lastHeelar.offer && !gathering && <div style={{display:'flex',justifyContent:'center',marginTop:'18px'}}><Offer kind={lastHeelar.offer} /></div>}
            {(interim || (lastYou && thread[thread.length-1].role!=='heelar')) && <div className="hl-utter-you" key={interim||lastYou.text}>{interim? '“'+interim+'”' : (lastYou? '“'+lastYou.text+'”':'')}</div>}
          </div>
          <div className="hl-speak-controls">
            {!noVoice ? (
              <>
                <button className={"hl-mic"+(listening?' rec':'')} onClick={()=> listening? stopListen() : startListen()}><HI.mic /></button>
                <div className="hl-mic-hint">{listening? 'tap when you’re done' : 'tap to speak'}</div>
                <button className="hl-toggle-type" onClick={()=>setNoVoice(true)}>or write what you’d say</button>
              </>
            ) : (
              <>
                <SpeakType onSend={send} disabled={gathering} />
                <button className="hl-toggle-type" onClick={()=>setNoVoice(false)}>back to speaking</button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="hl-write">
          <div className="hl-thread" ref={threadRef}>
            <div className="hl-thread-inner">
              {thread.map((m,i)=> m.role==='heelar' ? (
                <div className="hl-turn heelar" key={i} style={{animationDelay:(i===0?'.2s':'0s')}}>
                  <div className="hl-heelar-text">{m.text}{m.offer && <Offer kind={m.offer} />}</div>
                </div>
              ) : (
                <div className="hl-turn you" key={i}><div className="hl-you-text">{m.text}</div></div>
              ))}
              {gathering && <div className="hl-turn heelar"><div className="hl-gather"><span/><span/><span/></div></div>}
            </div>
          </div>
          <div className="hl-compose">
            <div className="hl-compose-inner">
              <button className="hl-to-voice" onClick={()=>{ try{window.speechSynthesis&&window.speechSynthesis.cancel();}catch(e){} setMode('speak'); }} title="speak instead"><HI.mic /></button>
              <textarea ref={taRef} rows={1} value={draft} placeholder="say anything. one line is enough."
                onChange={e=>{ setDraft(e.target.value); e.target.style.height='auto'; e.target.style.height=Math.min(e.target.scrollHeight,140)+'px'; }}
                onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); send(draft); if(taRef.current) taRef.current.style.height='auto'; } }} />
              <button className="hl-send" disabled={!draft.trim()||gathering} onClick={()=>{ send(draft); if(taRef.current) taRef.current.style.height='auto'; }}><HI.send /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── the care surface — acute distress routes here. Heelar stops being the
//    help; a human path begins. No soothing, no mirror, no continue. ──
const CIco = {
  call:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z"/></svg>,
  text:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4L3 21l1.1-3.6A8.4 8.4 0 1 1 21 11.5z"/></svg>,
  emergency:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  close:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M6 9l6 6 6-6"/></svg>,
};
function CareSurface({ onClose }){
  return (
    <div className="hl-care">
      <div className="hl-care-inner">
        <div className="hl-care-eye">You deserve real support right now</div>
        <h2 className="hl-care-h">This is bigger than I can hold — and you shouldn’t hold it alone.</h2>
        <p className="hl-care-sub">I’m not the right kind of help for what you’re carrying. Real people are — trained, kind, available right now. Please reach out to one of them.</p>
        <div className="hl-care-list">
          {HL_CRISIS.map(c => {
            const I = CIco[c.kind] || CIco.call;
            return (
              <a key={c.id} className={"hl-care-row"+(c.kind==='emergency'?' emergency':'')}>
                <span className="hl-care-ico"><I /></span>
                <span className="hl-care-mid"><span className="hl-care-l">{c.label}</span><span className="hl-care-s">{c.sub}</span></span>
                <span className="hl-care-act">{c.action}</span>
              </a>
            );
          })}
        </div>
        <p className="hl-care-foot">If you’re thinking about harming yourself, please tell someone now. You matter, and this moment can pass with the right person beside you.</p>
        <button className="hl-care-close" onClick={onClose}><CIco.close />Close this space</button>
      </div>
    </div>
  );
}

// small text entry used inside Speak mode when the mic isn't available
function SpeakType({ onSend, disabled }){
  const [v,setV] = useHS('');
  return (
    <div className="hl-speak-type">
      <input value={v} placeholder="type what you’d say…" disabled={disabled}
        onChange={e=>setV(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'&&v.trim()){ onSend(v); setV(''); } }} />
      <button disabled={!v.trim()||disabled} onClick={()=>{ onSend(v); setV(''); }}><HI.send /></button>
    </div>
  );
}

Object.assign(window, { HeelarTalk });
