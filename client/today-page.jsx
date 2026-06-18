/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today · the screen
// Five layers, top to bottom. Action-forward.
//   1 · Arrival       — salutation + check-in (the spine)
//   2 · The one thing — exactly one hero
//   3 · Where you are — practice in motion (progress, not prose)
//   4 · Reflect       — Journal's front door
//   5 · Wander        — exactly one curated card
// ════════════════════════════════════════════════════════════

const { useState: useTPS } = React;

const T_NAV_ICON = {
  home:    'home',    discover: 'compass',
  content: 'play',    journal:  'book',
  bazaar:  'bag',     users:    'users',
};

// ─── pillar compass — four dots, the active pillar lit ─── //
function PillarCompass({ pillar = 'mind' }) {
  return (
    <span className="a-compass" data-lit={pillar} title={`${pillar} season`}>
      <span className="ac-ring" />
      <span className="ac-pt body" />
      <span className="ac-pt heart" />
      <span className="ac-pt mind" />
      <span className="ac-pt spirit" />
    </span>
  );
}

// ─── desktop header ─── (logo + 5 destinations + tools + avatar)
function TopHeader({ active = 'today', onSearchToggle }) {
  const TIco = window.TIco;
  const items = window.T_NAV;
  return (
    <div className="t-header">
      <a className="t-logo" aria-label="Heelar">
        <span className="t-mark"><TIco.starOutline /></span>
        Heelar
      </a>
      <nav className="t-nav">
        {items.map(it => (
          <a key={it.id} className={it.id === active ? 'on' : ''}>{it.label}</a>
        ))}
      </nav>
      <div className="t-tools">
        <button className="t-tool" aria-label="Search" onClick={onSearchToggle}>
          <TIco.search />
        </button>
        <button className="t-tool" aria-label="Notifications">
          <TIco.bell /><span className="t-ping" />
        </button>
        <button className="t-avatar" aria-label="You">
          <img src={window.SASHA.avatar} alt="You" />
        </button>
      </div>
    </div>
  );
}

// ─── mobile chrome ───
function MobileHead() {
  const TIco = window.TIco;
  return (
    <div className="t-mobile-head">
      <a className="t-logo" aria-label="Heelar">
        <span className="t-mark"><TIco.starOutline /></span>
        Heelar
      </a>
      <div className="t-right">
        <button className="t-tool" aria-label="Search"><TIco.search /></button>
        <button className="t-tool" aria-label="Bazaar"><TIco.bag /></button>
      </div>
    </div>
  );
}

function MobileTabbar({ active = 'today' }) {
  const TIco = window.TIco;
  return (
    <div className="t-tabbar">
      {window.T_NAV_MOBILE.map(it => {
        const Ico = TIco[T_NAV_ICON[it.id] || it.icon] || TIco.home;
        return (
          <a key={it.id} className={it.id === active ? 'on' : ''}>
            <Ico />
            <span>{it.label}</span>
          </a>
        );
      })}
    </div>
  );
}

// ─── search reshape ───
function SearchBar() {
  const TIco = window.TIco;
  return (
    <div className="t-search-bar">
      <div className="t-search-input">
        <TIco.search />
        <input type="text" placeholder="Search Heelar…" defaultValue="long exhale" autoFocus />
      </div>
      <button className="t-search-cancel">Cancel</button>
    </div>
  );
}

// ─── arrival ───
function Arrival({ time, dateLabel }) {
  const { greet, season } = window.TDY_greeting(time);
  return (
    <div className="arrival">
      <div className="a-stamp">
        <span className="a-date"><span className="a-dot" />{dateLabel}</span>
        <PillarCompass pillar="mind" />
      </div>
      <div className="a-greet">{greet}</div>
      <div className="a-season">{season}</div>
    </div>
  );
}

// ─── hero ───
function Hero({ time, state }) {
  const TIco = window.TIco;
  const h = window.TDY_hero(time, state);
  const iconMap = { play: TIco.play, prep: TIco.prep };
  const PrimaryIcon = iconMap[h.primary.icon] || TIco.arrRsm;
  return (
    <div className="hero" data-accent={h.accent}>
      <div className="hero-accent" />
      <div className="hero-inner">
        <div className="hero-portrait">
          <img src={h.portrait} alt="" />
          {h.localTime && (
            <div className="hero-localtime">
              <span className="hl-dot" />
              {h.localTime}
            </div>
          )}
          <div className="hero-portrait-name">
            <span className="hp-name">{h.practitioner.name}</span>
            <span className="hp-modality">{h.practitioner.modality}</span>
          </div>
        </div>
        <div className="hero-body">
          <div>
            <div className="hero-eyebrow">
              <span className="hero-dot" />
              {h.eyebrow}
            </div>
            <h1 className="hero-title">{h.title}</h1>
            <div className="hero-when">
              <span className="hw-time">{h.when.time}</span>
              <span className="hw-rel"><span className="hw-pulse" />{h.when.rel}</span>
              {h.when.aux && <span className="hw-aux">· {h.when.aux}</span>}
            </div>
            <div className="hero-sub">{h.sub}</div>
          </div>
          <div>
            <div className="hero-actions">
              <button className="hero-btn-primary">
                <PrimaryIcon />
                {h.primary.label}
              </button>
              {h.ghost && (
                <button className="hero-btn-ghost">{h.ghost.label}</button>
              )}
              {h.text && (
                <button className="hero-btn-text">{h.text}</button>
              )}
            </div>
            {h.rider && (
              <div className="hero-rider">
                <span className="hr-icon"><TIco.bookmark /></span>
                <span>{h.rider}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── practice rail ───
function PracticeCard({ p }) {
  const TIco = window.TIco;
  const ICON = { course: TIco.book, circle: TIco.users, journey: TIco.path, workshop: TIco.star, session: TIco.clock };
  const Ico = ICON[p.type] || TIco.book;
  return (
    <button className="pc" data-type={p.type}>
      <span className="pc-thumb">
        {p.thumb && <img src={p.thumb} alt="" />}
        <span className="pc-thumb-kind"><Ico /></span>
      </span>
      <span className="pc-body">
        <span className="pc-tag">{p.tag}</span>
        <span className="pc-title">{p.title}</span>
        <span className="pc-by">{p.by}</span>
        {p.step && (
          <span className="pc-prog">
            <span className="pc-prog-bar">
              <span className="pc-prog-fill" style={{ width: `${p.step.pct}%` }} />
            </span>
            <span className="pc-prog-row">
              <span className="pc-prog-step"><strong>{p.step.label}</strong> · {p.step.note}</span>
              <span className="pc-prog-pct">{p.step.pct}%</span>
            </span>
          </span>
        )}
        {p.next && (
          <span className="pc-next">
            <span className="pc-next-dot" />
            {p.next}
          </span>
        )}
        {p.members && (
          <span className="pc-avs">
            {p.members.map((m, i) => (
              <span key={i} className="pc-av"><img src={m} alt="" /></span>
            ))}
            {p.moreCount && <span className="pc-av-more">+{p.moreCount} others</span>}
          </span>
        )}
      </span>
    </button>
  );
}

function PracticeRail({ items }) {
  const TIco = window.TIco;
  if (!items || !items.length) return null;
  return (
    <div className="practice">
      <div className="practice-head">
        <h2>Where you are <em>in motion</em></h2>
        <a className="practice-all">All your practice<TIco.arrRsm /></a>
      </div>
      <div className="practice-row">
        {items.map(p => <PracticeCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}

// ─── reflect — the journal page ───
function Reflect({ time, state }) {
  const TIco = window.TIco;
  const r = window.TDY_reflectCard(time, state);
  if (!r) return null;
  return (
    <div className="reflect">
      <div className="reflect-head">
        <div className="reflect-tag"><TIco.pen />Journal · today</div>
        <div className="reflect-streak">{r.streak}</div>
      </div>
      <div className="reflect-prompt">{r.prompt}</div>
      <div className="reflect-input">
        <input type="text" placeholder={r.placeholder} />
        <button className="reflect-save">
          Keep <TIco.arrRsm />
        </button>
      </div>
    </div>
  );
}

// ─── wander ───
function Wander({ time }) {
  const TIco = window.TIco;
  const w = time === 'evening' ? window.WANDER_EVENING : window.WANDER;
  return (
    <div className="wander">
      <div className="wander-eye">One gentle wander · optional</div>
      <button className="wander-card">
        <span className="wander-art">
          <img src={w.art} alt="" />
          <span className="wander-play"><TIco.play /></span>
        </span>
        <span className="wander-text">
          <span className="wander-kind">
            {w.kind}<span className="wander-dur">· {w.duration}</span>
          </span>
          <span className="wander-title">{w.title}</span>
          <span className="wander-by">{w.by}</span>
        </span>
        <span className="wander-arr"><TIco.arrRsm /></span>
      </button>
    </div>
  );
}

// ─── sparse invitation ───
function SparseInvite() {
  return (
    <div className="invite">
      <div className="invite-eye">A quiet beginning</div>
      <h3>Nothing booked yet. <em>That's the right place to start.</em></h3>
      <p>
        Heelar is small while supply is thin — we're keeping it that way on purpose.
        Begin with a short practice above, or find a practitioner whose week could
        hold yours.
      </p>
      <div className="invite-actions">
        <button className="hero-btn-primary">Find a practitioner</button>
        <button className="hero-btn-ghost">Browse short practices</button>
      </div>
    </div>
  );
}

// ─── date by time of day ─── (so the eyebrow feels temporally real)
function dateLabelFor(time) {
  if (time === 'morning') return 'Tuesday · 28 May · 7:42am';
  if (time === 'evening') return 'Tuesday · 28 May · 9:20pm';
  return 'Tuesday · 28 May · 1:36pm';
}

// ─── the page ─────────────────────────────────────────────────
function TodayPage({
  viewport = 'desktop',
  time = 'midday',
  state = 'full',
  checkinFreeze,
  distressOn = false,
  searchOpen = false,
  truncate,
}) {
  const isMobile = viewport === 'mobile';
  const isSparse = state === 'sparse';
  const isCheckinFocus = truncate === 'checkin';

  return (
    <div className={"today-host" + (isMobile ? ' is-mobile' : '')} data-time={time}>
      {/* atmospheric layers */}
      <div className="t-ambient" />
      <div className="t-star" />

      {isMobile ? <MobileHead /> : <TopHeader active="today" />}
      {searchOpen && !isMobile && <SearchBar />}

      <div className="t-page">
        <div className="t-stack">
          {searchOpen && (
            <div className="reshape-note">
              <span className="reshape-dot" />
              Today is reshaped around <em>"long exhale"</em>
            </div>
          )}

          <Arrival time={time} dateLabel={dateLabelFor(time)} />
          <window.TodayCheckin
            time={time}
            freeze={checkinFreeze}
            distressOn={distressOn}
          />

          {!isCheckinFocus && (
            <>
              <Hero time={time} state={state} />
              {isSparse
                ? <SparseInvite />
                : <PracticeRail items={window.PRACTICE_FULL} />}
              <Reflect time={time} state={state} />
              <Wander time={time} />
            </>
          )}
        </div>
      </div>

      {isMobile && !isCheckinFocus && <MobileTabbar active="today" />}
    </div>
  );
}

Object.assign(window, { TodayPage });
