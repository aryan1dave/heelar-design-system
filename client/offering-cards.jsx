/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Offering cards (redesign)
// Five types · three densities. The atom for the paid catalogue.
//
// Discipline: one image, one title, two facts, one price.
// Per-type micro-variations live in the "facts" region.
//
// API:
//   <OfferingCard density="compact|discovery|hero" type="session|course|workshop|circle|journey" {...} />
// ════════════════════════════════════════════════════════════

const OCIco = {
  star:    (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 1.5l3.4 7.2 7.9 1.1-5.7 5.6 1.4 7.9L12 19.4 4.9 23.3l1.4-7.9-5.7-5.6 7.9-1.1z"/></svg>,
  starN:   (p={}) => <svg viewBox="140 5 16 16" fill="currentColor" {...p}><path d="M147.747 5C147.747 5 147.966 6.81797 148.734 8.47641C149.09 9.24549 150.029 10.295 150.6 10.8095C152.15 12.2056 155.478 12.4496 155.478 12.4496C155.478 12.4496 152.726 13.1313 151.048 14.0138C150.097 14.6343 149.573 15.4558 149.228 16.1024C148.406 17.6477 147.743 20.1003 147.743 20.1003C147.743 20.1003 147.507 17.6925 146.437 16.0859C145.931 15.3273 145.334 14.51 144.516 14.022C142.533 12.8375 140 12.4462 140 12.4462C140 12.4462 143.037 12.2065 144.498 11.1325C145.453 10.4311 145.864 10.0864 146.456 9.06534C147.262 7.67514 147.747 5 147.747 5Z"/></svg>,
  heart:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  arrR:    (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
};

// ─── status pill content per offering ─── //
function StatusFor(s) {
  if (!s) return null;
  return <span className="oc-status"><span className="oc-status-dot" />{s}</span>;
}

// ─── per-type facts region ─── //
// Each type has a distinct shape:
//   Session   → format · duration · next-slot
//   Course    → length · pace · lessons
//   Workshop  → date (lead) · seats remaining
//   Circle    → cadence · members · next meeting
//   Journey   → length · cohort start · places remaining
function FactsFor({ type, facts }) {
  if (!facts) return null;

  if (type === 'workshop') {
    return (
      <div className="oc-when">
        <span className="oc-when-date">{facts.date}</span>
        {facts.meta && <span className="oc-when-meta">{facts.meta}</span>}
      </div>
    );
  }

  if (type === 'circle' || type === 'journey') {
    return (
      <div className="oc-facts">
        <div className="oc-fact"><strong>{facts.lead}</strong></div>
        {facts.tail && <div className="oc-fact">{facts.tail}</div>}
      </div>
    );
  }

  // session, course — two short fact lines
  return (
    <div className="oc-facts">
      {facts.lead && <div className="oc-fact"><strong>{facts.lead}</strong></div>}
      {facts.tail && <div className="oc-fact">{facts.tail}</div>}
    </div>
  );
}

// ─── seats / scarcity pill ─── //
function Seats({ children, type }) {
  if (!children) return null;
  return (
    <div className="oc-seats">
      <span className="oc-seats-dot" />
      {children}
    </div>
  );
}

// ─── rating bit (Lora·italic count) ─── //
function Rating({ value, count }) {
  if (!value) return null;
  return (
    <span className="oc-rating">
      <OCIco.star />
      {value}
      {count && <span className="oc-rating-count">· {count}</span>}
    </span>
  );
}

// ─── price ─── //
function Price({ amount, unit, currency = '$', sub }) {
  if (amount == null) return null;
  return (
    <span className={"oc-price" + (sub ? ' is-subscription' : '')}>
      {currency}{amount}<span className="oc-price-unit"> · {unit}</span>
    </span>
  );
}

// ═════════════════════════════════════════════════════════════
// OfferingCard — one component, density-driven layout
// ═════════════════════════════════════════════════════════════
function OfferingCard(p) {
  const {
    density = 'compact',
    type = 'session',
    title, titleAccent,
    cover,
    status,
    practitioner,        // { name, modality, portrait }
    facts,               // per-type shape (see FactsFor)
    seats,               // "8 of 12 places" — pill
    rating, ratingCount,
    price, priceUnit, priceSub,
    saved = false,
    eyebrow,             // hero only: "This week's circle"
    tagline,             // hero only: a sentence under the title
    cta,                 // hero only: CTA label
  } = p;

  const TYPE_LABEL = {
    session: 'Session', course: 'Course', workshop: 'Workshop',
    circle:  'Circle',  journey: 'Journey',
  };

  // ── HERO ──────────────────────────────────────────────
  if (density === 'hero') {
    return (
      <div className="oc is-hero" data-type={type}>
        <div className="oc-inner">
          <div className="oc-cover">
            <img src={cover} alt="" />
            {practitioner && (
              <div className="oc-cover-pract">
                <span className="oc-pract-av"><img src={practitioner.portrait} alt="" /></span>
                <span className="oc-pract-name">
                  {practitioner.name}
                  {practitioner.modality && <span>{practitioner.modality}</span>}
                </span>
              </div>
            )}
            {StatusFor(status)}
            <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
          </div>
          <div className="oc-body">
            <div className="oc-type-row">
              <span className="oc-type"><OCIco.starN />{eyebrow || TYPE_LABEL[type]}</span>
              <Rating value={rating} count={ratingCount} />
            </div>
            <div className="oc-title">
              {title} {titleAccent && <em>{titleAccent}</em>}
            </div>
            {tagline && <div className="oc-tagline">{tagline}</div>}
            <FactsFor type={type} facts={facts} />
            {seats && <Seats type={type}>{seats}</Seats>}
            <div className="oc-foot">
              <Price amount={price} unit={priceUnit} sub={priceSub} />
              <button className="oc-cta">
                {cta || 'Open'} <OCIco.arrR />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── COMPACT / DISCOVERY (share structure, differ via CSS) ───
  const isDiscovery = density === 'discovery';
  return (
    <div className={"oc " + (isDiscovery ? 'is-discovery' : 'is-compact')} data-type={type}>
      <div className="oc-strip" />
      <div className="oc-cover">
        <img src={cover} alt="" />
        {StatusFor(status)}
        <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
        {isDiscovery && practitioner && (
          <div className="oc-cover-pract">
            <span className="oc-pract-av"><img src={practitioner.portrait} alt="" /></span>
            <span className="oc-pract-name">
              {practitioner.name}
              {practitioner.modality && <span>{practitioner.modality}</span>}
            </span>
          </div>
        )}
      </div>
      <div className="oc-body">
        <span className="oc-type"><OCIco.starN />{TYPE_LABEL[type]}</span>
        <div className="oc-title">
          {title} {titleAccent && <em>{titleAccent}</em>}
        </div>
        <FactsFor type={type} facts={facts} />
        {seats && <Seats type={type}>{seats}</Seats>}
        <div className="oc-foot">
          {!isDiscovery && practitioner && (
            <span className="oc-foot-by">
              <span className="oc-foot-name">with <em>{practitioner.name}</em></span>
            </span>
          )}
          {isDiscovery && <Rating value={rating} count={ratingCount} />}
          <Price amount={price} unit={priceUnit} sub={priceSub} />
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// SAMPLE DATA — five types, real-feel content
// ═════════════════════════════════════════════════════════════
const OC_DATA = {
  session: {
    type: 'session',
    title: 'Sunset',
    titleAccent: 'sound bath',
    cover: 'https://images.unsplash.com/photo-1518609571773-39b7d303a87b?w=600&h=750&fit=crop',
    practitioner: {
      name: 'Aaron Liu',
      modality: 'Ubud · sound + breath',
      portrait: 'https://i.pravatar.cc/200?img=12',
    },
    facts: { lead: '1:1 · 60 min', tail: 'Next slot · Wed 4pm' },
    rating: '4.9', ratingCount: '48 reviews',
    price: 85, priceUnit: 'session',
    status: 'New this month',
  },
  course: {
    type: 'course',
    title: 'Inner Child',
    titleAccent: 'homecoming',
    cover: 'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=600&h=750&fit=crop',
    practitioner: {
      name: 'Mara Okeke',
      modality: 'Toronto · somatic',
      portrait: 'https://i.pravatar.cc/200?img=44',
    },
    facts: { lead: '6 weeks · self-paced', tail: '18 lessons · ~6 hours' },
    rating: '4.8', ratingCount: '92 reviews',
    price: 148, priceUnit: 'course',
  },
  workshop: {
    type: 'workshop',
    title: 'Singing-bowl',
    titleAccent: 'gathering',
    cover: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=750&fit=crop',
    practitioner: {
      name: 'Imogen Bell',
      modality: 'Berlin · ceremony',
      portrait: 'https://i.pravatar.cc/200?img=49',
    },
    facts: { date: 'Sat · 28 May', meta: '7:00pm · 90 min · Berlin' },
    seats: '6 of 20 seats remain',
    rating: '4.9', ratingCount: '22 reviews',
    price: 45, priceUnit: 'ticket',
  },
  circle: {
    type: 'circle',
    title: 'The Stillness',
    titleAccent: 'Circle',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=750&fit=crop',
    practitioner: {
      name: 'Gaurav Harchwani',
      modality: 'Online · ongoing',
      portrait: 'https://i.pravatar.cc/200?img=68',
    },
    facts: { lead: 'Every Sunday · 7pm GMT', tail: '14 of 40 members · open enrolment' },
    rating: '4.9', ratingCount: '14 members',
    price: 22, priceUnit: 'month', priceSub: true,
    status: 'Meets in 3 days',
  },
  journey: {
    type: 'journey',
    title: 'After the noise',
    titleAccent: 'twelve weeks',
    cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=750&fit=crop',
    practitioner: {
      name: 'Mara Okeke',
      modality: 'Cohort · 12 weeks',
      portrait: 'https://i.pravatar.cc/200?img=44',
    },
    facts: { lead: '12 weeks · cohort starts Jun 17', tail: '12 letters · 3 private hours' },
    seats: '3 of 8 places remain',
    rating: '4.9', ratingCount: '6 graduates',
    price: 1280, priceUnit: 'or 3 monthly',
  },
};

// hero variant for one of them (Stillness Circle — the brief's example)
const OC_HERO = {
  density: 'hero',
  type: 'circle',
  eyebrow: "This week's circle",
  title: 'The Stillness',
  titleAccent: 'Circle',
  tagline: <>For people committed to slowness — reading, reflecting, meeting our edges in <em>good company</em>. Sunday gatherings, online.</>,
  cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=720&fit=crop',
  practitioner: {
    name: 'Gaurav Harchwani',
    modality: 'Online · ongoing',
    portrait: 'https://i.pravatar.cc/200?img=68',
  },
  facts: { lead: 'Every Sunday · 7pm GMT', tail: '14 of 40 members · open enrolment' },
  rating: '4.9', ratingCount: '14 members',
  price: 22, priceUnit: 'month', priceSub: true,
  cta: 'Open the room',
};

// ─── a 12-card sample for a feed at scale ─── //
const OC_FEED_SAMPLE = [
  { ...OC_DATA.session },
  { ...OC_DATA.circle },
  { ...OC_DATA.course },
  { ...OC_DATA.workshop, seats: '14 of 20 seats' },
  { type: 'session',  title: 'Breathwork', titleAccent: 'mornings',
    cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=750&fit=crop',
    practitioner: { name: 'Marc Hoyer', modality: 'Berlin · breath', portrait: 'https://i.pravatar.cc/200?img=15' },
    facts: { lead: '1:1 · 45 min', tail: 'Mon · Wed · 7am' }, price: 65, priceUnit: 'session', rating: '4.8', ratingCount: '31 reviews' },
  { type: 'course',   title: 'Reading the body', titleAccent: '',
    cover: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&h=750&fit=crop',
    practitioner: { name: 'Helena Ros', modality: 'Live cohort', portrait: 'https://i.pravatar.cc/200?img=25' },
    facts: { lead: '4 weeks · live cohort', tail: '12 lessons · weekly calls' }, price: 220, priceUnit: 'cohort', rating: '4.9', ratingCount: '78 reviews',
    status: 'Filling fast' },
  { type: 'session',  title: 'Therapeutic', titleAccent: 'yoga',
    cover: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&h=750&fit=crop',
    practitioner: { name: 'Naoko Yamada', modality: 'Kyoto · embodied', portrait: 'https://i.pravatar.cc/200?img=35' },
    facts: { lead: '1:1 · 75 min', tail: 'Tue · Fri · varies' }, price: 95, priceUnit: 'session', rating: '5.0', ratingCount: '12 reviews' },
  { type: 'workshop', title: 'Cacao &', titleAccent: 'journaling',
    cover: 'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=600&h=750&fit=crop',
    practitioner: { name: 'Sonia Reyes', modality: 'Mexico City · ritual', portrait: 'https://i.pravatar.cc/200?img=20' },
    facts: { date: 'Sun · 12 May', meta: '7:00pm · 2 hrs · in-person' }, price: 38, priceUnit: 'ticket', rating: '4.7', ratingCount: '19 reviews' },
  { type: 'circle',   title: 'Mothers\u2019', titleAccent: 'Circle',
    cover: 'https://images.unsplash.com/photo-1551378494-f7df3a89bbdc?w=600&h=750&fit=crop',
    practitioner: { name: 'Lila Awad', modality: 'Online · bi-weekly', portrait: 'https://i.pravatar.cc/200?img=39' },
    facts: { lead: 'Bi-weekly · Tue 8pm GMT', tail: '8 of 14 members · open enrolment' }, price: 18, priceUnit: 'month', priceSub: true, rating: '4.9', ratingCount: '8 members' },
  { type: 'course',   title: 'Grief, gently', titleAccent: '',
    cover: 'https://images.unsplash.com/photo-1502810190503-8303352d0dd1?w=600&h=750&fit=crop',
    practitioner: { name: 'Maya Joseph', modality: 'Self-paced · 8 wk', portrait: 'https://i.pravatar.cc/200?img=47' },
    facts: { lead: '8 weeks · self-paced', tail: '22 lessons · audio + writing' }, price: 180, priceUnit: 'course', rating: '4.9', ratingCount: '143 reviews' },
  { type: 'session',  title: 'Reiki', titleAccent: 'remembering',
    cover: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=600&h=750&fit=crop',
    practitioner: { name: 'Aki Bell', modality: 'Lisbon · energy', portrait: 'https://i.pravatar.cc/200?img=23' },
    facts: { lead: '1:1 · 60 min', tail: 'By appointment' }, price: 110, priceUnit: 'session', rating: '4.8', ratingCount: '54 reviews' },
  { type: 'journey',  title: 'After the noise', titleAccent: 'twelve weeks',
    cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=750&fit=crop',
    practitioner: { name: 'Mara Okeke', modality: 'Cohort · 12 wks', portrait: 'https://i.pravatar.cc/200?img=44' },
    facts: { lead: '12 weeks · cohort Jun 17', tail: '12 letters · 3 private hours' }, seats: '3 of 8 places', price: 1280, priceUnit: 'or 3 monthly', rating: '4.9', ratingCount: '6 graduates' },
];

Object.assign(window, { OfferingCard, OC_DATA, OC_HERO, OC_FEED_SAMPLE });

// ════════════════════════════════════════════════════════════
// HERO VARIANTS — five rhetorical moves on what a featured card
// can say. Choose by what's strongest for the offering.
// ════════════════════════════════════════════════════════════

const _TYPE_LABEL = {
  session: 'Session', course: 'Course', workshop: 'Workshop',
  circle:  'Circle',  journey: 'Journey',
};

// ── 2 · CINEMATIC ─────────────────────────────────
// Full-bleed photo. Text overlays. Use when the image carries.
function HeroCinematic(p) {
  const {
    type = 'session', title, titleAccent,
    cover, status, practitioner, facts,
    price, priceUnit, priceSub, saved, cta,
  } = p;
  return (
    <div className="oc-hv is-cinematic" data-type={type}>
      <div className="ocv-cover"><img src={cover} alt="" /></div>
      <div className="ocv-corner">
        <span className="oc-type on-dark"><OCIco.starN />{_TYPE_LABEL[type]}</span>
        {status && (
          <span className="oc-status" style={{ position: 'static' }}>
            <span className="oc-status-dot" />{status}
          </span>
        )}
      </div>
      <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
      <div className="ocv-content">
        <div className="ocv-left">
          <div className="oc-title on-dark">
            {title}{titleAccent && <em> {titleAccent}</em>}
          </div>
          {practitioner && (
            <div className="ocv-pract">
              <span className="ocv-pract-av"><img src={practitioner.portrait} alt="" /></span>
              <span className="ocv-pract-name">
                {practitioner.name}
                {practitioner.modality && <span>{practitioner.modality}</span>}
              </span>
            </div>
          )}
          {facts && (
            <div className="ocv-facts">
              {facts.lead}{facts.tail && ` · ${facts.tail}`}
            </div>
          )}
        </div>
        <div className="ocv-right">
          <Price amount={price} unit={priceUnit} sub={priceSub} />
          <button className="oc-cta is-glass">
            {cta || 'Open'} <OCIco.arrR />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── 3 · DATED ─────────────────────────────────────
// Massive typographic date. For time-bound workshops.
// Three columns: date · cover · body.
function HeroDated(p) {
  const {
    type = 'workshop', title, titleAccent,
    cover, practitioner, date, tagline, seats,
    price, priceUnit, saved, cta,
  } = p;
  return (
    <div className="oc-hv is-dated" data-type={type}>
      <div className="ocd-grid">
        <div className="ocd-date">
          <div className="ocd-day">{date.day}</div>
          <div className="ocd-num">{date.num}</div>
          <div className="ocd-month">{date.month}{date.year && ` ${date.year}`}</div>
          {date.time && <div className="ocd-time">{date.time}</div>}
          {seats && (
            <div className="ocd-seats">
              <span className="ocd-seats-dot" />
              {seats}
            </div>
          )}
        </div>
        <div className="ocd-cover">
          <img src={cover} alt="" />
          <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
        </div>
        <div className="ocd-body">
          <span className="oc-type"><OCIco.starN />{_TYPE_LABEL[type]}</span>
          <div className="oc-title">
            {title}{titleAccent && <em> {titleAccent}</em>}
          </div>
          {tagline && <div className="ocd-tagline">{tagline}</div>}
          {practitioner && (
            <div className="oc-by">
              with <em>{practitioner.name}</em>{practitioner.modality && ` · ${practitioner.modality}`}
            </div>
          )}
          <div className="ocd-foot">
            <Price amount={price} unit={priceUnit} />
            <button className="oc-cta">{cta || 'Take a seat'} <OCIco.arrR /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 4 · QUOTED ────────────────────────────────────
// Pull-quote leads. Offering panel beside. Use for offerings
// with strong member voice / proof to anchor on.
function HeroQuoted(p) {
  const {
    type = 'circle', title, titleAccent,
    cover, practitioner, facts,
    quote,                          // { text, by, byMeta, byAvatar }
    price, priceUnit, priceSub, saved, cta,
  } = p;
  return (
    <div className="oc-hv is-quoted" data-type={type}>
      <div className="ocq-grid">
        <div className="ocq-quote">
          <div className="ocq-mark">"</div>
          <div className="ocq-text">{quote.text}</div>
          <div className="ocq-attrib">
            {quote.byAvatar && (
              <span className="ocq-attrib-av"><img src={quote.byAvatar} alt="" /></span>
            )}
            <span className="ocq-attrib-name">
              <em>{quote.by}</em>
              {quote.byMeta && <span>{quote.byMeta}</span>}
            </span>
          </div>
        </div>
        <div className="ocq-offering">
          <div className="ocq-cover">
            <img src={cover} alt="" />
            <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
          </div>
          <div className="ocq-body">
            <span className="oc-type"><OCIco.starN />{_TYPE_LABEL[type]}</span>
            <div className="oc-title">
              {title}{titleAccent && <em> {titleAccent}</em>}
            </div>
            {practitioner && (
              <div className="oc-by">
                with <em>{practitioner.name}</em>{practitioner.modality && ` · ${practitioner.modality}`}
              </div>
            )}
            {facts && (
              <div className="ocq-facts">
                <strong>{facts.lead}</strong>{facts.tail && ` · ${facts.tail}`}
              </div>
            )}
            <div className="ocq-foot">
              <Price amount={price} unit={priceUnit} sub={priceSub} />
              <button className="oc-cta">{cta || 'Open the room'} <OCIco.arrR /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 5 · COHORT ARC ────────────────────────────────
// Visualization of structure. A row of N week-markers.
// For multi-week journeys / cohort courses.
function HeroCohort(p) {
  const {
    type = 'journey', title, titleAccent,
    cover, practitioner, intro,
    arc,                                  // { totalWeeks, startWeekIdx, startLabel, totalLabel, milestonesIdx: [] }
    seats,
    price, priceUnit, priceSecondary,     // e.g. "or 3 × $440 / month"
    saved, cta,
  } = p;
  const total = arc?.totalWeeks || 12;
  const startIdx = arc?.startWeekIdx ?? 0;
  const milestones = new Set((arc?.milestonesIdx) || []);

  return (
    <div className="oc-hv is-cohort" data-type={type}>
      <div className="oco-cover">
        <img src={cover} alt="" />
        {practitioner && (
          <div className="oco-cover-pract">
            <span className="oco-cover-pract-av"><img src={practitioner.portrait} alt="" /></span>
            <span className="oco-cover-pract-name">
              {practitioner.name}
              {practitioner.modality && <span>{practitioner.modality}</span>}
            </span>
          </div>
        )}
        <button className={"oc-save" + (saved ? ' is-saved' : '')} aria-label="Save"><OCIco.heart /></button>
      </div>
      <div className="oco-body">
        <span className="oc-type"><OCIco.starN />{_TYPE_LABEL[type]}</span>
        <div className="oc-title">
          {title}{titleAccent && <em> {titleAccent}</em>}
        </div>
        {intro && <div className="oco-intro">{intro}</div>}

        <div className="oco-arc">
          <div className="oco-arc-line">
            {Array.from({ length: total }).map((_, i) => {
              let cls = 'oco-arc-week';
              if (i < startIdx) cls += ' is-past';
              if (i === startIdx) cls += ' is-start';
              else if (milestones.has(i)) cls += ' is-major';
              return <span key={i} className={cls} title={`Week ${i + 1}`} />;
            })}
          </div>
          <div className="oco-arc-meta">
            <strong>{arc?.totalLabel || `${total} weeks`}</strong>
            <span className="oco-sep">·</span>
            <span className="oco-arc-start">starts {arc?.startLabel || 'soon'}</span>
            {seats && <><span className="oco-sep">·</span><span>{seats}</span></>}
          </div>
        </div>

        <div className="oco-foot">
          <div className="oco-price-row">
            <Price amount={price} unit={priceUnit} />
            {priceSecondary && <span className="oc-price-pay">{priceSecondary}</span>}
          </div>
          <button className="oc-cta">{cta || 'Apply to join'} <OCIco.arrR /></button>
        </div>
      </div>
    </div>
  );
}

// ─── sample data for each variant ───
const HERO_VARIANT_DATA = {
  cinematic: {
    type: 'workshop',
    title: 'Singing-bowl',
    titleAccent: 'gathering',
    cover: 'https://images.unsplash.com/photo-1591291621164-2c6367723315?w=1600&h=900&fit=crop',
    practitioner: {
      name: 'Imogen Bell',
      modality: 'Berlin · ceremony',
      portrait: 'https://i.pravatar.cc/200?img=49',
    },
    facts: { lead: 'Sat 28 May · 7:00pm', tail: '90 min · in-person Berlin' },
    status: '6 of 20 seats remain',
    price: 45, priceUnit: 'ticket',
    cta: 'Take a seat',
  },
  dated: {
    type: 'workshop',
    title: 'Cacao &',
    titleAccent: 'journaling',
    cover: 'https://images.unsplash.com/photo-1525087740718-9e0f2c58c7ef?w=900&h=900&fit=crop',
    practitioner: {
      name: 'Sonia Reyes',
      modality: 'Mexico City',
    },
    date: { day: 'Sunday', num: '12', month: 'May', year: '2026', time: '7:00 – 9:00pm · in-person' },
    tagline: <>An evening of <em>warm cacao</em> and a writing prompt. For people who think on paper.</>,
    seats: '11 of 24 seats remain',
    price: 38, priceUnit: 'ticket',
    cta: 'Take a seat',
  },
  quoted: {
    type: 'circle',
    title: 'The Stillness',
    titleAccent: 'Circle',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=900&h=720&fit=crop',
    practitioner: {
      name: 'Gaurav Harchwani',
      modality: 'Online · ongoing',
    },
    quote: {
      text: <><em>"It made my Tuesdays mine again.</em> Two years in and it's still the calmest room I sit in each week."</>,
      by: 'Asha Mehta',
      byMeta: 'Member · year two',
      byAvatar: 'https://i.pravatar.cc/200?img=37',
    },
    facts: { lead: 'Every Sunday · 7pm GMT', tail: '14 of 40 members' },
    price: 22, priceUnit: 'month', priceSub: true,
    cta: 'Open the room',
  },
  cohort: {
    type: 'journey',
    title: 'After the noise',
    titleAccent: 'twelve weeks',
    cover: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=900&fit=crop',
    practitioner: {
      name: 'Mara Okeke',
      modality: 'Cohort · 12 weeks',
      portrait: 'https://i.pravatar.cc/200?img=44',
    },
    intro: <>A guided arc for women navigating the body and identity shifts of <em>midlife</em>. Twelve letters, twelve practices, three private hours.</>,
    arc: {
      totalWeeks: 12,
      startWeekIdx: 0,
      startLabel: 'Jun 17',
      totalLabel: '12 weeks',
      milestonesIdx: [3, 7, 11],
    },
    seats: '3 of 8 places remain',
    price: 1280, priceUnit: 'or 3 monthly',
    priceSecondary: 'a 3-week withdrawal window',
    cta: 'Apply to join',
  },
};

Object.assign(window, {
  HeroCinematic, HeroDated, HeroQuoted, HeroCohort, HERO_VARIANT_DATA,
});
