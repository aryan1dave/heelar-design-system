/* Shared atoms used across detail pages.
   Exposes: Icon, Logo, AppNav, BackRow, IssueLine, BylineRow,
            BookingCard, Stars, useReveal */
const { useState, useEffect, useRef } = React;

/* ───────── Icons (line, 1.5px, hairline) ───────── */
const ICONS = {
  arrowLeft: 'M19 12H5M12 19l-7-7 7-7',
  heart: 'M12 21s-7-4.5-9.5-9.5C.5 7 4 3.5 7.5 4.5 9.5 5 12 7.5 12 7.5S14.5 5 16.5 4.5C20 3.5 23.5 7 21.5 11.5 19 16.5 12 21 12 21z',
  share: 'M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13',
  more: 'M12 12h.01M5 12h.01M19 12h.01',
  star: 'M12 2l2.9 6.2 6.7.6-5.1 4.6 1.6 6.6-6.1-3.7-6.1 3.7 1.6-6.6L2.4 8.8l6.7-.6L12 2z',
  starF: 'M12 2l3 6.5 7 .9-5.1 4.9 1.5 6.7-6.4-3.7-6.4 3.7 1.5-6.7L2 9.4l7-.9L12 2z',
  play: 'M5 3l16 9-16 9V3z',
  clock: 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  cal: 'M3 9h18M7 3v4M17 3v4M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  pin: 'M12 22s-8-7-8-13a8 8 0 1116 0c0 6-8 13-8 13zM12 11a2 2 0 100-4 2 2 0 000 4z',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M16 7a4 4 0 11-8 0 4 4 0 018 0z',
  users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  video: 'M23 7l-7 5 7 5V7zM2 6h12a2 2 0 012 2v8a2 2 0 01-2 2H2a2 2 0 01-2-2V8a2 2 0 012-2z',
  check: 'M5 13l4 4L19 7',
  spark: 'M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3zM5 18l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7L5 18zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7L19 16z',
  leaf: 'M21 3v6a9 9 0 11-9 9H6M21 3l-9 9M21 3H9',
  flame: 'M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18',
  mic: 'M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3zM19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8',
  book: 'M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z',
  download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3',
  certificate: 'M12 15a4 4 0 100-8 4 4 0 000 8zM8.21 13.89L7 23l5-3 5 3-1.21-9.12',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  lotus: 'M12 22a8 8 0 008-8c-2 0-4 1-5 2.5 1-2 1-4 0-6-1 2-1 4 0 6-1-1.5-3-2.5-5-2.5a8 8 0 005 8zM12 22a8 8 0 01-8-8c2 0 4 1 5 2.5M12 22V10M12 10c-2-2-2-5 0-8 2 3 2 6 0 8z',
  pkg: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12',
  chev: 'M6 9l6 6 6-6',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35',
  bell: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9zM13.73 21a2 2 0 01-3.46 0',
  external: 'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3',
  flag: 'M4 22V4M4 4h13l-2 5 2 5H4',
};
const Icon = ({ name, size = 20, stroke = 1.5, fill, style, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style} className={className}>
    <path d={ICONS[name]} />
  </svg>
);

/* ───────── Logo ───────── */
const Logo = () => (
  <a className="logo" href="#">
    heelar<span className="star">✦</span>
  </a>
);

/* ───────── App nav ───────── */
const AppNav = ({ active = 'discover' }) => (
  <nav className="dpNav">
    <Logo />
    <div className="links">
      <a href="#" className={active==='discover' ? 'on' : ''}>Discover</a>
      <a href="#">Sessions</a>
      <a href="#">Courses</a>
      <a href="#">Workshops</a>
      <a href="#">Journal</a>
    </div>
    <div className="right">
      <button className="iconBtn" aria-label="Search"><Icon name="search" size={18} /></button>
      <button className="iconBtn" aria-label="Notifications"><Icon name="bell" size={18} /></button>
      <div className="me">A</div>
    </div>
  </nav>
);

/* ───────── Back row + actions (quiet ⋯ → report-a-concern) ───────── */
const REPORT_REASONS = [
  'A safety concern',
  'Misleading claims',
  "Someone's rights or work",
  'Quality isn\u2019t as described',
  'Something else',
];
const ReportSheet = ({ kind, onClose }) => {
  const [reason, setReason] = useState(null);
  const [sent, setSent] = useState(false);
  return (
    <div className="dpRepScrim" onClick={onClose}>
      <div className="dpRepSheet" onClick={e => e.stopPropagation()}>
        {sent ? (
          <div className="dpRepSent">
            <div className="tick"><Icon name="check" size={18} /></div>
            <div className="t">Thank you.</div>
            <p>We’ve let the practitioner know something needs their attention. We’ll send you a note when it’s closed — reviewed with care, always confidential.</p>
            <button className="dpRepGo" onClick={onClose}>Done</button>
          </div>
        ) : (
          <React.Fragment>
            <div className="dpRepHead">
              <span>Report a concern</span>
              <button onClick={onClose} aria-label="Close"><Icon name="arrowLeft" size={15} style={{transform:'rotate(-90deg)'}} /></button>
            </div>
            <p className="dpRepNote">Heelar reviews every report with care and confidentiality — the practitioner won’t know who reported. What feels off about this {kind}?</p>
            {REPORT_REASONS.map(r => (
              <button key={r} className={'dpRepReason' + (reason === r ? ' on' : '')} onClick={() => setReason(r)}>{r}</button>
            ))}
            <textarea className="dpRepText" rows="2" placeholder="Anything that helps us understand (optional)…"></textarea>
            <div className="dpRepFoot">
              <button className="dpRepGhost" onClick={onClose}>Cancel</button>
              <button className="dpRepGo" disabled={!reason} style={{opacity: reason ? 1 : .45}} onClick={() => reason && setSent(true)}>Send report</button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
};

const BackRow = ({ to = 'Discover', kind = 'offering' }) => {
  const [menu, setMenu] = useState(false);
  const [report, setReport] = useState(false);
  return (
    <div className="dpBack">
      <a className="crumb" href="#">
        <Icon name="arrowLeft" size={14} />
        <span>BACK TO {to.toUpperCase()}</span>
      </a>
      <div className="acts" style={{position:'relative'}}>
        <button aria-label="Save"><Icon name="heart" size={16} /></button>
        <button aria-label="Share"><Icon name="share" size={16} /></button>
        <button aria-label="More" onClick={() => setMenu(m => !m)}><Icon name="more" size={16} /></button>
        {menu && (
          <div className="dpMoreMenu" onMouseLeave={() => setMenu(false)}>
            <button onClick={() => setMenu(false)}><Icon name="heart" size={14} />Save for later</button>
            <button onClick={() => setMenu(false)}><Icon name="share" size={14} />Share</button>
            <div className="sep"></div>
            <button className="quietWarn" onClick={() => { setMenu(false); setReport(true); }}><Icon name="flag" size={14} />Report a concern</button>
          </div>
        )}
      </div>
      {report && <ReportSheet kind={kind} onClose={() => setReport(false)} />}
    </div>
  );
};

/* ───────── Meta strip — quiet category + facts row ───────── */
const IssueLine = ({ kind = 'Session', issue = '', date = '' }) => (
  <div className="dpIssue">
    <span className="kind">{kind}</span>
    {(issue || date) && <span className="meta">{[issue, date].filter(Boolean).join(' · ')}</span>}
  </div>
);

/* ───────── Stars ───────── */
const Stars = ({ n = 5 }) => (
  <div className="stars">
    {[0,1,2,3,4].map(i => (
      <Icon key={i} name="starF" size={12} fill={i < n ? 'currentColor' : 'transparent'} stroke={i < n ? 0 : 1.5} />
    ))}
  </div>
);

/* ───────── Byline (compact practitioner row) ───────── */
const BylineRow = ({ practitioner }) => (
  <div className="dpByline">
    <div className="av"><img src={practitioner.portrait} alt={practitioner.name} /></div>
    <div className="who">
      <div className="lbl">Held by</div>
      <div className="nm">{practitioner.name}</div>
      <div className="role">{practitioner.role}</div>
    </div>
    <div className="acts">
      <button className="btn">View profile</button>
      <button className="btn icon" aria-label="Message"><Icon name="mic" size={14} /></button>
    </div>
  </div>
);

/* ───────── Highlights (3 facets) ───────── */
const Highlights = ({ items }) => (
  <div className="dpHi">
    {items.map((h, i) => (
      <div className="fac" key={i}>
        <div className="ic"><Icon name={h.icon} size={22} /></div>
        <div className="t">{h.title}</div>
        <div className="s">{h.body}</div>
      </div>
    ))}
  </div>
);

/* ───────── Booking card ───────── */
const Calendar = ({ available = [4, 7, 11, 12, 18, 21, 25] }) => {
  const [sel, setSel] = useState(11);
  const dows = ['M','T','W','T','F','S','S'];
  const days = [];
  // dim leading days
  for (let i = 0; i < 3; i++) days.push({ n: 28 + i, dim: true });
  for (let d = 1; d <= 31; d++) days.push({ n: d, dim: false, has: available.includes(d) });
  // dim trailing
  for (let i = 1; i <= 4; i++) days.push({ n: i, dim: true });
  return (
    <div className="dpCal">
      <div className="calHead">
        <span>October 2026</span>
        <div className="nav">
          <button aria-label="Prev"><Icon name="chev" size={12} style={{transform:'rotate(90deg)'}}/></button>
          <button aria-label="Next"><Icon name="chev" size={12} style={{transform:'rotate(-90deg)'}}/></button>
        </div>
      </div>
      <div className="grid">
        {dows.map((d,i) => <div className="dow" key={'h'+i}>{d}</div>)}
        {days.map((d, i) => (
          <div key={i}
               className={['day', d.dim?'dim':'', d.has?'has':'', !d.dim && d.n === sel ? 'sel' : ''].join(' ')}
               onClick={() => !d.dim && d.has && setSel(d.n)}>
            {d.n}
          </div>
        ))}
      </div>
    </div>
  );
};

const SlotPicker = ({ slots = ['8:30', '10:00', '14:00', '15:30', '17:00'] }) => {
  const [sel, setSel] = useState('10:00');
  return (
    <div className="dpSlots">
      <div className="lbl">Available times — Wed, Oct 21</div>
      <div className="grid">
        {slots.map(s => (
          <div key={s} className={'slot' + (s === sel ? ' on' : '')} onClick={() => setSel(s)}>{s}</div>
        ))}
      </div>
    </div>
  );
};

const BookingCard = ({ price, unit, ctaLabel = 'Reserve this session', helpText, trust = [], showCal = true, slots, secondaryCta }) => (
  <div className="dpBook">
    <div className="priceLine">
      <span className="price">{price}</span>
      <span className="unit">{unit}</span>
      <button className="save" aria-label="Save"><Icon name="heart" size={16} /></button>
    </div>
    {helpText && <div className="help"><Icon name="spark" size={14} /> {helpText}</div>}
    {showCal && <Calendar />}
    {slots !== false && <SlotPicker slots={slots} />}
    <button className="dpCta">{ctaLabel}</button>
    {secondaryCta && <button className="dpCta outline" style={{marginTop:8}}>{secondaryCta}</button>}
    <div className="dpTrust">
      {trust.map((t, i) => (
        <div className="t" key={i}><Icon name={t.icon} size={14} /><span>{t.text}</span></div>
      ))}
    </div>
  </div>
);

/* ───────── Section heading ───────── */
const Sec = ({ num, title, lede, children }) => (
  <section className="dpSec">
    {num && <div className="secNum">{num}</div>}
    <h2 dangerouslySetInnerHTML={{ __html: title }} />
    {lede && <p className="lede">{lede}</p>}
    {children}
  </section>
);

/* ───────── Footer ───────── */
const DpFoot = () => (
  <footer className="dpFoot dpWrap">
    <span>HEELAR · 2026</span>
    <span className="center">Held with care</span>
    <span>END</span>
  </footer>
);

/* expose */
Object.assign(window, {
  Icon, Logo, AppNav, BackRow, IssueLine, Stars,
  BylineRow, Highlights, Calendar, SlotPicker, BookingCard,
  Sec, DpFoot,
});
