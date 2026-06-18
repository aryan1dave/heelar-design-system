/* eslint-disable */
// Shared SVG icons — stroked, lucide-style, 1.5px default
const Icon = ({ d, size = 16, stroke = 1.5, children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
       width={size} height={size}>
    {d ? <path d={d} /> : children}
  </svg>
);

const Icons = {
  search:        ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>,
  bell:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></Icon>,
  message:       ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></Icon>,
  plus:          ({ size, stroke = 2 }) => <Icon size={size} stroke={stroke}><path d="M12 5v14M5 12h14" /></Icon>,
  back:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="m15 18-6-6 6-6" /></Icon>,
  arrowRight:    ({ size, stroke = 1.8 }) => <Icon size={size} stroke={stroke}><path d="M5 12h14M13 5l7 7-7 7" /></Icon>,
  arrowUpRight:  ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M7 17 17 7M8 7h9v9" /></Icon>,
  eye:           ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Icon>,
  phone:         ({ size, stroke }) => <Icon size={size} stroke={stroke}><rect x="5" y="2" width="14" height="20" rx="3" /><path d="M11 18h2" /></Icon>,
  trend:         ({ size, stroke = 2 }) => <Icon size={size} stroke={stroke}><path d="M3 17 9 11l4 4 8-8" /><path d="M16 7h5v5" /></Icon>,
  helpCircle:    ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></Icon>,
  collapse:      ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M9 4 4 12l5 8M15 4l5 8-5 8" /></Icon>,
  user:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>,
  users:         ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  twoPeople:     ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="9" cy="9" r="3.5" /><circle cx="16" cy="11" r="2.5" /><path d="M3 19a6 6 0 0 1 12 0M14 19a4 4 0 0 1 7 0" /></Icon>,
  bench:         ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="7" cy="8" r="2.5" /><circle cx="17" cy="8" r="2.5" /><path d="M3 18s1-5 4-5h10c3 0 4 5 4 5" /></Icon>,
  hybrid:        ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M3 12a9 9 0 0 1 18 0" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.5 18h7" /></Icon>,
  heart:         ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /></Icon>,
  body:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="12" cy="5" r="2" /><path d="M5 22V11a7 7 0 0 1 14 0v11M12 13v9" /></Icon>,
  mind:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><path d="M9 3a4 4 0 0 0-4 4v1a3 3 0 0 0-2 6 3 3 0 0 0 2 6v1a4 4 0 0 0 8 0V3a4 4 0 0 0-4 0z" /><path d="M16 6a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3" /></Icon>,
  soul:          ({ size, stroke }) => <Icon size={size} stroke={stroke}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></Icon>,
};

window.HSIcons = Icons;
