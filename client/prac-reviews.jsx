/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Practitioner · REVIEWS. Read · reply (once, warm) · moderate
// (flag/hide only for inappropriate — never bury honest criticism).
// Calm aggregate, never a scoreboard. Pairs with the client review flow.
//   <PracReviews viewport tab state open dark />
// ════════════════════════════════════════════════════════════
const { useState: useRw } = React;
const WV = {
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7z"/></svg>,
  reply:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 17l-5-5 5-5"/><path d="M4 12h11a5 5 0 015 5v1"/></svg>,
  flag:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>,
  eyeoff:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9.9 5.1A9 9 0 0112 5c7 0 11 7 11 7a16 16 0 01-3.2 4M6.6 6.6A16 16 0 001 12s4 7 11 7a9 9 0 004.5-1.2M3 3l18 18M9.5 9.5a3 3 0 004 4"/></svg>,
  eye:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>,
  msg:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 5.6a5 5 0 00-7-.2L12 7l-1.8-1.6a5 5 0 00-7 7.2L12 21l8.8-8.4a5 5 0 000-7z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
};
function Stars5({ n, size }){ return <span className="rv2-c-stars" style={size?{}:null}>{[1,2,3,4,5].map(i=><WV.star key={i} style={{width:size||15,height:size||15,opacity:i<=n?1:.2}} />)}</span>; }

function ReviewCard({ R, isWeb }){
  const A = window.RV_ACCENT, TL = window.RV_TLABEL;
  const accent = A[R.type]||'var(--royale-green)';
  const first = R.who.split(' ')[0];
  const [reply,setReply]=useRw(R.reply);
  const [composing,setComposing]=useRw(false);
  const [draft,setDraft]=useRw('');
  const [moderate,setModerate]=useRw(null); // null | 'flag' | 'hide'
  const [hidden,setHidden]=useRw(R.status==='hidden');
  const send=()=>{ const v=draft.trim(); if(!v)return; setReply({when:'Just now',t:v}); setComposing(false); setDraft(''); };

  if(R.status==='flagged') return (
    <div className="rv2-card">
      <div className="rv2-flagbar"><WV.flag /><div className="rv2-flagbar-t"><strong>Flagged to Heelar · {R.flagged}</strong><br/>Hidden from your profile while our team reviews it. You don’t need to do anything.</div></div>
      <div className="rv2-c-top"><img className="rv2-c-av" src={R.av} alt="" /><div className="rv2-c-id"><div className="rv2-c-who">{R.who}</div><div className="rv2-c-about" style={{color:accent}}><span className="dot" style={{background:accent}} />{TL[R.type]} · {R.about}</div></div></div>
      <div className="rv2-c-title" style={{color:'var(--fg-4)',fontStyle:'italic',fontFamily:'var(--font-heart)',fontWeight:400}}>{R.title}</div>
    </div>
  );
  if(hidden) return (
    <div className="rv2-card hidden">
      <div className="rv2-flagbar hidden"><WV.eyeoff /><div className="rv2-flagbar-t"><strong>Hidden · {R.hidden}</strong><br/>Not shown on your profile — <strong>it still counts in your rating</strong>. <button className="rv2-reply-edit" style={{marginLeft:0,color:'var(--royale-green)'}} onClick={()=>setHidden(false)}>Restore it</button></div></div>
    </div>
  );

  return (
    <div className="rv2-card">
      <div className="rv2-c-top">
        <img className="rv2-c-av" src={R.av} alt="" />
        <div className="rv2-c-id"><div className="rv2-c-who">{R.who}</div><div className="rv2-c-about" style={{color:accent}}><span className="dot" style={{background:accent}} />{TL[R.type]} · {R.about}</div><div className="rv2-c-when">{R.when}</div></div>
        <Stars5 n={R.rating} />
      </div>
      <div className="rv2-c-title">{R.title}</div>
      <div className="rv2-c-body">{R.body}</div>
      <div className="rv2-c-aspects">{Object.entries(R.aspects).map(([k,v])=>(<span className={"rv2-asp-chip"+(v<=3?' low':'')} key={k}>{k} <b>{v.toFixed?v.toFixed(1):v}</b></span>))}</div>

      {R.fairCritical && !reply && !composing && <div className="rv2-fairnote"><WV.heart /><span>Honest, fair feedback. A graceful reply — thanking {first}, owning what’s true — serves you far better than hiding it. Critical reviews aren’t for hiding.</span></div>}

      {reply ? (
        <div className="rv2-reply">
          <div className="rv2-reply-top"><img className="rv2-reply-av" src="https://i.pravatar.cc/64?img=12" alt="" /><span className="rv2-reply-who">You <em>replied</em> · {reply.when}</span><button className="rv2-reply-edit" onClick={()=>{ setDraft(reply.t); setComposing(true); setReply(null); }}>Edit</button></div>
          <div className="rv2-reply-body">{reply.t}</div>
        </div>
      ) : composing ? (
        <div className="rv2-compose">
          <textarea className="rv2-compose-field" autoFocus value={draft} onChange={e=>setDraft(e.target.value)} placeholder={`A warm word back to ${first}…`} />
          <div className="rv2-compose-hint">One reply, in your own voice — gratitude or care, never spin. Visible on your profile beneath their words.</div>
          <div className="rv2-compose-foot"><button className="rv2-act ghost" onClick={()=>setComposing(false)}>Cancel</button><button className="rv2-act primary" onClick={send}><WV.reply />Reply to {first}</button></div>
        </div>
      ) : moderate ? (
        <div className="rv2-compose">
          <div className="rv2-guide">{moderate==='hide'
            ? <><strong>Hiding is for content that breaks the guidelines</strong> — abuse, privacy breaches, off-topic — not honest feedback you’d rather not see. A fair critical review is best met with a reply.</>
            : <><strong>Flagging sends it to Heelar</strong> for genuinely inappropriate content (abuse, a privacy breach, spam). We’ll review it — honest criticism isn’t flaggable.</>}</div>
          {moderate==='hide' && (
            <div className="rv2-hideprice">
              <div className="rv2-hideprice-eye">What hiding actually does</div>
              <ul>
                <li>Hidden from your profile.</li>
                <li><strong>It still counts in your rating.</strong></li>
                <li>Heelar reviews hiding patterns.</li>
              </ul>
            </div>
          )}
          <textarea className="rv2-compose-field" style={{minHeight:54,fontStyle:'normal',fontFamily:'var(--font-body)'}} placeholder={moderate==='hide'?'Why does this break the guidelines?':'What’s inappropriate here?'} />
          <div className="rv2-compose-foot"><button className="rv2-act ghost" onClick={()=>setModerate(null)}>Cancel</button><button className="rv2-act" style={{background:'var(--amber)',color:'#fff'}} onClick={()=>{ if(moderate==='hide')setHidden(true); setModerate(null); }}>{moderate==='hide'?'Hide — it still counts in your rating':'Flag to Heelar'}</button></div>
        </div>
      ) : (
        <div className="rv2-c-actions">
          <button className="rv2-act primary" onClick={()=>setComposing(true)}><WV.reply />Reply</button>
          <button className="rv2-act ghost" onClick={()=>{}}><WV.msg />Message {first}</button>
          <span style={{flex:1}} />
          <button className="rv2-act quiet" onClick={()=>setModerate('flag')}><WV.flag />Flag</button>
          <button className="rv2-act quiet" onClick={()=>setModerate('hide')}><WV.eyeoff />Hide</button>
        </div>
      )}
    </div>
  );
}

function PracReviews({ viewport='web', tab='all', state='ready', dark=false }){
  const isWeb = viewport==='web';
  const [tb,setTb]=useRw(tab);
  const [byType,setByType]=useRw('all');
  const [byRating,setByRating]=useRw(0);
  const AG = window.RV_AGG, CO = window.RV_COUNTS;
  let list = window.RV_REVIEWS;
  if(tb==='all') list = list.filter(r=>!r.status);
  else if(tb==='needsreply') list = list.filter(r=>!r.reply && !r.status);
  else if(tb==='flagged') list = list.filter(r=>r.status==='flagged');
  else if(tb==='hidden') list = list.filter(r=>r.status==='hidden');
  if(byType!=='all') list = list.filter(r=>r.type===byType);
  if(byRating>0) list = list.filter(r=>r.rating===byRating);
  const types = [...new Set(window.RV_REVIEWS.filter(r=>!r.status).map(r=>r.type))];

  const Agg = () => { const maxN = Math.max(...AG.dist.map(d=>d.n));
    return (
    <div className="rv2-agg">
      <div className="rv2-agg-overall"><div className="rv2-agg-num">{AG.overall}</div><div><Stars5 n={5} size={14} /><div className="rv2-agg-total">{AG.total} reflections</div></div></div>
      <div className="rv2-agg-dist">{AG.dist.map(d=>(<div className="rv2-dist-row" key={d.s} onClick={()=>setByRating(byRating===d.s?0:d.s)} style={{cursor:'pointer',opacity:byRating&&byRating!==d.s?.5:1}}><span className="rv2-dist-s">{d.s}<WV.star /></span><div className="rv2-dist-track"><div className="rv2-dist-fill" style={{width:`${maxN?d.n/maxN*100:0}%`}} /></div><span className="rv2-dist-n">{d.n}</span></div>))}</div>
      <div className="rv2-agg-aspects">{AG.aspects.map(a=>(<div className="rv2-asp" key={a.k}><span className="rv2-asp-k">{a.k}</span><div className="rv2-asp-track"><div className="rv2-asp-fill" style={{width:`${a.v/5*100}%`}} /></div><span className="rv2-asp-v">{a.v.toFixed(1)}</span></div>))}</div>
    </div>
  ); };

  return (
    <div className={"rv2 "+(isWeb?'web':'mobile')+(dark?' dark':'')}>
      <div className="rv2-wrap">
        <div className="rv2-head">
          <div className="rv2-eye"><span className="dot" />Your studio</div>
          <h1 className="rv2-h">What people <em>say</em></h1>
          <p className="rv2-sub">Honest reflections on the work you’ve held — read them, reply with care.</p>
        </div>
        {state==='empty' ? (
          <div className="rv2-empty"><div className="rv2-empty-star"><window.NorthStar outer="var(--royale-green)" cut="var(--bg-surface)" /></div><div className="rv2-empty-h">No reviews yet</div><div className="rv2-empty-p">They’ll appear here as people reflect on your work — in their own time, in their own words. Nothing to chase.</div></div>
        ) : (<>
          <Agg />
          <div className="rv2-filter">
            {[['all','All',CO.all],['needsreply','Needs reply',CO.needsreply],['flagged','Flagged',CO.flagged],['hidden','Hidden',CO.hidden]].map(([k,l,n])=>(
              <button key={k} className={(k==='needsreply'?'needs ':'')+(tb===k?'on':'')} onClick={()=>setTb(k)}>{l}{n>0 && <span className="n">{n}</span>}</button>
            ))}
          </div>
          {tb!=='flagged' && tb!=='hidden' && (
            <div className="rv2-subfilter">
              <button className={byType==='all'&&!byRating?'on':''} onClick={()=>{setByType('all');setByRating(0);}}>Everything</button>
              {types.map(ty=>(<button key={ty} className={byType===ty?'on':''} onClick={()=>setByType(byType===ty?'all':ty)} style={byType===ty?{color:window.RV_ACCENT[ty]}:null}>{window.RV_TLABEL[ty]}</button>))}
              {byRating>0 && <button className="on" onClick={()=>setByRating(0)} style={{color:'var(--royale-green)'}}>{byRating}★ ×</button>}
            </div>
          )}
          {tb==='needsreply' && list.length>0 && <div className="rv2-guide" style={{marginTop:-4}}>A few people are waiting to hear back. No rush — a word when you’re ready.</div>}
          {state==='loading' ? (
            <div className="rv2-list">{[0,1,2].map(i=><div className="pc-skel" key={i} style={{flexDirection:'column',alignItems:'stretch',padding:18}}><div style={{display:'flex',gap:13}}><div className="pc-skel-c" /><div style={{flex:1}}><div className="pc-skel-l" style={{width:'40%'}} /><div className="pc-skel-l" style={{width:'30%',marginTop:8}} /></div></div><div className="pc-skel-l" style={{width:'80%',marginTop:14}} /><div className="pc-skel-l" style={{width:'95%',marginTop:8}} /></div>)}</div>
          ) : list.length===0 ? (
            <div className="rv2-empty"><div className="rv2-empty-h">{tb==='needsreply'?'You’re all caught up':tb==='flagged'?'Nothing flagged':tb==='hidden'?'Nothing hidden':'Nothing here'}</div><div className="rv2-empty-p">{tb==='needsreply'?'Every reflection has a reply. Beautifully tended.':'Nothing in this view.'}</div></div>
          ) : (
            <div className="rv2-list">{list.map(R=><ReviewCard key={R.id} R={R} isWeb={isWeb} />)}</div>
          )}
        </>)}
      </div>
    </div>
  );
}
window.PracReviews = PracReviews;
