/* global React */
// ─── Icon set — light-stroke inline SVG (FA-6-Pro-Light compatible).
// Production should swap to the licensed FA Pro Light kit; flagged to user.
const ICON_PATHS = {
  dashboard: 'M4 13h7V4H4v9zm0 7h7v-5H4v5zm9 0h7v-9h-7v9zm0-16v5h7V4h-7z',
  practitioners: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6',
  clients: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-6 8c0-2.8 2.7-5 6-5s6 2.2 6 5m2.5-12.8A3.5 3.5 0 0 1 17 13m4 6c0-2-1.3-3.7-3.2-4.4',
  sessions: 'M8 3v3m8-3v3M4 8h16M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z',
  content: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm6 3.5v7l6-3.5-6-3.5z',
  financial: 'M3 10h18M3 7h18a0 0 0 0 0 0 0M5 7h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm10 7h2',
  groups: 'M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm11 10v-2a4 4 0 0 0-3-3.9M16 3.1A4 4 0 0 1 16 11',
  reviews: 'M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5z',
  messages: 'M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  bazaar: 'M5 8h14l-1 11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 8zm3 0V6a4 4 0 0 1 8 0v2',
  comms: 'M3 7l9 6 9-6M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-3a7.4 7.4 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a7.3 7.3 0 0 0-2.2-1.3L14.3 3H9.7l-.4 2.5a7.3 7.3 0 0 0-2.2 1.3l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-1c.7.6 1.4 1 2.2 1.3l.4 2.5h4.6l.4-2.5c.8-.3 1.5-.7 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3z',
  shield: 'M12 3l7 3v5c0 4.4-3 8.4-7 9.5-4-1.1-7-5.1-7-9.5V6l7-3z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2l5 5',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  pin: 'M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6zM12 15v5',
  grip: 'M9 6h0M9 12h0M9 18h0M15 6h0M15 12h0M15 18h0',
  chevron: 'M9 6l6 6-6 6',
  chevronDown: 'M6 9l6 6 6-6',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  close: 'M6 6l12 12M18 6L6 18',
  alert: 'M12 9v4m0 4h0M10.3 4.3 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-14v5l3.5 2',
  doc: 'M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm7 0v5h5',
  payout: 'M3 8h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8zm0 0 2-4h14l2 4M12 12v4m-2-2h4',
  flag: 'M5 21V4m0 0 9 0 -1.5 4 1.5 4H5',
  insurance: 'M12 3l7 3v5c0 4.4-3 8.4-7 9.5-4-1.1-7-5.1-7-9.5V6l7-3zm-2.5 8.5 2 2 3.5-4',
  return: 'M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',
  handshake: 'M12 7 9 4 3 8v6l3 3 2-2 2 2 2-2 2 2 3-3V8l-6-4-3 3',
  logo: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
  swap: 'M8 3 4 7l4 4M4 7h13M16 21l4-4-4-4M20 17H7',
  filter: 'M3 5h18l-7 8v6l-4-2v-4L3 5z',
  trend: 'M3 17l6-6 4 4 7-7M14 8h7v7',
  star2: 'M12 4l1.8 3.6L18 8l-3 3 .7 4L12 13.4 8.3 15 9 11 6 8l4.2-.4L12 4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c0-3.3 3.1-6 7-6s7 2.7 7 6',
  inbox: 'M3 13h5l1 3h6l1-3h5M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6L5 5z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z',
  list: 'M8 6h13M8 12h13M8 18h13M3.5 6h0M3.5 12h0M3.5 18h0',
  pulse: 'M2 12h4l2.5-7 4.5 14 2.5-7H22',
  database: 'M12 7c4.4 0 8-1.1 8-2.5S16.4 2 12 2 4 3.1 4 4.5 7.6 7 12 7zm8-2.5v15c0 1.4-3.6 2.5-8 2.5s-8-1.1-8-2.5v-15M4 11.5c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5',
  wallet: 'M3 7a2 2 0 0 1 2-2h12v3M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3M21 11h-4a2 2 0 0 0 0 4h4a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z',
  refresh: 'M20 11a8 8 0 1 0-2 5.3M20 4v5h-5',
  history: 'M3.5 9A9 9 0 1 1 3 12m0-3v3h3m6-3v3.5l2.5 1.5',
  mute: 'M18 8a6 6 0 0 0-9.3-5M6 8c0 7-3 9-3 9h13M3 3l18 18M13.7 21a2 2 0 0 1-3.4 0',
  signature: 'M4 20l4-1L20 7a2 2 0 0 0-3-3L5 16l-1 4zM14 6l3 3',
  chain: 'M9 15l6-6M10.5 6.5l1.5-1.5a4 4 0 0 1 5.5 5.5l-1.5 1.5M13.5 17.5l-1.5 1.5a4 4 0 0 1-5.5-5.5l1.5-1.5',
  sliders: 'M4 7h9M18 7h2M4 12h2M11 12h9M4 17h7M16 17h4M14 5v4M6 10v4M12 15v4',
  play: 'M7 5l11 7-11 7V5z',
  stop: 'M7 7h10v10H7z',
  download: 'M12 4v10m-4-4 4 4 4-4M5 19h14',
  wand: 'M15 4l1.2 2.8L19 8l-2.8 1.2L15 12l-1.2-2.8L11 8l2.8-1.2zM5 14l.8 1.8L7.6 16.6 5.8 17.4 5 19l-.8-1.6L2.4 16.6 4.2 15.8z',
  parkbox: 'M5 5h14v14H5zM9.5 9.5h3.5a1.8 1.8 0 0 1 0 3.6H9.5V16M9.5 9.5V16',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.8 4 9-.2 3.2-1.5 6.5-4 9-2.5-2.5-3.8-5.8-4-9 .2-3.2 1.5-6.5 4-9z',
  trash: 'M5 7h14M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m1 0v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V7M10 11v5m4-5v5',
  copy: 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
};

function Icon({ name, size = 18, stroke = 1.6, color = 'currentColor', style, fill = 'none' }) {
  const d = ICON_PATHS[name] || ICON_PATHS.dashboard;
  return React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: fill,
    stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
    style: { flexShrink: 0, display: 'block', ...style },
  }, React.createElement('path', { d }));
}

// Star mark — Heelar's four-pointed North Star, filled
function StarMark({ size = 22, color = 'var(--cc-accent)' }) {
  return React.createElement('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: color },
    React.createElement('path', { d: 'M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z' })
  );
}

window.Icon = Icon;
window.StarMark = StarMark;
