/* global React */
// ════════════════════════════════════════════════════════════════════
// HEELAR — TIMEZONE CLARITY (CD25) · shared kit
// Icons (FA-Light-ish inline SVG, 1.7 stroke), the breathing star, the
// phone status bar + scaffold, and the zone chip. Exported to window.
// ════════════════════════════════════════════════════════════════════

const TZ = {
  globe:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 4 5.8 4 9.2s-1.4 6.6-4 9.2c-2.6-2.6-4-5.8-4-9.2s1.4-6.6 4-9.2z"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.2"/><path d="M12 7v5.3l3.4 2"/></svg>,
  plane:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 14.5 3 21l4-7L3 7l18 6.5a.5.5 0 0 1 0 1z"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  chevL:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M15 5l-7 7 7 7"/></svg>,
  chevR:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 5l7 7-7 7"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3.2" y="4.5" width="17.6" height="16.3" rx="2.4"/><path d="M3.2 9.2h17.6M8 2.5v4M16 2.5v4"/></svg>,
  pin:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.6"/></svg>,
  video:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2.8" y="6.5" width="13" height="11" rx="2.4"/><path d="m15.8 10 5.4-3v10l-5.4-3z"/></svg>,
  repeat:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M17 2.5 21 6.5l-4 4M21 6.5H7a4 4 0 0 0-4 4v1M7 21.5 3 17.5l4-4M3 17.5h14a4 4 0 0 0 4-4v-1"/></svg>,
  bell:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
  info:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9.2"/><path d="M12 16v-4.5M12 8h.01"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M10.3 3.3 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0z"/><path d="M12 9v4.5M12 17h.01"/></svg>,
  mail:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.4"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>,
  users:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5M15.5 4.2a3.6 3.6 0 0 1 0 6.8"/></svg>,
  plus:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  download:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>,
};

// The North Star — Heelar's signature mark
function GStar({ size = 20, style }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={style} aria-hidden="true">
      <path fill="currentColor" d="M12 0c.7 6.3 5 10.6 12 11.3v1.4C17 13.4 12.7 17.7 12 24c-.7-6.3-5-10.6-12-11.3v-1.4C7 10.6 11.3 6.3 12 0z"/>
    </svg>
  );
}

// the breathing dot
function Dot() { return <span className="tz-dot"><GStar size={8} /></span>; }

// the zone chip — only render where ambiguity bites
function Zone({ children, kind }) {
  return <span className={"tz-zone" + (kind ? " " + kind : "")}>{TZ.globe({})}{children}</span>;
}

// iOS-style status bar; clock is part of the timezone story so it's a prop
function StatusBar({ time = "10:02", light }) {
  return (
    <div className="tz-status" style={light ? { color: "#f3efe7" } : null}>
      <span>{time}</span>
      <span className="r">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1" opacity=".35"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2.3c1.9 0 3.7.7 5 2l1.1-1.2A9 9 0 0 0 8 .5 9 9 0 0 0 1.9 3l1.1 1.3A7.3 7.3 0 0 1 8 2.3z" opacity=".9"/><path d="M8 5.6c1 0 2 .4 2.7 1.1l1.2-1.2A6 6 0 0 0 8 3.9a6 6 0 0 0-3.9 1.6l1.2 1.2A3.9 3.9 0 0 1 8 5.6z" opacity=".7"/><circle cx="8" cy="9" r="1.6"/></svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="1" y="1" width="20" height="10" rx="3" stroke="currentColor" strokeWidth="1" opacity=".4"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill="currentColor"/><rect x="22.5" y="4" width="1.6" height="4" rx="1" fill="currentColor" opacity=".5"/></svg>
      </span>
    </div>
  );
}

// header with optional back chevron + a zone affordance on the right
function Head({ title, zone, onLight }) {
  return (
    <div className="tz-head">
      <button className="back">{TZ.chevL({ width: 18, height: 18 })}</button>
      <span className="ttl" style={onLight ? { color: "#fff" } : null}>{title}</span>
      {zone && <button className="zonebtn">{TZ.globe({})}{zone}</button>}
    </div>
  );
}

Object.assign(window, { TZ, GStar, Dot, Zone, StatusBar, Head });
