/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Leave a review (client CREATE path). One component, two
// containers (mobile sheet / desktop modal), six states. Maps to
// creator.review { rating, body, author, target }. An invitation to
// reflect — the practitioner is the brand, never "rate the platform".
// ════════════════════════════════════════════════════════════
const { useState: useRvS } = React;

const RI = {
  star:(p)=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.4l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 21.4l1.5-6.8L2.2 9.9l6.9-.7L12 2.4z"/></svg>,
  starline:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" {...p}><path d="M12 3.2l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 17.3 6.3 20.6l1.4-6.3-4.8-4.3 6.4-.6L12 3.2z"/></svg>,
  check:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  heart:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>,
  compass:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.5"/><path d="M16.2 7.8l-2 5.4-5.4 2 2-5.4 5.4-2z"/></svg>,
  pen:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  x:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  info:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4M12 8h.01"/></svg>,
  lock:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  eyeoff:(p)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9.9 5.1A9 9 0 0112 5c7 0 11 7 11 7a16 16 0 01-3.2 4M6.6 6.6A16 16 0 001 12s4 7 11 7a9 9 0 004.5-1.2M3 3l18 18M9.5 9.5a3 3 0 004 4"/></svg>,
};

const RV_PRAC = {
  name:'Aaron Okonkwo', first:'Aaron',
  face:'https://i.pravatar.cc/160?img=12',
  title:'Somatic breathwork', kind:'Session · 1:1', when:'Wed 21 May',
};
const RV_WORDS = ['', 'Not for me', 'It was okay', 'Quietly helpful', 'Really landed', 'Deeply held'];
const RV_TAGS = ['Felt safe', 'Truly listened', 'Gentle pace', 'Practical tools', 'Went deeper than I expected', 'I’d return'];
const RV_EXISTING = {
  rating:5,
  body:'I arrived wound tight and left able to breathe all the way down. Aaron never rushed — he noticed the moment my shoulders dropped and just let the quiet do its work. I’ve carried the breath he taught me into hard days since.',
  tags:['Felt safe', 'Truly listened', 'I’d return'],
  when:'24 May 2026',
  reply:'Thank you for trusting the quiet, Sasha. It was a privilege to sit with you — the breath is yours now. Come back any time.',
};

function Stars({ value, onSet, size }) {
  return (
    <div className="rv-stars" role="radiogroup" aria-label="Your rating">
      {[1,2,3,4,5].map(n=>(
        <button key={n} className={"rv-star"+(n<=value?' on':'')} role="radio" aria-checked={n===value}
          aria-label={`${n} star${n>1?'s':''}`} onClick={()=>onSet&&onSet(n)} style={size?{width:size,height:size}:null}>
          <RI.star />
        </button>
      ))}
    </div>
  );
}

function ReviewFlow({ surface='mobile', state='invitation', dark=false }) {
  const [st, setSt] = useRvS(state);
  const [rating, setRating] = useRvS(state==='writing' ? 0 : 5);
  const [body, setBody] = useRvS('');
  const [tags, setTags] = useRvS([]);
  const isDesk = surface==='desktop';
  const toggleTag = (t)=> setTags(p=> p.includes(t) ? p.filter(x=>x!==t) : [...p, t]);
  const close = ()=>{};

  const Header = ({sub}) => (
    <div className="rv-head">
      <img className="rv-face" src={RV_PRAC.face} alt="" />
      <div className="rv-head-tx">
        <div className="rv-head-eye"><span className="rv-tdot" />{RV_PRAC.kind}</div>
        <div className="rv-name">{RV_PRAC.name}</div>
        <div className="rv-meta">{sub || `${RV_PRAC.title} · ${RV_PRAC.when}`}</div>
      </div>
    </div>
  );

  let inner;

  if (st==='invitation') {
    inner = <>
      <Header />
      <div className="rv-body">
        <p className="rv-inv-lead">{RV_PRAC.first} held space for you — <em>how are you carrying it</em>?</p>
        <p className="rv-inv-body">If the hour meant something, a few honest words help the next person find {RV_PRAC.first} — and they’ll mean a great deal to him. Only if you’d like to; there’s no rush.</p>
        <div className="rv-inv-why">
          <div className="rv-inv-chip"><RI.compass /><span>Helps someone searching find the right person</span></div>
          <div className="rv-inv-chip"><RI.heart /><span>{RV_PRAC.first} reads every reflection himself</span></div>
        </div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" onClick={()=>setSt('writing')}><RI.pen />Share a reflection</button>
        <button className="rv-btn ghost" onClick={close}>Maybe later</button>
      </div>
    </>;
  }

  else if (st==='writing') {
    const canSubmit = rating>0;
    inner = <>
      {isDesk && <button className="rv-x" onClick={close} aria-label="Close"><RI.x /></button>}
      <Header sub={`A reflection for ${RV_PRAC.first} · ${RV_PRAC.when}`} />
      <div className="rv-body rv-scroll">
        <div className="rv-rate">
          <div className="rv-rate-q">How did the time feel?</div>
          <Stars value={rating} onSet={setRating} />
          <div className="rv-rate-word">{RV_WORDS[rating] || 'Tap a star — only your honest sense of it'}</div>
        </div>
        <div className="rv-field">
          <div className="rv-field-l">In your words <span className="opt">· optional, but it’s the part that helps</span></div>
          <textarea className="rv-ta" value={body} onChange={e=>setBody(e.target.value)}
            placeholder={`What stayed with you? Even a sentence helps someone decide to begin — and tells ${RV_PRAC.first} what landed.`} />
          <div className="rv-count">{body.length}/600</div>
        </div>
        <div className="rv-tags">
          <div className="rv-tags-l">What resonated <span className="opt">· tap any that fit</span></div>
          <div className="rv-chips">
            {RV_TAGS.map(t=>(
              <button key={t} className={"rv-chip"+(tags.includes(t)?' on':'')} onClick={()=>toggleTag(t)}>
                {tags.includes(t) && <RI.check />}{t}
              </button>
            ))}
          </div>
        </div>
        <div className="rv-editnote"><RI.info />You can edit or remove this anytime — it’s yours.</div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" disabled={!canSubmit} onClick={()=>setSt('submitting')}>
          Share with {RV_PRAC.first}
        </button>
        <button className="rv-btn ghost" onClick={close}>{isDesk?'Cancel':'Not now'}</button>
      </div>
    </>;
  }

  else if (st==='submitting') {
    inner = <>
      {isDesk && <button className="rv-x" aria-label="Close"><RI.x /></button>}
      <div className="rv-load">
        <div className="rv-load-star"><RI.star /></div>
        <div className="rv-load-t">Sharing your reflection…</div>
      </div>
    </>;
  }

  else if (st==='submitted') {
    inner = <>
      {isDesk && <button className="rv-x" onClick={close} aria-label="Close"><RI.x /></button>}
      <div className="rv-done">
        <div className="rv-done-mark"><RI.check /></div>
        <h3 className="rv-done-h">Thank you — this is with <em>{RV_PRAC.first}</em> now.</h3>
        <p className="rv-done-sub">He’ll see your words himself. They’ll also quietly help the next person find their way to him.</p>
        <div className="rv-done-recap">
          <div className="rv-done-recap-stars">{[1,2,3,4,5].map(n=><RI.star key={n} style={n<=5?null:{opacity:.25}} />)}</div>
          <div className="rv-done-recap-quote">“{RV_EXISTING.body.slice(0,96)}…”</div>
        </div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" onClick={close}><RI.check />Done</button>
        <button className="rv-btn ghost" onClick={()=>setSt('reviewed')}>View or edit</button>
      </div>
    </>;
  }

  else if (st==='reviewed') {
    inner = <>
      {isDesk && <button className="rv-x" onClick={close} aria-label="Close"><RI.x /></button>}
      <Header sub={`Your reflection · shared ${RV_EXISTING.when}`} />
      <div className="rv-body rv-scroll">
        <div className="rv-existing">
          <div className="rv-existing-top">
            <div className="rv-existing-stars">{[1,2,3,4,5].map(n=><RI.star key={n} style={n<=RV_EXISTING.rating?null:{opacity:.22}} />)}</div>
            <span className="rv-existing-when">{RV_EXISTING.when}</span>
          </div>
          <p className="rv-existing-quote">“{RV_EXISTING.body}”</p>
          <div className="rv-existing-tags">{RV_EXISTING.tags.map(t=><span key={t} className="rv-existing-tag">{t}</span>)}</div>
          <div className="rv-reply">
            <div className="rv-reply-top"><img className="rv-reply-av" src={RV_PRAC.face} alt="" /><span className="rv-reply-who">{RV_PRAC.first} <em>replied</em></span></div>
            <div className="rv-reply-body">“{RV_EXISTING.reply}”</div>
          </div>
        </div>
        <div className="rv-editnote"><RI.info />Leaving is dignified — you can edit or withdraw this whenever you like.</div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" onClick={()=>setSt('writing')}><RI.pen />Edit reflection</button>
        <button className="rv-btn withdraw" onClick={()=>setSt('withdraw')}>Withdraw</button>
      </div>
    </>;
  }

  else if (st==='hidden') {
    inner = <>
      {isDesk && <button className="rv-x" onClick={close} aria-label="Close"><RI.x /></button>}
      <Header sub={`Your reflection · shared ${RV_EXISTING.when}`} />
      <div className="rv-body rv-scroll">
        <div className="rv-hiddenchip"><RI.eyeoff />Hidden by the practitioner — still counted</div>
        <div className="rv-existing">
          <div className="rv-existing-top">
            <div className="rv-existing-stars">{[1,2,3,4,5].map(n=><RI.star key={n} style={n<=RV_EXISTING.rating?null:{opacity:.22}} />)}</div>
            <span className="rv-existing-when">{RV_EXISTING.when}</span>
          </div>
          <p className="rv-existing-quote">“{RV_EXISTING.body}”</p>
          <div className="rv-existing-tags">{RV_EXISTING.tags.map(t=><span key={t} className="rv-existing-tag">{t}</span>)}</div>
        </div>
        <div className="rv-hiddennote"><RI.info />{RV_PRAC.first} chose not to show this on his profile. Your words are still yours — and your rating still counts toward his overall score. Nothing is erased.</div>
        <div className="rv-editnote"><RI.info />Leaving is dignified — you can edit or withdraw this whenever you like.</div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" onClick={()=>setSt('writing')}><RI.pen />Edit reflection</button>
        <button className="rv-btn withdraw" onClick={()=>setSt('withdraw')}>Withdraw</button>
      </div>
    </>;
  }

  else if (st==='withdraw') {
    inner = <>
      {isDesk && <button className="rv-x" onClick={()=>setSt('reviewed')} aria-label="Close"><RI.x /></button>}
      <Header sub="Withdraw your reflection" />
      <div className="rv-body">
        <div className="rv-withdraw-confirm">
          <h4>Withdraw this reflection?</h4>
          <p>It’ll be removed from {RV_PRAC.first}’s profile and won’t be shown to anyone. You’re always welcome to share another later — no hard feelings either way.</p>
        </div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn withdraw" onClick={()=>setSt('invitation')}>Yes, withdraw it</button>
        <button className="rv-btn ghost" onClick={()=>setSt('reviewed')}>Keep it</button>
      </div>
    </>;
  }

  else if (st==='error') {
    inner = <>
      {isDesk && <button className="rv-x" onClick={close} aria-label="Close"><RI.x /></button>}
      <div className="rv-err">
        <div className="rv-err-mark"><RI.info /></div>
        <h3 className="rv-err-h">We couldn’t share that just now</h3>
        <p className="rv-err-sub">Something on our end got in the way — not you. Give it another try in a moment.</p>
        <div className="rv-err-saved"><RI.check />Your words are safe — nothing was lost.</div>
      </div>
      <div className="rv-foot">
        <button className="rv-btn primary" onClick={()=>setSt('submitting')}>Try again</button>
        <button className="rv-btn ghost" onClick={close}>Not now</button>
      </div>
    </>;
  }

  return (
    <div className={"rv-stage "+surface+(dark?' dark':'')}>
      <div className={"rv-back"+(isDesk?' desk':'')} aria-hidden="true">
        <div className="rv-back-eye">Past · this month</div>
        {[{t:RV_PRAC.title,m:`${RV_PRAC.first} · ${RV_PRAC.when}`},{t:'Therapeutic yoga',m:'Naoko Y. · Tue 13 May'},{t:'New moon circle',m:'Priya S. · Thu 8 May'}].map((r,i)=>(
          <div className="rv-back-row" key={i}>
            <img className="rv-back-thumb" src={`https://images.unsplash.com/photo-${['1518609571773-39b7d303a87b','1575052814086-f385e2e2ad1b','1502810190503-8303352d0dd1'][i]}?w=120&h=120&fit=crop`} alt="" />
            <div><div className="rv-back-tt">{r.t}</div><div className="rv-back-mt">{r.m}</div></div>
          </div>
        ))}
      </div>
      <div className="rv-scrim" />
      <div className="rv" role="dialog" aria-label={`Leave a reflection for ${RV_PRAC.name}`}>
        <div className="rv-grip"><span /></div>
        {inner}
      </div>
    </div>
  );
}

window.ReviewFlow = ReviewFlow;
