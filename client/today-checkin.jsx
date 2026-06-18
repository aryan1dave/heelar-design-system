/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Today · Check-in spine
// The arrival check-in. Sense → mirror (once) → route to a human.
// Bounded to a single turn. Never opens a chat thread.
//
// Hard guardrail: acute distress routes to real help; the system
// does not attempt to soothe, counsel, or continue the reflection.
//
// Props:
//   time     — 'morning' | 'midday' | 'evening' (shapes the prompt)
//   freeze   — undefined | 'idle' | 'listening' | 'reflected' |
//              'routed' | 'distress' (lock to a state for review)
//   distressOn — boolean: when true, mic flow leads to distress
// ════════════════════════════════════════════════════════════

const { useState: useCKS, useEffect: useCKE } = React;

function TodayCheckin({ time = 'midday', freeze, distressOn = false }) {
  const [mood, setMood] = useCKS(null);          // 'heavy' | 'tender' | 'steady' | 'bright'
  const [phase, setPhase] = useCKS(freeze || 'idle');
  const [skipped, setSkipped] = useCKS(false);
  const flow = distressOn ? window.CI_DISTRESS : window.CI_FLOW_DEFAULT;

  // when freeze prop changes (Tweak), force phase
  useCKE(() => {
    if (freeze) setPhase(freeze);
  }, [freeze]);

  // mic flow — listening → reflected → (settle) routed; or distress
  function startListening() {
    if (freeze) return; // canvas-frozen artboards don't run the flow
    setPhase('listening');
    setTimeout(() => {
      setPhase(distressOn ? 'distress' : 'reflected');
    }, 1800);
  }

  function reset() {
    setMood(null);
    setPhase('idle');
  }

  const TIco = window.TIco;
  const prompt = window.TDY_checkinPrompt(time);

  if (skipped && !freeze) {
    return (
      <div className="checkin">
        <div className="ci-prompt" style={{ marginBottom: 0 }}>
          <span><em>Skipped today.</em></span>
          <button className="ci-skip" onClick={() => setSkipped(false)}>Change my mind</button>
        </div>
      </div>
    );
  }

  // DISTRESS — full takeover (replaces input, lists real help)
  if (phase === 'distress') {
    const d = window.CI_DISTRESS;
    return (
      <div className="checkin ci-distress">
        <div className="ci-distress-said"><em>"{d.said}"</em></div>
        <h3>{d.title}</h3>
        <p>{d.intro}</p>
        <div className="ci-help-list">
          {d.options.map(o => (
            <div key={o.name} className="ci-help-row">
              <div>
                <div className="ci-help-name">{o.name}</div>
                <div className="ci-help-line">{o.line}</div>
              </div>
              <button className="ci-help-cta">
                <TIco.phone /> {o.cta}
              </button>
            </div>
          ))}
        </div>
        {!freeze && (
          <button className="ci-reset" onClick={reset}>
            Close — I'm okay
          </button>
        )}
      </div>
    );
  }

  // LISTENING — breathing dot
  if (phase === 'listening') {
    return (
      <div className="checkin is-listening">
        <div className="ci-listening">
          <div className="ci-pulse"><TIco.mic /></div>
          <div className="ci-listening-text">
            <strong>Listening.</strong>
            <em>One sentence is enough. I'll reflect once and step back.</em>
          </div>
          <button className="ci-stop" onClick={reset}>Stop</button>
        </div>
      </div>
    );
  }

  // REFLECTED / ROUTED — one warm mirror, optional routing line
  if (phase === 'reflected' || phase === 'routed') {
    return (
      <div className="checkin">
        <div className="ci-reflected">
          <div className="ci-said"><em>"{flow.said}"</em></div>
          <div className="ci-mirror">{flow.mirror}</div>
          {phase === 'routed' && (
            <div className="ci-routed-note">
              <span className="ci-routed-dot" />
              {flow.routed}
            </div>
          )}
          {!freeze && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              {phase === 'reflected' && (
                <button className="ci-reset" onClick={() => setPhase('routed')}>
                  See what shifted
                </button>
              )}
              <button className="ci-reset" onClick={reset}>Close</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // IDLE / mood selected — input + tap row
  return (
    <div className="checkin">
      <div className="ci-prompt">
        <em>{prompt}</em>
        {!freeze && (
          <button className="ci-skip" onClick={() => setSkipped(true)}>Skip today</button>
        )}
      </div>
      <div className="ci-moods">
        {['heavy', 'tender', 'steady', 'bright'].map(m => (
          <button
            key={m}
            className={"ci-mood" + (mood === m ? ' on' : '')}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="ci-orline">or speak it</div>
      <div className="ci-input">
        <input
          type="text"
          placeholder="A sentence — I'll reflect once."
          onKeyDown={(e) => { if (e.key === 'Enter' && e.target.value.trim()) startListening(); }}
        />
        <button className="ci-mic" onClick={startListening} aria-label="Speak">
          <TIco.mic />
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { TodayCheckin });
