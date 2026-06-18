/* global React */
// ════════════════════════════════════════════════════════════
// Heelar — Session page · part C
// Conversion-focused sections: voice sample, is-this-for-me,
// what arrives, FAQ, exchange (pricing + promise).
// ════════════════════════════════════════════════════════════
const { useState: useSPC, useEffect: useSPC_E } = React;

const SESSION_C = window.SESSION;
const AARON_C   = window.AARON;
const SIco_C    = window.SIco;

// ─── VOICE SAMPLE ───
const SVoice = () => {
  const [playing, setPlaying] = useSPC(false);
  const [pos, setPos] = useSPC(0);
  const dur = SESSION_C.voiceSample.durationSec;

  useSPC_E(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPos((p) => {
        if (p >= dur) { setPlaying(false); return 0; }
        return p + 0.25;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, dur]);

  const bars = SESSION_C.voiceSample.waveform;
  const progress = pos / dur;

  return (
    <section className="s-voice">
      <div className="s-voice-inner">
        <div className="s-voice-text">
          <div className="s-eye-center" style={{ alignSelf: "flex-start", justifyContent: "flex-start" }}>
            <span style={{ display: "none" }} />Aaron's voice
          </div>
          <h2 className="s-voice-h">
            Press play. <em>This is what an hour with Aaron sounds like.</em>
          </h2>
          <p className="s-voice-sub">
            For a practice that lives in breath, the voice is the whole instrument. <em>This is a single cue Aaron uses near the top of every hour</em> — a way of giving the body permission to set down what it walked in carrying.
          </p>
        </div>

        <div className="s-voice-card">
          <div className="s-voice-card-by">
            <div className="s-voice-av"><img src={AARON_C.portrait} alt="" /></div>
            <div className="s-voice-card-by-text">
              <span className="s-voice-card-name">{AARON_C.name}</span>
              <span className="s-voice-card-where">Ubud · 6 years on Heelar</span>
            </div>
            <span className="s-voice-card-tag">
              <span className="breath" />
              {playing ? "now playing" : "20 sec"}
            </span>
          </div>

          <div className="s-voice-wave">
            <button
              className="s-voice-play"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause" : "Play sample"}
            >
              {playing ? <SIco_C.pause /> : <SIco_C.play />}
            </button>
            <div className="s-voice-bars">
              {bars.map((h, i) => {
                const pct = (i + 0.5) / bars.length;
                const cls = "s-voice-bar" + (pct < progress ? " played" : "");
                return <span key={i} className={cls} style={{ height: `${Math.max(15, h * 100)}%` }} />;
              })}
            </div>
            <span className="s-voice-time">
              {Math.floor(pos).toString().padStart(2, "0")}/{dur}s
            </span>
          </div>

          <div className="s-voice-cap">
            "{SESSION_C.voiceSample.caption}"
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── IS THIS FOR ME ───
const SFitness = () => {
  const f = SESSION_C.fitness;
  const Card = ({ data, variant }) => (
    <div className={"s-fit-card" + (variant === "no" ? " no-card" : "")}>
      <span className={"s-fit-tag" + (variant === "no" ? " no" : variant === "ready" ? " yes-soft" : "")}>
        {data.tag}
      </span>
      <h3 className="s-fit-title" dangerouslySetInnerHTML={{ __html: data.title }} />
      <ul className="s-fit-list">
        {data.items.map((it, i) => <li key={i} className="s-fit-item">{it}</li>)}
      </ul>
    </div>
  );
  return (
    <section className="s-fitness">
      <div className="s-fitness-inner">
        <div className="s-fitness-head">
          <div className="s-eye-center">an honest fit-check</div>
          <h2>Is this <em>your hour?</em></h2>
        </div>
        <div className="s-fitness-grid">
          <Card data={f.yes} variant="yes" />
          <Card data={f.no} variant="no" />
          <Card data={f.ready} variant="ready" />
        </div>
      </div>
    </section>
  );
};

// ─── WHAT ARRIVES IN YOUR INBOX ───
const SArrives = () => {
  const a = SESSION_C.arrives;
  return (
    <section className="s-arrives">
      <div className="s-arrives-inner">
        <div className="s-arrives-head">
          <div className="s-eye-center">after you book</div>
          <h2>Three small things <em>arrive in your inbox</em></h2>
          <p>Nothing mysterious. Everything Aaron has built into the practice, shown ahead.</p>
        </div>

        <div className="s-arrives-grid">
          <div className="s-arrive">
            <span className="s-arrive-tag">Within a minute <em>· calendar invite</em></span>
            <div className="s-arrive-cal">
              <div className="s-arrive-cal-top">
                <span>{a.cal.day} · {a.cal.date}</span>
                <span className="day">8:30 — 9:30</span>
              </div>
              <div className="s-arrive-cal-body">
                <div className="s-arrive-cal-title">{a.cal.title}</div>
                {a.cal.rows.map((r, i) => (
                  <div key={i} className="s-arrive-cal-row">
                    {r.ic === "clock" ? <SIco_C.clock /> : <SIco_C.video />}
                    <span>{r.text}</span>
                    <em>{r.em}</em>
                  </div>
                ))}
              </div>
            </div>
            <p className="s-arrive-desc" dangerouslySetInnerHTML={{ __html: a.cal.desc }} />
          </div>

          <div className="s-arrive">
            <span className="s-arrive-tag">The morning of <em>· short intake</em></span>
            <div className="s-arrive-form">
              {a.form.questions.map((q, i) => (
                <div key={i} className="s-arrive-form-q">
                  <strong>{q.eyebrow}</strong>
                  {q.text}
                </div>
              ))}
            </div>
            <p className="s-arrive-desc" dangerouslySetInnerHTML={{ __html: a.form.desc }} />
          </div>

          <div className="s-arrive">
            <span className="s-arrive-tag">The morning after <em>· a note</em></span>
            <div className="s-arrive-note">
              <div className="s-arrive-note-head">
                <strong>From {a.note.from}</strong> · {a.note.subject}
              </div>
              <p className="s-arrive-note-body">"{a.note.preview}"</p>
            </div>
            <p className="s-arrive-desc" dangerouslySetInnerHTML={{ __html: a.note.desc }} />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── A FEW QUESTIONS — micro-FAQ ───
const SFaq = () => (
  <section className="s-faq">
    <div className="s-faq-inner">
      <div className="s-faq-head">
        <div className="s-eye-center">a few things Aaron's been asked</div>
        <h2>Quick answers, in <em>his voice</em></h2>
        <p>The questions most people send before they book.</p>
      </div>
      <div className="s-faq-list">
        {SESSION_C.faq.map((item, i) => (
          <div key={i} className="s-faq-item">
            <p className="s-faq-q">{item.q}</p>
            <p className="s-faq-a" dangerouslySetInnerHTML={{ __html: item.a }} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── THE EXCHANGE — pricing breakdown + promise ───
const SExchange = () => {
  const e = SESSION_C.exchange;
  const iconMap = {
    clock: SIco_C.clock, notes: SIco_C.notes, video: SIco_C.video,
    envelope: SIco_C.envelope, shield: SIco_C.shield, recordOff: SIco_C.recordOff,
    heart: SIco_C.heart, calendar: SIco_C.calendar,
  };
  return (
    <section className="s-exchange">
      <div className="s-exchange-inner">
        <div className="s-exchange-head">
          <div className="s-eye-center">the exchange</div>
          <h2>What <em>£{SESSION_C.price}</em> holds, and how we hold you</h2>
        </div>

        <div className="s-exchange-cols">
          <div className="s-exchange-price">
            <div className="s-exchange-eye">What's in the hour</div>
            <div className="s-exchange-rows">
              {e.rows.map((r, i) => {
                const Ic = iconMap[r.icon] || SIco_C.check;
                return (
                  <div key={i} className="s-exchange-row">
                    <span className="row-label">
                      <Ic />
                      {r.label}
                      {r.em && <em>· {r.em}</em>}
                    </span>
                    <span className="row-spacer" />
                    <span className={"row-val" + (r.val === "included" ? " included" : "")}>{r.val}</span>
                  </div>
                );
              })}
              <div className="s-exchange-row total">
                <span className="row-label">Total, per hour</span>
                <span className="row-spacer" />
                <span className="row-val">{e.total}</span>
              </div>
            </div>
          </div>

          <div className="s-exchange-promise">
            <div className="s-exchange-eye" style={{ marginBottom: 0 }}>How we hold you</div>
            {e.promises.map((p, i) => {
              const Ic = iconMap[p.icon] || SIco_C.heart;
              return (
                <div key={i} className="s-promise-card">
                  <div className="s-promise-mark"><Ic /></div>
                  <div className="s-promise-body">
                    <div className="s-promise-title">{p.title}</div>
                    <p className="s-promise-text" dangerouslySetInnerHTML={{ __html: p.text }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

window.SVoice = SVoice;
window.SFitness = SFitness;
window.SArrives = SArrives;
window.SFaq = SFaq;
window.SExchange = SExchange;
