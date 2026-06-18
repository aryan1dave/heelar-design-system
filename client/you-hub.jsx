/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — You hub · "the almanac"  (v2)
// Frontispiece + lifetime ledger + asymmetric mosaic of glimpses.
// States: full · brand-new · partial · urgent · loading.
// ════════════════════════════════════════════════════════════

const STAR_PATH = "M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z";

const HIco = {
  starFill: (p={}) => <svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d={STAR_PATH}/></svg>,
  starLine: (p={}) => <svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth="22" {...p}><path d={STAR_PATH}/></svg>,
  cal:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  book:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>,
  users:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2 21c.4-3.6 3.4-6 7-6s6.6 2.4 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M22 19c-.4-2.4-2.2-4-4.5-4"/></svg>,
  heart:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  bag:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 7h14l-1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>,
  gear:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8 2 2 0 1 1-2.8 2.8 1.6 1.6 0 0 0-2.7 1.1 2 2 0 0 1-4 0 1.6 1.6 0 0 0-2.7-1.1 2 2 0 1 1-2.8-2.8A1.6 1.6 0 0 0 2.6 15a2 2 0 0 1 0-4 1.6 1.6 0 0 0 1.1-2.7 2 2 0 1 1 2.8-2.8A1.6 1.6 0 0 0 9 6.6a2 2 0 0 1 4 0 1.6 1.6 0 0 0 2.7 1.1 2 2 0 1 1 2.8 2.8A1.6 1.6 0 0 0 21.4 11a2 2 0 0 1 0 4z"/></svg>,
  arrR:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  play:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  prep:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 11l3 3 8-8"/><path d="M21 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h9"/></svg>,
  verified:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 2l2.4 1.8 3 .2.9 2.9 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.9-3 .2L12 22l-2.4-1.8-3-.2-.9-2.9L3.3 15.3l.9-2.9-.9-2.9 2.4-1.8.9-2.9 3-.2z"/><path d="m9 12 2 2 4-4" stroke="#fff"/></svg>,
  home:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>,
  compass:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10"/></svg>,
  find:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  lotus:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20c-4 0-8-2.5-8-6 1.6.2 3 .8 4 1.6C7.5 11 9 8.5 12 6c3 2.5 4.5 5 4 9.6 1-.8 2.4-1.4 4-1.6 0 3.5-4 6-8 6z"/></svg>,
};

const HN = [ {id:'today',label:'Today'},{id:'discover',label:'Discover'},{id:'practice',label:'Practice'},{id:'find',label:'Find'},{id:'bazaar',label:'Bazaar'} ];
const HNM = [ {id:'today',label:'Today',icon:'home'},{id:'discover',label:'Discover',icon:'compass'},{id:'practice',label:'Practice',icon:'lotus'},{id:'find',label:'Find',icon:'find'},{id:'you',label:'You',icon:'starFill'} ];

function HHeader({ user, isMobile }) {
  if (isMobile) return (
    <div className="yh-mhead">
      <a className="yh-logo"><span className="yh-mark"><HIco.starFill /></span>Heelar</a>
      <button className="yh-av-btn"><img src={user.avatar} alt="" /></button>
    </div>
  );
  return (
    <div className="yh-header">
      <a className="yh-logo"><span className="yh-mark"><HIco.starFill /></span>Heelar</a>
      <nav className="yh-nav">{HN.map(n => <a key={n.id}>{n.label}</a>)}</nav>
      <button className="yh-av-btn"><img src={user.avatar} alt="" /></button>
    </div>
  );
}
function HTabbar() {
  return <div className="yh-tabbar">{HNM.map(n => { const I = HIco[n.icon] || HIco.starFill; return <a key={n.id} className={n.id==='you'?'on':''}><I /><span>{n.label}</span></a>; })}</div>;
}

function Frontispiece({ user, welcomeName }) {
  return (
    <div className="yh-front">
      <div className="yh-front-av"><img src={user.avatar} alt="" /></div>
      <div>
        <div className="yh-front-eye"><span className="yfe-dot" />Your practice</div>
        <div className="yh-front-name">{welcomeName ? <>Welcome, <em>{user.name}</em></> : user.name}</div>
        {!welcomeName && <div className="yh-front-season">Tending the <em>Mind</em> · with you since {user.since}</div>}
        {welcomeName && <div className="yh-front-season">Joined today</div>}
      </div>
      <button className="yh-gear"><HIco.gear /></button>
    </div>
  );
}

function Ledger({ user }) {
  return (
    <div className="yh-ledger">
      {user.ledger.map((l, i) => (
        <div key={i} className="yh-led"><div className="yh-led-n">{l.n}</div><div className="yh-led-l">{l.label}</div></div>
      ))}
    </div>
  );
}

function Ribbon({ data }) {
  return (
    <div className={"yh-ribbon" + (data.kind === 'order' ? ' is-order' : '')}>
      <span className="yh-ribbon-dot" />
      <span className="yh-ribbon-line">{data.line}</span>
      <button className="yh-ribbon-cta">{data.cta}<HIco.arrR /></button>
    </div>
  );
}

function THead({ title, count }) {
  return (
    <div className="yh-thead">
      <span className="yh-ttitle">{title}{count && <span className="yh-tcount" style={{ marginLeft: 10 }}>{count}</span>}</span>
      <span className="yh-tarrow"><HIco.arrR /></span>
    </div>
  );
}

// circular breathing progress ring
function Ring({ pct, cover }) {
  const r = 27, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
  return (
    <div className="yh-ring">
      <svg viewBox="0 0 62 62">
        <circle className="yh-ring-track" cx="31" cy="31" r={r} fill="none" strokeWidth="3" />
        <circle className="yh-ring-fill" cx="31" cy="31" r={r} fill="none" strokeWidth="3" strokeDasharray={c} strokeDashoffset={off} />
      </svg>
      <span className="yh-ring-cover"><img src={cover} alt="" /></span>
    </div>
  );
}

// ─── FEATURE · bookings ───
function FeatureBookings({ d }) {
  return (
    <button className="yh-tile yh-feature">
      <div className="yh-feature-bg"><img src={d.cover} alt="" /></div>
      <div className="yh-feature-top">
        <span className="yh-feature-eye"><span className="yft-dot" />Bookings</span>
        <span className="yh-feature-count">{d.count}</span>
      </div>
      <div className="yh-feature-body">
        <div className="yh-feature-when"><HIco.cal style={{ width: 13, height: 13 }} />Next · {d.next.when}, {d.next.time}</div>
        <div className="yh-feature-title">{d.next.title}</div>
        <span className="yh-feature-prac"><img src={d.next.portrait} alt="" /><span>with {d.next.with}</span></span>
        <div className="yh-feature-then"><span className="yft-dot" />Then <strong>{d.then.title}</strong> · {d.then.when}</div>
      </div>
      <span className="yh-feature-cta"><HIco.prep /></span>
    </button>
  );
}

// ─── the populated landing ───
function YouLanding({ viewport = 'desktop', urgent = null }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <HHeader user={u} isMobile={isMobile} />
      <div className="yh-page">
        <Frontispiece user={u} />
        <Ledger user={u} />
        {urgent && <Ribbon data={urgent} />}
        <div className="yh-mosaic">
          <FeatureBookings d={window.YOU_BOOKINGS} />

          {/* learning */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="My Learning" count={window.YOU_LEARNING.count} />
            <div className="yh-ring-wrap">
              <Ring pct={window.YOU_LEARNING.pct} cover={window.YOU_LEARNING.cover} />
              <div>
                <div className="yh-lrn-title">{window.YOU_LEARNING.title}</div>
                <div className="yh-lrn-next">{window.YOU_LEARNING.next}</div>
                <div className="yh-lrn-pct-txt">{window.YOU_LEARNING.pct}% · keep going</div>
              </div>
            </div>
          </div></button>

          {/* memberships */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="Memberships" count={window.YOU_MEMBERS.count} />
            <div className="yh-mem-title">{window.YOU_MEMBERS.title}</div>
            <div className="yh-mem-meet"><span className="ymm-dot" />{window.YOU_MEMBERS.meets}</div>
            <div className="yh-mem-roster">
              {window.YOU_MEMBERS.roster.map((m,i)=><img key={i} src={m} alt="" />)}
              <span className="ymr-more">+{window.YOU_MEMBERS.more}</span>
            </div>
          </div></button>

          {/* your people — practitioners you follow */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="Your people" count={window.YOU_PEOPLE.count} />
            <div className="yh-mem-roster">
              {window.YOU_PEOPLE.faces.map((m,i)=><img key={i} src={m} alt="" />)}
              <span className="ymr-more">+{window.YOU_PEOPLE.more}</span>
            </div>
            <div className="yh-ppl-names">{window.YOU_PEOPLE.names}</div>
            <div className="yh-ppl-fresh"><span className="yh-ppl-dot" />{window.YOU_PEOPLE.fresh}</div>
          </div></button>

          {/* saved */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="Saved" count={window.YOU_SAVED.count} />
            <div className="yh-saved">
              {window.YOU_SAVED.covers.map((c,i)=><img key={i} src={c} alt="" />)}
              <span className="yh-saved-more">+4</span>
            </div>
          </div></button>

          {/* bazaar orders */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="Bazaar orders" count={window.YOU_ORDERS.count} />
            <div className="yh-order">
              <span className="yh-order-thumb"><img src={window.YOU_ORDERS.cover} alt="" /></span>
              <div>
                <div className="yh-order-name">{window.YOU_ORDERS.product}</div>
                <div className="yh-order-status">{window.YOU_ORDERS.status}</div>
              </div>
            </div>
            <div className="yh-thread">
              <span className="yh-thread-node done" />
              <span className="yh-thread-seg done" />
              <span className="yh-thread-node done" />
              <span className="yh-thread-seg done" />
              <span className="yh-thread-node now" />
              <span className="yh-thread-seg" />
              <span className="yh-thread-node" />
            </div>
          </div></button>

          {/* credentials */}
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="Credentials" count={window.YOU_CREDS.count} />
            <div className="yh-cred">
              <span className="yh-cred-seal"><span className="ycs-star"><HIco.starLine /></span></span>
              <div>
                <div className="yh-cred-title">{window.YOU_CREDS.title}</div>
                <div className="yh-cred-meta">{window.YOU_CREDS.date}<span className="ycm-v"><HIco.verified />verifiable</span></div>
              </div>
            </div>
          </div></button>

          {/* account footer */}
          <button className="yh-tile yh-acct"><div className="yh-tile-pad">
            <span className="yh-acct-ttl"><span className="yh-bico"><HIco.gear /></span>Account &amp; settings</span>
            <div className="yh-acct-chips">
              <span className="yh-acct-chip">Profile</span>
              <span className="yh-acct-chip">Notifications</span>
              <span className="yh-acct-chip">Payment</span>
              <span className="yh-acct-chip">Heelar+</span>
              <span className="yh-acct-chip">Privacy</span>
            </div>
          </div></button>
        </div>
      </div>
      {isMobile && <HTabbar />}
    </div>
  );
}

// ─── brand-new ───
const EMPTY = {
  learning: { icon:'book', title:'My Learning', line:'Courses and journeys you begin will live here.', cta:'Browse courses' },
  memberships: { icon:'users', title:'Memberships', line:'Circles you join will keep their rhythm here.', cta:'See circles' },
  saved: { icon:'heart', title:'Saved', line:'Tap the heart anywhere to keep something.', cta:null },
  people: { icon:'users', title:'Your people', line:'Practitioners you follow gather here — their new work reaches your Today.', cta:'Find someone to sit with' },
  orders: { icon:'bag', title:'Bazaar orders', line:'Tools you order will be tracked here.', cta:'Visit the Bazaar' },
  creds: { icon:'starLine', title:'Credentials', line:'Finish a course to earn your first.', cta:null },
};
function EmptyTile({ k, span }) {
  const e = EMPTY[k]; const I = HIco[e.icon] || HIco.book;
  return (
    <button className={"yh-tile is-empty" + (span ? ' yh-feature' : '')} style={span ? { minHeight: 0, gridRow:'auto', justifyContent:'flex-start' } : null}>
      <div className="yh-tile-pad">
        <span className="yh-empty-ico"><I /></span>
        <span className="yh-ttitle">{e.title}</span>
        <div className="yh-empty-line">{e.line}</div>
        {e.cta && <span className="yh-empty-cta">{e.cta}<HIco.arrR /></span>}
      </div>
    </button>
  );
}
function YouEmpty({ viewport = 'desktop' }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <HHeader user={u} isMobile={isMobile} />
      <div className="yh-page">
        <Frontispiece user={u} welcomeName />
        <div className="yh-welcome">
          <span className="yh-welcome-star"><HIco.starFill /></span>
          <div className="yh-welcome-copy">
            <div className="yh-welcome-eye">Your practice begins</div>
            <h2>This is <em>yours</em> to fill</h2>
            <p>Everything you book, begin, join, save, or earn will gather here — your whole practice, held in one calm place. A gentle first step:</p>
          </div>
          <button className="yh-rec">
            <span className="yh-rec-img"><img src={window.YOU_REC.cover} alt="" />
              <span className="yh-rec-badge">A place to start</span>
            </span>
            <span className="yh-rec-body">
              <span className="yh-rec-kind">{window.YOU_REC.kind}</span>
              <span className="yh-rec-title">{window.YOU_REC.title}</span>
              <span className="yh-rec-prac"><img src={window.YOU_REC.portrait} alt="" />with {window.YOU_REC.with}</span>
              <span className="yh-rec-cta">{window.YOU_REC.meta}<HIco.arrR /></span>
            </span>
          </button>
        </div>
        <div className="yh-mosaic">
          <EmptyTile k="learning" /><EmptyTile k="memberships" /><EmptyTile k="people" /><EmptyTile k="saved" />
          <EmptyTile k="orders" /><EmptyTile k="creds" />
          <button className="yh-tile yh-acct"><div className="yh-tile-pad">
            <span className="yh-acct-ttl"><span className="yh-bico"><HIco.gear /></span>Account &amp; settings</span>
            <div className="yh-acct-chips"><span className="yh-acct-chip">Profile</span><span className="yh-acct-chip">Notifications</span><span className="yh-acct-chip">Payment</span><span className="yh-acct-chip">Privacy</span></div>
          </div></button>
        </div>
      </div>
      {isMobile && <HTabbar />}
    </div>
  );
}

// ─── partially populated ───
function YouPartial({ viewport = 'desktop' }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  const ledger = [ {n:'1',label:'session held'}, {n:'1',label:'course'}, {n:'0',label:'circles'}, {n:'0',label:'credentials'} ];
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <HHeader user={u} isMobile={isMobile} />
      <div className="yh-page">
        <Frontispiece user={u} />
        <div className="yh-ledger">{ledger.map((l,i)=><div key={i} className="yh-led"><div className="yh-led-n">{l.n}</div><div className="yh-led-l">{l.label}</div></div>)}</div>
        <div className="yh-mosaic">
          <FeatureBookings d={{ ...window.YOU_BOOKINGS, count:'1 upcoming · 1 held', then:{ title:'nothing else yet', when:'find your next' } }} />
          <button className="yh-tile"><div className="yh-tile-pad">
            <THead title="My Learning" count="1 in progress" />
            <div className="yh-ring-wrap"><Ring pct={12} cover={window.YOU_LEARNING.cover} /><div><div className="yh-lrn-title">{window.YOU_LEARNING.title}</div><div className="yh-lrn-next">Week 1 · just begun</div><div className="yh-lrn-pct-txt">12% · keep going</div></div></div>
          </div></button>
          <EmptyTile k="memberships" /><EmptyTile k="people" /><EmptyTile k="saved" /><EmptyTile k="orders" /><EmptyTile k="creds" />
          <button className="yh-tile yh-acct"><div className="yh-tile-pad">
            <span className="yh-acct-ttl"><span className="yh-bico"><HIco.gear /></span>Account &amp; settings</span>
            <div className="yh-acct-chips"><span className="yh-acct-chip">Profile</span><span className="yh-acct-chip">Notifications</span><span className="yh-acct-chip">Payment</span><span className="yh-acct-chip">Privacy</span></div>
          </div></button>
        </div>
      </div>
      {isMobile && <HTabbar />}
    </div>
  );
}

// ─── loading ───
function SkTile({ ring }) {
  return (
    <div className="yh-tile is-loading"><div className="yh-tile-pad">
      <div className="yh-thead"><span className="yh-sk yh-sk-line" style={{ width:'40%', marginBottom:0 }} /></div>
      {ring ? (
        <div className="yh-ring-wrap"><span className="yh-sk yh-sk-circle" /><div style={{ flex:1 }}><span className="yh-sk yh-sk-line" style={{ width:'70%' }} /><span className="yh-sk yh-sk-line" style={{ width:'45%' }} /></div></div>
      ) : (
        <div style={{ marginTop:'auto' }}><span className="yh-sk yh-sk-line" style={{ width:'80%' }} /><span className="yh-sk yh-sk-line" style={{ width:'55%' }} /></div>
      )}
    </div></div>
  );
}
function YouLoading({ viewport = 'desktop' }) {
  const isMobile = viewport === 'mobile';
  const u = window.YOU_USER;
  return (
    <div className={"yh-host" + (isMobile ? ' is-mobile' : '')}>
      <div className="yh-ambient" /><div className="yh-wm" />
      <HHeader user={u} isMobile={isMobile} />
      <div className="yh-page">
        <Frontispiece user={u} />
        <div className="yh-ledger">{[0,1,2,3].map(i=><div key={i} className="yh-led"><span className="yh-sk yh-sk-line" style={{ width:34, height:26, margin:'0 auto 8px' }} /><span className="yh-sk yh-sk-line" style={{ width:50, height:9, margin:'0 auto' }} /></div>)}</div>
        <div className="yh-mosaic">
          <div className="yh-tile is-loading yh-feature" style={{ background:'var(--sand-150)' }}><div className="yh-tile-pad" style={{ justifyContent:'flex-end' }}><span className="yh-sk yh-sk-line" style={{ width:'50%', height:16, background:'rgba(255,255,255,.4)' }} /><span className="yh-sk yh-sk-line" style={{ width:'35%', background:'rgba(255,255,255,.4)' }} /></div></div>
          <SkTile ring /><SkTile /><SkTile /><SkTile ring /><SkTile />
        </div>
      </div>
      {isMobile && <HTabbar />}
    </div>
  );
}

Object.assign(window, { YouLanding, YouEmpty, YouPartial, YouLoading });
