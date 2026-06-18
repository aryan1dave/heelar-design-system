/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — V3 DELIVERY & ATTENDANCE EDGE STATES (the live night)
// Client: the waiting/holding room, drop-&-rejoin, recording consent
//   at the threshold, late-join. Studio: running-late self-service,
//   the pre/post session wrapper, the in-person "Who came?" sheet.
// BBB owns the in-room video; these are the Heelar states AROUND it.
// Calm, money-honest, never blaming. Amber frames late/absent; green
// carries protection + presence.
// ════════════════════════════════════════════════════════════

const DIco = {
  dot:   (p={}) => <svg viewBox="0 0 24 24" fill="currentColor" {...p}><circle cx="12" cy="12" r="6"/></svg>,
  clock: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  check: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 13l4 4L19 7"/></svg>,
  rec:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/></svg>,
  shield:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>,
  wifi:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>,
  spinner:(p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M12 3a9 9 0 1 0 9 9" /></svg>,
  arrow: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  mic:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>,
  video: (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  note:  (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h3"/></svg>,
  pin:   (p={}) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
};

// ════ CLIENT · the room wrapper (dark stage, BBB lives inside) ════

// 1 · THE WAITING EXPERIENCE — countdown → join → host holding → T+3
function WaitingRoom({ stage = 'countdown' }) {
  const isHold = stage === 'holding', isLate = stage === 'late', isCountdown = stage === 'countdown', isReady = stage === 'ready';
  return (
    <div className="dlv-room">
      <div className={"dlv-eyebrow" + (isLate ? ' amber' : '')}>
        <span className="dlv-eye-dot" />
        {isCountdown ? 'Your session' : isReady ? 'Ready when you are' : isLate ? 'Held for you' : 'In the waiting room'}
      </div>
      <div className={"dlv-orb" + (isHold || isLate ? ' dim' : '')}><img src="https://i.pravatar.cc/240?img=44" alt="" /></div>
      <div className="dlv-room-name">Somatic unwinding</div>
      {isCountdown && <>
        <div className="dlv-count">10:00</div>
        <div className="dlv-room-status">The room opens 10 minutes before — with Luna Vargas at 2:00pm.</div>
      </>}
      {isReady && <>
        <div className="dlv-room-status">The room is open. Luna will be with you in a moment.</div>
        <button className="dlv-join"><DIco.arrow />Join now</button>
      </>}
      {isHold && <>
        <div className="dlv-room-status">Luna is on her way — settling in takes a moment sometimes. Take a breath; you’re in the right place.</div>
        <div className="dlv-breathe"><span /></div>
      </>}
      {isLate && <>
        <div className="dlv-room-status">Luna’s running late, and we’ve let her know. Your session is protected — if it can’t go ahead, you won’t be charged and we’ll find you a new time.</div>
        <div className="dlv-protect"><DIco.shield /><span>Your session is protected · no charge if it can’t run</span></div>
      </>}
      {(isReady || isCountdown) && (
        <div className="dlv-controls">
          <button className="dlv-ctl"><DIco.mic /></button>
          <button className="dlv-ctl"><DIco.video /></button>
        </div>
      )}
    </div>
  );
}

// 3 · DROP & REJOIN
function DropRejoin({ stage = 'dropped', group = false }) {
  if (stage === 'back') return (
    <div className="dlv-room is-live">
      {group && <div className="dlv-rejoin-toast"><DIco.check />Mia rejoined</div>}
      <div className="dlv-back"><span className="dlv-back-mark"><DIco.check /></span><div className="dlv-back-t">You’re back</div><div className="dlv-back-s">{group ? 'Right where the circle is.' : 'Luna kept your place.'}</div></div>
      <div className="dlv-live-strip"><span className="dlv-live-dot" />live · {group ? '6 here' : 'with Luna'}</div>
    </div>
  );
  return (
    <div className="dlv-room is-reconnect">
      <div className="dlv-reconnect-orb"><DIco.wifi /></div>
      <div className="dlv-room-name">Reconnecting you…</div>
      <div className="dlv-room-status">Your connection dropped — we’re bringing you back in. No need to do anything.</div>
      <div className="dlv-reconnect-dots"><span /><span /><span /></div>
    </div>
  );
}

// 4 · RECORDING CONSENT MOMENT (at the threshold)
function RecordingConsent({ kind = 'workshop' }) {
  const isGroup = kind === 'workshop';
  return (
    <div className="dlv-room is-consent">
      <div className="dlv-eyebrow"><span className="dlv-eye-dot" />Before you join</div>
      <div className="dlv-consent-card">
        <span className="dlv-consent-ico"><DIco.rec /></span>
        {isGroup ? <>
          <div className="dlv-consent-t">This workshop is recorded</div>
          <div className="dlv-consent-s">Imogen records this gathering so anyone who misses it can return to it. The recording is <strong>kept until 28 June</strong>, then deleted. Joining means you’re okay being part of it.</div>
        </> : <>
          <div className="dlv-consent-t">This session is never recorded</div>
          <div className="dlv-consent-s">Your 1:1 with Luna stays only between the two of you — nothing is kept.</div>
        </>}
      </div>
      <button className="dlv-join">{isGroup ? 'I understand · join the workshop' : 'Join your session'}</button>
      {isGroup && <div className="dlv-consent-foot">You can keep your camera off the whole time — many do.</div>}
    </div>
  );
}

// 7 · LATE JOIN (session underway)
function LateJoin() {
  return (
    <div className="dlv-room is-consent">
      <div className="dlv-eyebrow amber"><span className="dlv-eye-dot" />Already underway</div>
      <div className="dlv-orb"><img src="https://i.pravatar.cc/240?img=49" alt="" /></div>
      <div className="dlv-room-name">Singing-bowl gathering</div>
      <div className="dlv-room-status">The session’s underway — you can still slip in. Join quietly; Imogen has left the door open.</div>
      <button className="dlv-join"><DIco.arrow />Join quietly</button>
      <div className="dlv-consent-foot">Your mic starts muted, so you won’t interrupt.</div>
    </div>
  );
}

// ════ STUDIO · the session wrapper (light cards) ════

// 2 · RUNNING-LATE SELF-SERVICE
function RunningLate({ sent = false }) {
  return (
    <div className="dlv-scard">
      <div className="dlv-scard-head">
        <div className="dlv-scard-when"><span className="dlv-scard-time">2:00pm</span><span className="dlv-scard-dur">60 min · today</span></div>
        <div className="dlv-scard-info"><div className="dlv-scard-t">Somatic unwinding</div><div className="dlv-scard-s">1:1 with Sasha M.</div></div>
        <span className="dlv-scard-pill live"><span className="dlv-live-dot" />Room open</span>
      </div>
      {sent ? (
        <div className="dlv-late-sent"><DIco.check />Sasha’s been told: <strong>“Maya says: 5 minutes”</strong> — take your time.</div>
      ) : (
        <div className="dlv-late-actions">
          <button className="dlv-late-btn"><DIco.clock />Running 5 min late — tell them</button>
          <button className="dlv-scard-go">Open your room <DIco.arrow /></button>
        </div>
      )}
    </div>
  );
}

// 5 · PRE / POST SESSION WRAPPER
function SessionWrapper({ phase = 'pre' }) {
  if (phase === 'post') {
    const roster = [
      { name: 'Sasha M.', present: true }, { name: 'Devin R.', present: true },
      { name: 'Imani O.', present: true }, { name: 'Sam K.', present: false },
    ];
    return (
      <div className="dlv-scard wide">
        <div className="dlv-closeout-head"><div className="dlv-scard-t">Close out · Sound bath workshop</div><div className="dlv-scard-s">Saturday · 7:00pm · 4 booked</div></div>
        <div className="dlv-section-l">Who came?</div>
        <div className="dlv-roster">
          {roster.map((r, i) => (
            <div key={i} className="dlv-roster-row">
              <span className="dlv-roster-name">{r.name}</span>
              {r.present
                ? <span className="dlv-att present"><DIco.check />Present</span>
                : <span className="dlv-att absent">No-show · £45 charged per your policy <button className="dlv-waive">waive</button></span>}
            </div>
          ))}
        </div>
        <div className="dlv-section-l">A private note</div>
        <div className="dlv-note-box"><DIco.note /><span>Sasha asked about the grief circle — follow up. (Only you ever see this.)</span></div>
        <div className="dlv-processing"><DIco.spinner /><span>Recording processing — ready for attendees in about an hour.</span></div>
        <button className="dlv-scard-go full">Finish &amp; close out</button>
      </div>
    );
  }
  return (
    <div className="dlv-scard">
      <div className="dlv-scard-head">
        <div className="dlv-scard-when"><span className="dlv-scard-time">7:00pm</span><span className="dlv-scard-dur">90 min · tonight</span></div>
        <div className="dlv-scard-info"><div className="dlv-scard-t">Sound bath workshop</div><div className="dlv-scard-s">3 of 4 confirmed · here now</div></div>
        <span className="dlv-scard-pill soon">Starts soon</span>
      </div>
      <div className="dlv-pre-roster">
        {[['Sasha M.', true], ['Devin R.', true], ['Imani O.', true], ['Sam K.', false]].map(([n, here], i) => (
          <span key={i} className={"dlv-chip" + (here ? ' here' : '')}>{here && <DIco.check />}{n}</span>
        ))}
      </div>
      <button className="dlv-scard-go full">Open your room <DIco.arrow /></button>
    </div>
  );
}

// 6 · IN-PERSON "WHO CAME?" (the attendance machine)
function WhoCame() {
  const roster = [
    { name: 'Sasha M.', present: true }, { name: 'Devin R.', present: true },
    { name: 'Imani O.', present: true }, { name: 'Leah P.', present: true },
    { name: 'Sam K.', present: false },
  ];
  const here = roster.filter(r => r.present).length;
  return (
    <div className="dlv-scard wide">
      <div className="dlv-closeout-head">
        <div className="dlv-inperson-tag"><DIco.pin />In person · Kreuzberg studio</div>
        <div className="dlv-scard-t">Who came?</div>
        <div className="dlv-scard-s">Singing-bowl gathering · Saturday · {here} of {roster.length} present</div>
      </div>
      <div className="dlv-whocame-note">There’s no video to count for an in-person gathering — so this is the attendance record. Everyone’s marked present; tap anyone who didn’t make it.</div>
      <div className="dlv-roster">
        {roster.map((r, i) => (
          <div key={i} className="dlv-roster-row toggle">
            <span className="dlv-roster-name">{r.name}</span>
            <span className={"dlv-toggle" + (r.present ? ' on' : '')}><span className="dlv-toggle-knob" />{r.present ? 'Present' : 'Absent'}</span>
          </div>
        ))}
      </div>
      <button className="dlv-scard-go full">Save attendance</button>
      <div className="dlv-whocame-foot">This feeds no-show handling, completion, and the record — nothing is charged without it.</div>
    </div>
  );
}

Object.assign(window, {
  DlvWaitingRoom: WaitingRoom,
  DlvDropRejoin: DropRejoin,
  DlvRecordingConsent: RecordingConsent,
  DlvLateJoin: LateJoin,
  DlvRunningLate: RunningLate,
  DlvSessionWrapper: SessionWrapper,
  DlvWhoCame: WhoCame,
});
