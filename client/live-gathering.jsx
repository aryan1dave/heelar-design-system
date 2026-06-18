/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Live gathering · the threshold (before) + the return (after).
// Heelar AROUND the room — the room itself runs elsewhere and is out of
// scope. Dark, calm, in the lobby idiom. Format-aware: solo vs group.
// ════════════════════════════════════════════════════════════
const LGI = {
  star:(p={})=><svg viewBox="0 0 1024 1024" fill="currentColor" {...p}><path d="M512.544 0C512.544 0 526.976 123.282 577.803 235.746C601.374 287.9 663.51 359.07 701.284 393.96C803.783 488.634 1024 505.18 1024 505.18C1024 505.18 841.894 551.407 730.907 611.252C667.978 653.332 633.289 709.039 610.526 752.886C556.123 857.678 512.277 1024 512.277 1024C512.277 1024 496.665 860.718 425.828 751.767C392.382 700.327 352.853 644.903 298.785 611.809C167.551 531.482 0 504.95 0 504.95C0 504.95 200.95 488.691 297.598 415.867C360.722 368.302 387.94 344.925 427.103 275.683C480.425 181.409 512.544 0 512.544 0Z"/></svg>,
  mic:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11v1a7 7 0 0 1-14 0v-1M12 19v3"/></svg>,
  cam:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>,
  net:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a16 16 0 0 1 20 0"/></svg>,
  spk:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>,
  check:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6 9 17l-5-5"/></svg>,
  warn:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  arr:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  clock:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  pen:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>,
  cal:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  refresh:(p={})=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 4v4h-4"/></svg>,
};
const DICO = { cam: LGI.cam, mic: LGI.mic, net: LGI.net, spk: LGI.spk };

// the orb — practitioner face (solo) or a gathering cluster (group)
function LgOrb({ d, dim }) {
  if (d.format === 'group') {
    return (
      <div className={"lg-cluster" + (dim ? ' dim' : '')}>
        {d.here.slice(0, 5).map((m, i) => <img key={i} src={m.img} alt="" style={{ '--i': i }} />)}
        <span className="lg-cluster-more">+{d.hereMore}</span>
      </div>
    );
  }
  return (
    <div className={"lg-orb" + (dim ? ' dim' : '')}><img src={d.practitioner.portrait} alt="" /></div>
  );
}

function LgShell({ d, children, foot }) {
  return (
    <div className="lg-host">
      <div className="lg-grain" />
      <div className="lg-top"><a className="lg-logo"><span className="lg-mark"><LGI.star /></span>Heelar</a></div>
      <div className="lg-body">{children}</div>
      {foot && <div className="lg-foot">{foot}</div>}
    </div>
  );
}

// ── A · THRESHOLD ──────────────────────────────────────────
function LiveThreshold({ stage = 'arrival', format = 'solo' }) {
  const d = format === 'group' ? window.LG_GROUP : window.LG_SOLO;
  const p = d.practitioner;
  const group = format === 'group';

  // ── arrival / pre-join ──
  if (stage === 'arrival') return (
    <LgShell d={d} foot={<>Your camera and mic stay off until you choose to join.{!group && ' This hour is never recorded.'}</>}>
      <div className="lg-eyebrow"><span className="lg-bd" />{group ? 'The circle is gathering' : 'Your hour is near'}</div>
      <LgOrb d={d} />
      <h2 className="lg-h">{group ? <>{d.title}</> : <>Your hour with <em>{p.first}</em></>}</h2>
      <div className="lg-status">{group
        ? <>Theo will open the room shortly. Find your seat — there’s no rush.</>
        : <>A few quiet minutes before you meet. Arrive as you are.</>}</div>
      <div className="lg-meta">
        <span className="lg-meta-i"><LGI.clock />{d.startsLabel}</span>
        <span className="lg-meta-i"><LGI.cam />{d.duration}</span>
        {group && <span className="lg-meta-i"><LGI.star />{d.seats}</span>}
      </div>
      <button className="lg-cta">{group ? 'Check your device & settle in' : 'Check your device'}<LGI.arr /></button>
    </LgShell>
  );

  // ── too early (before the join window) ──
  if (stage === 'early') return (
    <LgShell d={d} foot="You can run your device check now, so you’re ready the moment it opens.">
      <div className="lg-eyebrow"><span className="lg-bd hold" />Not open yet</div>
      <LgOrb d={d} dim />
      <h2 className="lg-h">{group ? <>{d.title}</> : <>Your hour with <em>{p.first}</em></>}</h2>
      <div className="lg-countdown"><span className="lg-cd-n">11</span><span className="lg-cd-u">min</span><span className="lg-cd-sep">:</span><span className="lg-cd-n">42</span><span className="lg-cd-u">sec</span></div>
      <div className="lg-status">Join opens shortly before {group ? 'the circle' : 'your session'} begins.</div>
      <button className="lg-cta ghost"><LGI.cam />Run device check while you wait</button>
    </LgShell>
  );

  // ── device & connection check (pass) ──
  if (stage === 'device' || stage === 'devicefail') {
    const fail = stage === 'devicefail';
    const rows = fail ? window.LG_DEVICE_FAIL : window.LG_DEVICE;
    return (
      <LgShell d={d} foot="Nothing is shared until you join. We test on your device only.">
        <div className="lg-eyebrow"><span className={"lg-bd" + (fail ? ' warn' : '')} />{fail ? 'One thing to fix' : 'You’re good to go'}</div>
        <h2 className="lg-h">{fail ? <>Let’s sort your <em>mic</em></> : <>Everything’s <em>working</em></>}</h2>
        <div className="lg-status">{fail
          ? <>No one should enter a gathering with broken sound. Let’s fix it before you go in.</>
          : <>Camera, mic, and connection all tested — on your device only.</>}</div>
        <div className="lg-devices">
          {rows.map(r => {
            const I = DICO[r.id] || LGI.cam;
            return (
              <div key={r.id} className={"lg-dev " + r.state}>
                <span className="lg-dev-ico"><I /></span>
                <div className="lg-dev-mid"><span className="lg-dev-l">{r.label}</span><span className="lg-dev-s">{r.sub}</span>{r.fix && <span className="lg-dev-fix">{r.fix}</span>}</div>
                <span className={"lg-dev-flag " + r.state}>{r.state === 'ok' ? <LGI.check /> : <LGI.warn />}</span>
              </div>
            );
          })}
        </div>
        {fail
          ? <div className="lg-dev-actions"><button className="lg-cta ghost"><LGI.refresh />Test again</button><button className="lg-textbtn">Choose another microphone</button></div>
          : <button className="lg-cta">{group ? 'Join the circle when ready' : 'Join when ready'}<LGI.arr /></button>}
      </LgShell>
    );
  }

  // ── permission denied (browser blocked cam/mic) ──
  if (stage === 'permission') return (
    <LgShell d={d} foot="We only use your camera and mic during the gathering — never before, never after.">
      <div className="lg-eyebrow"><span className="lg-bd warn" />Permission needed</div>
      <div className="lg-perm-mark"><LGI.cam /></div>
      <h2 className="lg-h">Heelar needs your <em>camera & mic</em></h2>
      <div className="lg-status">Your browser has them blocked. Tap the camera icon in the address bar and choose “Allow” — then we’ll test everything for you.</div>
      <div className="lg-perm-steps">
        <div className="lg-perm-step"><span>1</span><span className="lg-perm-step-t">Find the camera icon in your browser’s address bar</span></div>
        <div className="lg-perm-step"><span>2</span><span className="lg-perm-step-t">Choose “Allow” for Heelar</span></div>
        <div className="lg-perm-step"><span>3</span><span className="lg-perm-step-t">Come back here — we’ll check it’s working</span></div>
      </div>
      <button className="lg-cta ghost"><LGI.refresh />I’ve allowed it — try again</button>
    </LgShell>
  );

  // ── waiting to be admitted (host-admits) ──
  if (stage === 'waiting') return (
    <LgShell d={d} foot={group ? 'Others are waiting with you. The circle opens together.' : 'Your camera and mic are off. This hour is never recorded.'}>
      <div className="lg-eyebrow"><span className="lg-bd" />Waiting room</div>
      <div className="lg-orbwrap"><LgOrb d={d} /><span className="lg-ring" /><span className="lg-ring r2" /></div>
      <h2 className="lg-h">{group ? <>{p.first} is opening <em>the circle</em></> : <>{p.first} will let you <em>in shortly</em></>}</h2>
      <div className="lg-status">{group
        ? <>The room opens for everyone at once. Settle in — you’re in the right place.</>
        : <>She’s finishing up with the moment before. Settle in — take a breath.</>}</div>
      <div className="lg-wait-dots"><span /><span /><span /></div>
    </LgShell>
  );

  // ── handoff into the room (continuous, calm) ──
  if (stage === 'handoff') return (
    <LgShell d={d}>
      <div className="lg-handoff">
        <div className="lg-handoff-glow" />
        <LgOrb d={d} />
        <div className="lg-handoff-t">{group ? <>Stepping into <em>the circle</em></> : <>Stepping into your hour with <em>{p.first}</em></>}</div>
        <div className="lg-wait-dots soft"><span /><span /><span /></div>
      </div>
    </LgShell>
  );

  // ── join failed / connection dropped ──
  if (stage === 'joinfailed') return (
    <LgShell d={d} foot="If this keeps happening, we’ll help you rebook or refund — you won’t be left stuck.">
      <div className="lg-eyebrow"><span className="lg-bd warn" />Lost connection</div>
      <LgOrb d={d} dim />
      <h2 className="lg-h">The connection <em>dropped</em></h2>
      <div className="lg-status">{group ? <>The circle is still gathered.</> : <>{p.first} is still there.</>} This happens — your place is held. Let’s get you back in.</div>
      <div className="lg-dev-actions"><button className="lg-cta"><LGI.refresh />Rejoin now<LGI.arr /></button><button className="lg-textbtn">Something’s wrong — get help</button></div>
    </LgShell>
  );

  // ── loading skeleton ──
  if (stage === 'loading') return (
    <LgShell d={d}>
      <span className="lg-sk lg-sk-eye" />
      <span className="lg-sk lg-sk-orb" />
      <span className="lg-sk lg-sk-h" />
      <span className="lg-sk lg-sk-s" />
    </LgShell>
  );

  return null;
}

// ── B · THE RETURN (after the room) ──────────────────────────
function LiveReturn({ format = 'solo' }) {
  const d = format === 'group' ? window.LG_GROUP : window.LG_SOLO;
  const p = d.practitioner;
  const group = format === 'group';
  return (
    <div className="lg-host return">
      <div className="lg-grain" />
      <div className="lg-top"><a className="lg-logo"><span className="lg-mark"><LGI.star /></span>Heelar</a></div>
      <div className="lg-body">
        <div className="lg-eyebrow"><span className="lg-bd" />{group ? 'The circle has closed' : 'Your hour is complete'}</div>
        <LgOrb d={d} />
        <h2 className="lg-h">{group ? <>You sat with <em>the circle</em></> : <>That was your hour with <em>{p.first}</em></>}</h2>
        <div className="lg-status">{group
          ? <>However it landed, you showed up and stayed. That matters. Take a moment before the day comes back.</>
          : <>However it landed, you gave yourself this. Take a moment before the day comes back.</>}</div>

        <div className="lg-return-card">
          <div className="lg-rc-reflect">
            <div className="lg-rc-eye"><LGI.pen />A line for after</div>
            <div className="lg-rc-prompt">{group ? 'What are you carrying out of the room?' : 'What stayed with you?'}</div>
            <button className="lg-rc-write">Write it in your journal<LGI.arr /></button>
          </div>
          <div className="lg-rc-house">
            {group
              ? <div className="lg-rc-next"><LGI.cal /><div><span className="lg-rc-next-l">Your next circle</span><span className="lg-rc-next-v">{d.nextDate}</span></div></div>
              : <div className="lg-rc-next"><LGI.refresh /><div><span className="lg-rc-next-l">Find time again</span><span className="lg-rc-next-v">Book another hour with {p.first}</span></div></div>}
            <div className="lg-rc-moved"><LGI.check />Moved to your past bookings</div>
          </div>
        </div>
        <button className="lg-textbtn light">Back to Today</button>
      </div>
    </div>
  );
}

Object.assign(window, { LiveThreshold, LiveReturn });
