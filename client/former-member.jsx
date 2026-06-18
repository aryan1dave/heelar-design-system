/* global React */
// ════════════════════════════════════════════════════════════
// CD-28-R · THE FORMER MEMBER — one component, used everywhere a
// deleted person's trace survives. Sessions delivered and notes
// retained per the deletion map; the name and face are gone. They
// render, consistently, as a neutral avatar + "A former member".
//   <FormerMember />                     avatar + "A former member"
//   <FormerMember size={34} />           sized neutral avatar + label
//   <FormerMember label={false} />       avatar only (faces / dense rows)
//   <FormerMember note="left the circle" /> a quiet sub-line
// Self-injects .fmbr-* CSS (logical properties; portable token fallbacks).
// ════════════════════════════════════════════════════════════
(function fmbrCss(){
  if (document.getElementById('fmbr-css')) return;
  const s = document.createElement('style'); s.id = 'fmbr-css';
  s.textContent = `
.fmbr { display:inline-flex; align-items:center; gap:10px; min-inline-size:0; }
.fmbr-av { display:grid; place-items:center; border-radius:50%; background:var(--bg-subtle,#f1ece1); color:var(--fg-4,#8a8273); flex-shrink:0; }
.fmbr-av svg { inline-size:58%; block-size:58%; }
.fmbr-mid { min-inline-size:0; }
.fmbr-name { font-size:13.5px; font-weight:500; font-style:italic; color:var(--fg-3,#575144); }
.fmbr-note { font-size:11.5px; color:var(--fg-4,#8a8273); margin-block-start:1px; }
`;
  document.head.appendChild(s);
})();

function FormerMember({ size = 38, label = true, note = null, className = '' }) {
  return (
    <span className={"fmbr " + className}>
      <span className="fmbr-av" style={{ inlineSize: size, blockSize: size }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.4" /><path d="M5 20c.6-3.6 3.2-5.6 7-5.6s6.4 2 7 5.6" /></svg>
      </span>
      {label && <span className="fmbr-mid"><span className="fmbr-name">A former member</span>{note && <span className="fmbr-note">{note}</span>}</span>}
    </span>
  );
}

window.FormerMember = FormerMember;
