/* COURSE DETAIL — refined v2.
   • 5-image hero bento (course materials, journal, audio, etc.)
   • Rail terminates after curriculum; subsequent sections full-width
   • Magazine flow for "the practice" / pedagogy
   • Practitioner-entered fields surfaced: prerequisites, accessibility,
     cohort details, refund, languages */

const CourseDetail = () => {
  const practitioner = {
    name: 'Tomás Vidal',
    role: 'Mindfulness Teacher · Author of "The Quiet Hour"',
    portrait: 'assets/portrait-3.jpg',
  };
  const [open, setOpen] = React.useState(0);
  const modules = [
    { n: 'i.', lbl: 'WEEK 01', t: 'The pace before the practice', meta: '4 lessons · 38 min', les: [
      { ic: 'video', t: 'Why we begin slowly', d: '6:12' },
      { ic: 'video', t: 'A breath you already know', d: '8:40' },
      { ic: 'mic', t: 'Audio practice — landing', d: '12:00' },
      { ic: 'book', t: 'Reflection — one page, no rules', d: '10 min' },
    ]},
    { n: 'ii.', lbl: 'WEEK 02', t: 'Ground first, story second', meta: '5 lessons · 52 min', les: [
      { ic: 'video', t: 'The body as first responder', d: '9:20' },
      { ic: 'video', t: 'Naming the floor of the chest', d: '7:45' },
      { ic: 'mic', t: 'Audio practice — body scan', d: '14:00' },
      { ic: 'mic', t: 'Audio practice — orienting', d: '11:30' },
      { ic: 'book', t: 'Reflection — what your shoulders know', d: '10 min' },
    ]},
    { n: 'iii.', lbl: 'WEEK 03', t: 'Working with the part that hurries', meta: '4 lessons · 41 min', les: [
      { ic: 'video', t: 'The hurry is information', d: '8:00' },
      { ic: 'video', t: 'A pause that holds', d: '7:15' },
      { ic: 'mic', t: 'Audio practice — slowing the exhale', d: '15:00' },
      { ic: 'book', t: 'Reflection — letter to the rusher', d: '10 min' },
    ]},
    { n: 'iv.', lbl: 'WEEK 04', t: 'When grief moves in the body', meta: '5 lessons · 56 min', les: [
      { ic: 'video', t: 'Grief is not a problem to solve', d: '11:00' },
      { ic: 'video', t: 'Where grief lives this week', d: '9:00' },
      { ic: 'mic', t: 'Audio practice — held grief', d: '18:00' },
      { ic: 'mic', t: 'Audio practice — soft return', d: '8:00' },
      { ic: 'book', t: 'Reflection — three small honourings', d: '10 min' },
    ]},
    { n: 'v.', lbl: 'WEEK 05', t: 'A friendlier inner narrator', meta: '4 lessons · 44 min', les: [
      { ic: 'video', t: 'The voice you forgot you chose', d: '9:30' },
      { ic: 'video', t: 'Speaking to yourself like someone you love', d: '8:50' },
      { ic: 'mic', t: 'Audio practice — kinder phrasing', d: '14:40' },
      { ic: 'book', t: 'Reflection — rewriting the loop', d: '11 min' },
    ]},
    { n: 'vi.', lbl: 'WEEK 06', t: 'Carrying the practice forward', meta: '3 lessons · 32 min', les: [
      { ic: 'video', t: 'A practice for after the course', d: '10:00' },
      { ic: 'mic', t: 'Audio practice — the closing breath', d: '12:00' },
      { ic: 'book', t: 'Letter — the next six weeks', d: '10 min' },
    ]},
  ];

  return (
    <article className="dpPage" data-screen-label="02 Course detail">
      <AppNav active="discover" />
      <div className="dpWrap">
        <BackRow to="Courses" kind="course" />
        <IssueLine kind="Course" issue="Six weeks" date="Self-paced" />
      </div>

      <header className="dpHero">
        <div className="dpWrap">
          <div className="eyebrow"><span className="dot"></span>SELF-PACED COURSE · 6 WEEKS</div>
          <h1 className="title">Coming back to the <em>body</em>, slowly.</h1>
          <p className="standfirst">A six-week somatic curriculum for the over-thinker. Twenty-five short lessons, a pace you set, and one question waiting at the end of every week.</p>
          <div className="factrow">
            <div className="fact"><span className="k">LENGTH</span><span className="v">6 weeks · <em>self-paced</em></span></div>
            <div className="fact"><span className="k">LESSONS</span><span className="v">25 · 4h 23m</span></div>
            <div className="fact"><span className="k">PRACTICES</span><span className="v">11 audio guides</span></div>
            <div className="fact"><span className="k">FORMAT</span><span className="v">Video + audio + journal</span></div>
            <div className="fact"><span className="k">LANGUAGE</span><span className="v">EN, ES, PT</span></div>
          </div>
        </div>
      </header>

      <div className="dpWrap">
        <div className="dpBento" style={{gridAutoRows: '142px'}}>
          <div className="tile c6 r4 lab">
            <img src="assets/cover-bali.jpg" alt="The Quiet Hour journal" />
            <div className="cap">The Quiet Hour · printed companion</div>
            <button className="viewAll">
              <Icon name="search" size={12} />
              View all 9 photos
            </button>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-2.jpg" alt="" />
            <div className="cap">Filmed in soft natural light</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-5.jpg" alt="" />
            <div className="cap">Audio practices · 11 guides</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-1.jpg" alt="" />
            <div className="cap">A page at a time</div>
          </div>
          <div className="tile c3 r2 lab">
            <img src="assets/tile-6.jpg" alt="" />
            <div className="cap">Cohort space · twelve people</div>
          </div>
        </div>
      </div>

      {/* PART 1 — Railed */}
      <div className="dpWrap dpBody">
        <main>
          <BylineRow practitioner={practitioner} />

          <Highlights items={[
            { icon: 'leaf', title: 'Pace, not progress', body: 'Twenty-five lessons sized for an unhurried week. No streaks. No nudges. Yours when you want them.' },
            { icon: 'mic', title: 'Eleven audio practices', body: 'Recorded by Tomás. Headphones make a world of difference. Most are under fifteen minutes.' },
            { icon: 'book', title: 'A printed companion', body: 'A 64-page journal arrives in the post in week one — for the prompts that want a pen, not a screen.' },
          ]} />

          <Sec num="01 — THE INVITATION" title='What this <em>course</em> is for.'
               lede="If you've tried meditation apps and found them oddly noisy, if you can read about the body but not yet feel it — this is built for that exact gap.">
            <p>"Coming back to the body" is the long-form companion to Tomás's 1:1 work. Six weeks, twenty-five short lessons, eleven recorded practices, and a single sentence at the close of each week — your prompt, the only homework that exists here.</p>
            <p>You move at your own pace. The course doesn't notify you, doesn't track your streak, doesn't ask you to do anything yesterday. It waits, the way a good teacher waits — patiently, without watching the clock.</p>
          </Sec>

          <Sec num="02 — CURRICULUM" title="The <em>six weeks</em>, in order.">
            <div className="dpCur">
              {modules.map((m, i) => (
                <div className={'dpMod' + (open === i ? '' : ' collapsed')} key={i}>
                  <div className="head" onClick={() => setOpen(open === i ? -1 : i)}>
                    <div className="n">{m.n}</div>
                    <div className="info">
                      <div className="lbl">{m.lbl}</div>
                      <div className="t">{m.t}</div>
                    </div>
                    <div style={{display:'flex', alignItems:'center', gap:14}}>
                      <span className="meta">{m.meta}</span>
                      <Icon name="chev" size={14} className="chev" />
                    </div>
                  </div>
                  <div className="body">
                    {m.les.map((l, j) => (
                      <div className="les" key={j}>
                        <div className="ic"><Icon name={l.ic} size={16} /></div>
                        <span>{l.t}</span>
                        <span className="dur">{l.d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Sec>
        </main>

        <aside className="dpRail">
          <div className="dpBook">
            <div className="priceLine">
              <span className="price">$220</span>
              <span className="unit">· lifetime access</span>
              <button className="save" aria-label="Save"><Icon name="heart" size={16} /></button>
            </div>
            <div className="help"><Icon name="spark" size={14} /> 96% of students finish — at their own pace.</div>

            <div style={{display:'flex', flexDirection:'column', gap:8, padding:'12px 0', borderTop:'1px solid var(--sand-200)'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
                <span style={{fontSize:11, letterSpacing:'0.16em', textTransform:'uppercase', color:'var(--sand-500)', fontWeight:600}}>NEXT COHORT</span>
                <span style={{fontSize:13, color:'var(--ink-900)', fontWeight:500}}>OCT 14 · 12 LEFT</span>
              </div>
              <div style={{fontSize:13, color:'var(--ink-700)', lineHeight:1.55}}>Optional. Twelve people, six weeks, no public chat. You can also start the course solo today.</div>
            </div>

            <button className="dpCta">Begin the course</button>
            <button className="dpCta outline" style={{marginTop:8}}>Join the October cohort</button>

            <div className="dpTrust">
              <div className="t"><Icon name="download" size={14}/><span>Lifetime access · download every audio practice</span></div>
              <div className="t"><Icon name="book" size={14}/><span>Printed journal posted in week one</span></div>
              <div className="t"><Icon name="check" size={14}/><span>30-day refund, no questions asked</span></div>
            </div>
          </div>
        </aside>
      </div>

      {/* PART 2 — Full-width */}
      <div className="dpFull">

        <section className="dpSec">
          <div className="secNum">03 — THE PRACTICE</div>
          <h2>The <em>pedagogy</em> in plain words.</h2>
          <div className="dpFlow" style={{marginTop: 24}}>
            <div className="body">
              <p className="lede" style={{marginBottom: 24}}>Tomás teaches by removing things, not adding them. The course is structured the way a slow cookbook is structured — fewer ingredients, longer waits, a deeper result.</p>
              <p>Each week opens with a five-minute video — a single idea, sometimes a single sentence. Then the audio practice. Then a quiet day. Then, if it's still alive in you, the second video. The course was designed to be done in a week, but most students take twelve.</p>
              <p>There's no quiz. There's no progress bar. There is one prompt at the end of each week, written longhand in the journal that arrives in the post in week one. The journal is small, dark green, and pleasant to hold — Tomás's idea, against the team's better judgement, and right.</p>
            </div>
            <aside className="side">
              <img src="assets/tile-2.jpg" alt="Course materials" />
              <div className="cap">"Five minutes is enough. The week does the rest."</div>
            </aside>
          </div>
        </section>

        <div className="dpQuote">
          <div className="mark">"</div>
          <blockquote>I expected a course. I got a slower week. Six of them. I didn't know that was the thing I needed.</blockquote>
          <cite>Liana K. — graduated cohort 04</cite>
        </div>

        {/* WHO IT'S FOR + PREREQUISITES */}
        <section className="dpSec">
          <div className="secNum">04 — IS THIS FOR YOU?</div>
          <h2>Who tends to <em>find their way</em> here.</h2>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 32}}>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--royale-green)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="check" size={14}/> A natural fit
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">The over-reader</div><div className="s">You've read the books. You'd like to feel one of them now.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">The recovering achiever</div><div className="s">Streaks, badges, and notifications make rest harder.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">The grief-carrier</div><div className="s">Something is asking to be set down, slowly, in private.</div></div></div>
                <div className="it"><div className="ic"><Icon name="check" size={18}/></div><div><div className="t">The 1:1 graduate</div><div className="s">A season of practice between sessions.</div></div></div>
              </div>
            </div>
            <div>
              <div style={{fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-700)', fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
                <Icon name="shield" size={14}/> Prerequisites & access
              </div>
              <div className="dpExpect" style={{gridTemplateColumns: '1fr'}}>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="check" size={18}/></div><div><div className="t">No prior experience needed</div><div className="s">Many students start here. Tomás teaches as if you're new.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="globe" size={18}/></div><div><div className="t">EN, ES, PT subtitles</div><div className="s">Audio in EN; full transcript provided.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="users" size={18}/></div><div><div className="t">Cohort spaces are optional</div><div className="s">You can take the entire course solo. The cohort is a quieter rhythm if you want one.</div></div></div>
                <div className="it"><div className="ic" style={{color: 'var(--ink-700)'}}><Icon name="shield" size={18}/></div><div><div className="t">Not a substitute for therapy</div><div className="s">Tomás is a teacher, not a clinician. He can suggest practitioners on Heelar if needed.</div></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="dpSec">
          <div className="secNum">05 — REVIEWS</div>
          <h2>What students <em>say</em> after.</h2>
          <div className="dpAcc">
            <div className="icon"><Icon name="lotus" size={56} /></div>
            <div className="body">
              <div className="lbl"><Icon name="check" size={12}/>HEELAR JOURNAL · COURSE OF THE MONTH (NOV 2025)</div>
              <div className="meta">Three thousand students across six cohorts. Tomás's first long-form course on Heelar.</div>
            </div>
            <div className="score">
              <div className="num">4.9</div>
              <div className="out">312 REVIEWS</div>
            </div>
          </div>

          <div className="dpRevs">
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-2.jpg" alt=""/></div><div><div className="nm">Eli S.</div><div className="dt">COHORT 06</div></div></div>
              <Stars n={5}/>
              <div className="body">By week three I was using the breath at red lights. By week six I was using it at funerals. It became a tool I keep close.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-1.jpg" alt=""/></div><div><div className="nm">Marisol G.</div><div className="dt">COHORT 05</div></div></div>
              <Stars n={5}/>
              <div className="body">The journal in the post made it real. The cohort space without comments made it bearable. Both choices, deliberate, felt like care.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-3.jpg" alt=""/></div><div><div className="nm">Reza A.</div><div className="dt">COHORT 04</div></div></div>
              <Stars n={5}/>
              <div className="body">I dropped off in week two and came back in week eleven. Nothing scolded me. The course was just there, waiting.</div>
            </div>
            <div className="dpRev">
              <div className="top"><div className="av"><img src="assets/portrait-2.jpg" alt=""/></div><div><div className="nm">Whitney L.</div><div className="dt">COHORT 03</div></div></div>
              <Stars n={4}/>
              <div className="body">Tomás's voice does half the work. The other half is the silence he leaves in.</div>
            </div>
          </div>
        </section>

        {/* PRACTITIONER */}
        <section className="dpPrac">
          <div className="portrait"><img src="assets/portrait-3.jpg" alt="Tomás Vidal" /></div>
          <div className="body">
            <div className="lbl">YOUR TEACHER</div>
            <h3>Tomás <em>Vidal</em></h3>
            <div className="role">Mindfulness teacher · Author of "The Quiet Hour" (Penguin, 2023)</div>
            <p className="bio">Tomás teaches from a small studio in Lisbon. His work draws on contemplative practice, somatic therapy, and what he calls "the slow lineage" — teachers who refused to be in a hurry. The Quiet Hour was his first book; this course is its practical companion.</p>
            <div className="stats">
              <div className="stat"><div className="n">3,200</div><div className="l">STUDENTS</div></div>
              <div className="stat"><div className="n">4 yrs</div><div className="l">TEACHING</div></div>
              <div className="stat"><div className="n">4.9</div><div className="l">RATING</div></div>
              <div className="stat"><div className="n">EN · ES · PT</div><div className="l">LANGUAGES</div></div>
            </div>
            <div className="acts">
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>Read full profile</button>
              <button className="dpCta outline" style={{width:'auto', padding:'12px 22px', fontSize:14}}>Sample a lesson</button>
            </div>
          </div>
        </section>

        <section className="dpTtk">
          <div>
            <h4>How it works</h4>
            <div className="it"><Icon name="check" size={14}/><span>Lessons unlock weekly, but you set the pace.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Cohort spaces are optional and quiet by design.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>The journal posts within 7 days of enrolment.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>All audio is downloadable; lifetime access.</span></div>
          </div>
          <div>
            <h4>Refund</h4>
            <div className="it"><Icon name="check" size={14}/><span>30-day refund, no questions asked.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Sliding-scale spaces open monthly.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Gift a friend with a code at any time.</span></div>
          </div>
          <div>
            <h4>Practical details</h4>
            <div className="it"><Icon name="check" size={14}/><span>Captions in EN, ES, PT.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Journal ships internationally — included.</span></div>
            <div className="it"><Icon name="check" size={14}/><span>Lifetime access — no subscription, no renewal.</span></div>
            <a className="more" href="#">Read all FAQs →</a>
          </div>
        </section>

        <DpFoot />
      </div>

      <div className="dpMBar">
        <div className="price">$220<small>lifetime · 6 weeks</small></div>
        <button className="cta">Begin the course →</button>
      </div>
    </article>
  );
};

window.CourseDetail = CourseDetail;
