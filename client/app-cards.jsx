/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — the canonical card system (app).
// ONE shell (white card on warm sand, soft shadow, no border, no
// top-bar — identity via an accent-dot eyebrow), with a per-type
// ANATOMY so a video never looks like a session. Distilled from the
// real web cards: Practice media, Discover tiles, offering cards.
//
//   <HCard kind="audio|video|session|course|workshop|circle|journey"
//          shape="rail|wide|hero|row" ... />
// ════════════════════════════════════════════════════════════

// content-type accents (the exhaustive five + media green)
const HC_ACCENT = {
  audio:    'var(--royale-green)',
  video:    'var(--royale-green)',
  session:  'var(--royale-green)',
  course:   'var(--purple-900)',
  workshop: 'var(--orange-600)',
  circle:   'var(--teal-600)',
  journey:  '#A8553F',
};
const HC_LABEL = { audio:'Audio', video:'Video', session:'Session', course:'Course', workshop:'Workshop', circle:'Circle', journey:'Journey' };

const HCi = {
  play:   (p={})=><svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M8 5v14l11-7z"/></svg>,
  head:   (p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4z"/></svg>,
  session:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M16 3a4 4 0 0 1 0 8M2 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>,
  course: (p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 0 2 2h13"/></svg>,
  workshop:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg>,
  circle: (p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>,
  journey:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 19c4-1 5-4 4-7S6 7 7 5s8-1 11 2"/><circle cx="5" cy="19" r="1.6" fill="currentColor"/><circle cx="18" cy="7" r="1.6" fill="currentColor"/></svg>,
};

// the practitioner line — Lora italic, with avatar (the human is the bridge)
function HCWho({ who }) {
  if (!who) return null;
  return <span className="hc-who">{who.av && <img src={who.av} alt="" />}<span>{who.name}</span></span>;
}

function HCard({ kind='audio', shape='rail', cover, title, who, meta, mins, timecode, lessons, weeks, when, seats, price, sub, progress, free, status, onOpen }) {
  const accent = HC_ACCENT[kind] || 'var(--royale-green)';
  const isMedia = kind === 'audio' || kind === 'video';
  const Glyph = HCi[kind === 'audio' ? 'head' : kind === 'video' ? 'play' : kind] || HCi.session;

  // eyebrow meta, sentence case, per type — never all-caps
  const eyebrow = (() => {
    if (kind === 'audio')    return `Audio · ${mins}`;
    if (kind === 'video')    return `Video · ${timecode || mins}`;
    if (kind === 'session')  return `Session · ${meta || ''}`.replace(/ · $/, '');
    if (kind === 'course')   return `Course · ${weeks ? weeks + ' weeks' : ''}${lessons ? (weeks?' · ':'') + lessons + ' lessons' : ''}`.replace(/ · $/, '');
    if (kind === 'workshop') return `Workshop · ${when || meta || ''}`.replace(/ · $/, '');
    if (kind === 'circle')   return `Circle · ${meta || (when || '')}`.replace(/ · $/, '');
    if (kind === 'journey')  return `Journey · ${weeks ? weeks + ' weeks' : (meta||'')}`.replace(/ · $/, '');
    return HC_LABEL[kind] || '';
  })();

  // the over-cover badge: media = duration pill; offering = price pill (when present)
  const pricePill = price != null ? (sub ? `£${price}/mo` : `£${price}`) : null;

  return (
    <button className={"hc hc-" + shape + " hc-k-" + kind + (status?' hc-held':'')} style={{ '--a': accent }} onClick={onOpen}>
      <span className="hc-cover">
        <img src={cover} alt="" />
        <span className="hc-scrim" />
        <span className="hc-glyph"><Glyph /></span>
        {status && <span className="hc-status">{status}</span>}
        {isMedia && (mins || timecode) && <span className="hc-pill hc-dur">{kind === 'video' ? (timecode || mins) : mins}</span>}
        {!isMedia && !status && pricePill && <span className="hc-pill hc-price">{pricePill}</span>}
        {free && <span className="hc-free">Free</span>}
        {isMedia && <span className="hc-playbtn"><HCi.play /></span>}
      </span>
      <span className="hc-body">
        <span className="hc-eye"><span className="hc-dot" />{eyebrow}</span>
        <span className="hc-title">{title}</span>
        {who && <HCWho who={who} />}
        {!who && meta && kind!=='session' && kind!=='circle' && <span className="hc-meta">{meta}</span>}
        {seats && <span className="hc-meta">{seats}</span>}
        {progress != null && (
          <span className="hc-prog"><span className="hc-prog-fill" style={{ width: progress + '%' }} /><em>{progress}% · continue</em></span>
        )}
      </span>
    </button>
  );
}

Object.assign(window, { HCard, HC_ACCENT });
