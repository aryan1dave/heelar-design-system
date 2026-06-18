/* eslint-disable */
// ════════════════════════════════════════════════════════════════
// HEELAR — Creator specs · OFFERINGS
// session · course · workshop · circle · journey
// Each spec: { type, label, accent, soft, tagline, glyph, initial,
//   phases:[{name, render(d,set), done(d)}], summary(d) }
// The engine appends the shared Review phase and renumbers.
// ════════════════════════════════════════════════════════════════
const { Field:F, TextInput:TI, TextArea:TA, Chips:CH, Segmented:SG, OptionList:OL,
        Stepper:ST, ToggleRow:TR, Money:MO, DayPicker:DP, Upload:UP, ListBuilder:LB,
        Note:NT, PhaseIntro:PI, CCI:I } = window;

const PILLARS = [
  { id:"heart", label:"Heart", dot:true, color:"var(--accent-journey)" },
  { id:"body",  label:"Body",  dot:true, color:"var(--royale-green)" },
  { id:"mind",  label:"Mind",  dot:true, color:"var(--accent-circle)" },
  { id:"soul",  label:"Soul",  dot:true, color:"var(--accent-course)" },
];
const LEVELS = [{id:"anyone",label:"Anyone"},{id:"some",label:"Some experience"},{id:"deep",label:"Experienced"}];
const pillarLabel = (id) => (PILLARS.find(p=>p.id===id)||{}).label || "—";
const dayStr = (arr) => !arr||!arr.length ? "—" : arr.map(d=>d[0].toUpperCase()+d.slice(1,3)).join(" · ");

// ── shared phase builders ──
function IntentPhase({ noun, titlePh, taglinePh, intentPh }) {
  return {
    name: "Intent",
    done: (d) => !!d.title.trim(),
    render: (d, set) => (<>
      <PI eyebrow="phase 01 · intent" question={`What are you <em>holding</em> here?`}
          lede={`Begin with the essence — a working name, a line that tells someone what this is, and who it's for. The detail comes later.`} />
      <F label={`name this ${noun}`} required><TI title value={d.title} onChange={v=>set("title",v)} placeholder={titlePh} /></F>
      <F label="a short line for clients"><TI value={d.tagline} onChange={v=>set("tagline",v)} placeholder={taglinePh} /></F>
      <F label="anchor it to a pillar" hint="Helps the right people find it in discovery.">
        <CH options={PILLARS} value={d.pillar} onChange={v=>set("pillar",v)} />
      </F>
      <F label="who is this for"><TA minHeight={92} value={d.intent} onChange={v=>set("intent",v)} placeholder={intentPh} /></F>
      <F label="a cover image" opt hint="A still, warm photograph — it leads the listing.">
        <ImageField value={d.cover} onChange={v=>set("cover",v)} />
      </F>
    </>),
  };
}
function DescPhase({ noun, descPh, bulletPh, sugg = [] }) {
  return {
    name: "Description",
    done: (d) => !!d.description.trim(),
    render: (d, set) => (<>
      <PI eyebrow="phase 02 · description" question={`The fuller <em>picture</em>`}
          lede={`Speak to the feeling first. What happens inside ${noun==="journey"?"the arc":"the "+noun}, and what someone carries away.`} />
      <F label="the description" required><TA minHeight={150} value={d.description} onChange={v=>set("description",v)} placeholder={descPh} /></F>
      <F label="what to expect" hint="Short lines on the felt arc — a client reads them as the shape of your time together.">
        <ExpectationsField items={d.expectations} onChange={v=>set("expectations",v)} suggestions={sugg} max={6} />
      </F>
      <F label="before — anything to prepare"><TI value={d.prep} onChange={v=>set("prep",v)} placeholder="Wear something you can move in…" /></F>
      <F label="to have nearby"><TI value={d.bring} onChange={v=>set("bring",v)} placeholder="A blanket, a glass of water…" /></F>
      <F label="after — settling back"><TI value={d.aftercare} onChange={v=>set("aftercare",v)} placeholder="A slow walk, no screens for an hour…" /></F>
    </>),
  };
}
function ExchangePhase({ noun, perLabel }) {
  return {
    name: "Exchange",
    done: (d) => d.freeFirst || Number(d.price) > 0,
    render: (d, set) => (<>
      <PI eyebrow={`exchange`} question={`The <em>exchange</em>`} lede={`What someone offers in return. Heelar handles payment, refunds, and your protection.`} />
      <F label={`price ${perLabel||"per booking"}`} required>
        <MO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
      </F>
      <TR title="Offer the first one free" sub="A gentle door in — they only pay from the second." value={d.freeFirst} onChange={v=>set("freeFirst",v)} />
      <F label="if a client cancels">
        <Segmented options={[{id:"24h",label:"24h notice"},{id:"48h",label:"48h notice"},{id:"none",label:"Anytime"}]} value={d.cancelWindow} onChange={v=>set("cancelWindow",v)} />
      </F>
      <NT>Outside the window, a {d.cancelRefund==="full"?"full":"partial"} refund is on its way automatically — no awkward conversations.</NT>
    </>),
  };
}

// ════════════════════ SESSION ════════════════════
const SESSION = {
  type:"session", label:"Session", accent:"var(--royale-green)", soft:"var(--accent-session-soft)",
  tagline:"One person, one hour, one held moment.",
  initial:{ title:"A held hour", tagline:"Sixty minutes for the body to soften.", pillar:"body", cover:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop", intent:"For anyone carrying the week in their shoulders — no experience needed, only the willingness to slow down.", description:"",
    expectations:["You'll be welcomed in, settled, given a moment to arrive.","We move gently between breath, body, and stillness.","You'll leave with one practice to carry forward."],
    prep:"", bring:"", aftercare:"", shape:"1on1", modality:"online", duration:60, capacity:6, level:"anyone",
    venueName:"", advance:"4w", days:["mon","tue","wed","thu","fri"], start:"09:00", end:"17:00", leadTime:"12h",
    bufferBefore:15, bufferAfter:15, price:"60", currency:"GBP", freeFirst:false, cancelWindow:"24h", cancelRefund:"full",
    intake:true, consent:true, recording:false },
  phases:[
    IntentPhase({ noun:"session", titlePh:"A held hour", taglinePh:"Sixty minutes for the body to soften.", intentPh:"When someone lands on this page, what do you want them to feel?" }),
    DescPhase({ noun:"session", descPh:"You arrive carrying whatever the day has left in your body. We begin there — some breath, some stillness, a few prompts that help the body remember it knows how to soften…", bulletPh:"A single sentence about one moment of the session…", sugg:["You'll be welcomed in and given a few moments to simply arrive.","We'll move gently between breath, body, and stillness — nothing to perform.","You don't need any experience; only a willingness to slow down.","If something tender surfaces, we'll meet it slowly, together.","You'll leave with one small practice to carry into your days."] }),
    { name:"Shape", done:(d)=>!!d.shape&&!!d.modality,
      render:(d,set)=>(<>
        <PI eyebrow="phase 03 · shape" question={`The <em>shape</em> of it`} lede="One-to-one or a small group, where it happens, and how long you hold the space." />
        <F label="who it's for">
          <OL value={d.shape} onChange={v=>set("shape",v)} options={[
            {id:"1on1",icon:I.user,title:"One to one",sub:"Just you and one person"},
            {id:"group",icon:I.users,title:"Small group",sub:"A handful, held together"}]} />
        </F>
        {d.shape==="group" && <F label="how many at most"><ST value={d.capacity} onChange={v=>set("capacity",v)} min={2} max={30} unit="people" /></F>}
        <F label="where it happens">
          <Segmented options={[{id:"online",label:"Online"},{id:"inperson",label:"In person"},{id:"hybrid",label:"Either"}]} value={d.modality} onChange={v=>set("modality",v)} />
        </F>
        {(d.modality==="inperson"||d.modality==="hybrid") && <F label="venue name"><TI value={d.venueName} onChange={v=>set("venueName",v)} placeholder="The studio on Elm Row" /></F>}
        <F label="how long"><ST value={d.duration} onChange={v=>set("duration",v)} min={15} max={180} step={15} unit="minutes" /></F>
        <F label="who can book"><CH options={LEVELS} value={d.level} onChange={v=>set("level",v)} /></F>
      </>) },
    { name:"Availability", done:(d)=>d.days.length>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 04 · availability" question={`When you're <em>open</em>`} lede="The days and hours people can book into. You can always block specific dates from your calendar later." />
        <F label="days you hold this"><DP value={d.days} onChange={v=>set("days",v)} /></F>
        <div className="cc-2up">
          <F label="from"><TimeField value={d.start} onChange={v=>set("start",v)} /></F>
          <F label="until"><TimeField value={d.end} onChange={v=>set("end",v)} /></F>
        </div>
        <F label="how far ahead people can book">
          <Segmented options={[{id:"2w",label:"2 weeks"},{id:"4w",label:"4 weeks"},{id:"8w",label:"8 weeks"}]} value={d.advance} onChange={v=>set("advance",v)} />
        </F>
        <F label="least notice before a booking" hint="So no one books the slot you're already walking into.">
          <Segmented options={[{id:"2h",label:"2 hours"},{id:"12h",label:"12 hours"},{id:"24h",label:"1 day"}]} value={d.leadTime} onChange={v=>set("leadTime",v)} />
        </F>
        <div className="cc-2up">
          <F label="breathing room before"><ST value={d.bufferBefore} onChange={v=>set("bufferBefore",v)} min={0} max={60} step={5} unit="min" /></F>
          <F label="after"><ST value={d.bufferAfter} onChange={v=>set("bufferAfter",v)} min={0} max={60} step={5} unit="min" /></F>
        </div>
      </>) },
    ExchangePhase({ noun:"session", perLabel:"per session" }),
    { name:"Care touches", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 06 · care touches" question={`The quiet <em>care</em>`} lede="The small things that make someone feel held before and after — all optional, all gentle." />
        <TR title="Send an intake before we meet" sub="Heelar starter intake — a few soft questions" value={d.intake} onChange={v=>set("intake",v)} />
        <TR title="Ask for consent" sub="Heelar standard consent, shown before booking" value={d.consent} onChange={v=>set("consent",v)} />
        <TR title="Record the session" sub="Only with the client's agreement" value={d.recording} onChange={v=>set("recording",v)} />
        <NT heart>Care is the thing they remember long after the hour ends.</NT>
      </>) },
  ],
  summary:(d)=>[
    {phase:0,title:"Intent",rows:[["Name",d.title||"Untitled session",!d.title],["For",pillarLabel(d.pillar)+" pillar"]]},
    {phase:2,title:"Shape",rows:[["Format",d.shape==="1on1"?"One to one":"Group of "+d.capacity],["Where",{online:"Online",inperson:"In person",hybrid:"Online or in person"}[d.modality]],["Length",d.duration+" min"]]},
    {phase:3,title:"Availability",rows:[["Days",dayStr(d.days)],["Hours",d.start+"–"+d.end],["Notice",({"2h":"2 hours","12h":"12 hours","24h":"1 day"})[d.leadTime]||d.leadTime]]},
    {phase:4,title:"Exchange",rows:[["Price",d.freeFirst?"First free, then "+CUR(d)+d.price:CUR(d)+d.price],["Cancellation",d.cancelWindow==="none"?"Anytime":d.cancelWindow+" notice"]]},
  ],
};

// ════════════════════ COURSE ════════════════════
const COURSE = {
  type:"course", label:"Course", accent:"var(--accent-course)", soft:"var(--accent-course-soft)",
  tagline:"A guided arc, taken at their own pace.",
  initial:{ title:"The body remembering", tagline:"Eight weeks to remember what the body already knows.", pillar:"mind", cover:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&h=600&fit=crop", intent:"For those ready to spend a season with one quiet thread, at their own pace.", description:"",
    expectations:["A daily practice you'll come to know by heart.","Two live calls a month, as a cohort.","A private space to share what surfaces."],
    prep:"", bring:"", aftercare:"", modules:[
      { id:"m1", title:"Arriving in the body", summary:"The first return — why we left, and what it costs.", lessons:[
        { id:"l11", type:"video",    title:"Why we left, why we return", duration:"9 min",  free:true },
        { id:"l12", type:"audio",    title:"A first listening",          duration:"14 min", free:false },
        { id:"l13", type:"practice", title:"Where in your day you've been gone", duration:"5 min", free:false } ] },
      { id:"m2", title:"Listening to what's there", summary:"Sensation before story.", lessons:[
        { id:"l21", type:"video", title:"The bell of attention", duration:"12 min", free:false },
        { id:"l22", type:"audio", title:"The five-breath check-in", duration:"8 min", free:false } ] },
      { id:"m3", title:"Daily-doable returns", summary:"Weaving it into a day that won't slow down.", lessons:[
        { id:"l31", type:"live", title:"The middle-week circle", duration:"60 min", free:false } ] } ],
    drip:"weekly", price:"240", currency:"GBP", freeFirst:false, plan:false, planMonths:3, cancelWindow:"24h", cancelRefund:"full",
    welcome:true, intake:true, certificate:true },
  phases:[
    IntentPhase({ noun:"course", titlePh:"The body remembering", taglinePh:"Eight weeks to remember what the body already knows.", intentPh:"When someone lands on this course's page, what's the first thing you want them to feel?" }),
    DescPhase({ noun:"course", descPh:"Over these weeks we trace one quiet thread — the way the body holds what the mind hasn't caught up with. Each module builds gently on the last…", bulletPh:"A single sentence about one piece of the course…", sugg:["Each module builds gently on the last — no rushing ahead.","You'll come to know one daily practice by heart.","We meet as a cohort on two live calls a month.","There's a private space to share what surfaces between modules."] }),
    { name:"Curriculum", done:(d)=>d.modules.filter(m=>m.title.trim()).length>=2 && d.modules.some(m=>m.lessons.some(l=>l.title.trim())),
      render:(d,set)=>(<>
        <PI eyebrow="phase 03 · curriculum" question={`The <em>shape</em> of the learning`} lede="Modules hold lessons. Give each lesson a type — a video, an audio practice, a reading, a live call — and mark up to a couple free to try." />
        <F label="the curriculum"><CurriculumField modules={d.modules} onChange={v=>set("modules",v)} /></F>
      </>) },
    { name:"Drip schedule", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 04 · drip schedule" question={`How it <em>unfolds</em>`} lede="All at once, or released gently over time so no one rushes ahead of the work." />
        <F label="release modules">
          <OL value={d.drip} onChange={v=>set("drip",v)} options={[
            {id:"all",icon:I.layers,title:"All at once",sub:"Everything open on enrolment"},
            {id:"weekly",icon:I.cal,title:"One a week",sub:"A new module each week"},
            {id:"manual",icon:I.clock,title:"On my cue",sub:"You open each when the cohort's ready"}]} />
        </F>
        {d.drip!=="all" && (
          <F label="how it lands for a client">
            <div className="cc-drip">
              {d.modules.map((m,i)=>(
                <div className={"cc-drip-row"+(i===0?" now":"")} key={m.id}>
                  <span className="cc-drip-dot" />
                  <span className="cc-drip-t">{m.title||("Module "+(i+1))}</span>
                  <span className="cc-drip-when">{i===0?"on enrolment":d.drip==="weekly"?("week "+(i+1)):"when you open it"}</span>
                </div>
              ))}
            </div>
          </F>
        )}
        {d.drip==="weekly" && <NT>On locked modules a client sees a quiet line — “Module 3 unlocks Thursday” — no countdown theatrics.</NT>}
      </>) },
    { name:"Pricing", done:(d)=>Number(d.price)>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 05 · pricing" question={`The <em>exchange</em>`} lede="What someone offers for the whole course. Heelar handles payment, refunds, and your protection." />
        <F label="price for the full course" required>
          <MO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
        </F>
        <TR title="Let people pay in installments" sub="A gentler door in for a larger course" value={d.plan} onChange={v=>set("plan",v)} />
        {d.plan && (
          <F label="split into">
            <Segmented options={[{id:2,label:"2 months"},{id:3,label:"3 months"},{id:6,label:"6 months"}]} value={d.planMonths} onChange={v=>set("planMonths",v)} />
          </F>
        )}
        {d.plan && <NT>{CUR(d)}{Math.ceil(Number(d.price)/d.planMonths)} a month for {d.planMonths} months — they keep access throughout.</NT>}
        <F label="if a client leaves early">
          <Segmented options={[{id:"7d",label:"7-day window"},{id:"14d",label:"14 days"},{id:"none",label:"No refund"}]} value={d.cancelWindow} onChange={v=>set("cancelWindow",v)} />
        </F>
      </>) },
    { name:"Welcome cadence", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 06 · welcome cadence" question={`The <em>welcome</em>`} lede="What greets someone in the first days — so the arc feels held from the start." />
        <TR title="Send a welcome note on enrolment" sub="Your words, the moment they join" value={d.welcome} onChange={v=>set("welcome",v)} />
        <TR title="Ask a short intake first" sub="So you know who's arriving" value={d.intake} onChange={v=>set("intake",v)} />
        <TR title="Offer a certificate at the end" sub="A quiet mark of the work completed" value={d.certificate} onChange={v=>set("certificate",v)} />
      </>) },
  ],
  summary:(d)=>[
    {phase:0,title:"Intent",rows:[["Name",d.title||"Untitled course",!d.title],["Pillar",pillarLabel(d.pillar)]]},
    {phase:2,title:"Curriculum",rows:[["Modules",d.modules.filter(m=>m.title.trim()).length+" modules"],["Lessons",d.modules.reduce((n,m)=>n+m.lessons.filter(l=>l.title.trim()).length,0)+" lessons"]]},
    {phase:3,title:"Drip",rows:[["Release",{all:"All at once",weekly:"One a week",manual:"On your cue"}[d.drip]]]},
    {phase:4,title:"Pricing",rows:[["Price",CUR(d)+d.price],["Plan",d.plan?(d.planMonths+" monthly"):"Pay in full",!d.plan]]},
  ],
};

// ════════════════════ WORKSHOP ════════════════════
const WORKSHOP = {
  type:"workshop", label:"Workshop", accent:"var(--accent-workshop)", soft:"var(--accent-workshop-soft)",
  tagline:"One afternoon, gathered together.",
  initial:{ title:"Returning to the body after loss", tagline:"A two-hour evening for grief that doesn't have language yet.", pillar:"heart", cover:"https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop", intent:"For anyone carrying the slow kind of grief — the kind that arrives in waves long after the world has moved on.", description:"",
    expectations:["Arrive ten minutes early to settle into the room.","All practice is invitational — nothing is required.","You won't be asked to share more than feels right."],
    prep:"", bring:"", aftercare:"", date:"2026-03-12", startTime:"19:00", duration:120, modality:"online", venueName:"", capacity:14,
    agenda:[
      {id:"a1",mins:15,title:"Arriving, settling, breath",note:"Names if you want, or not. We open quietly."},
      {id:"a2",mins:25,title:"Tracking sensation, not story",note:"Noticing what's in the body without explaining it."},
      {id:"a3",mins:50,title:"Held silence, breath, small movement",note:"The longest stretch. Slow, together, with frequent rests."},
      {id:"a4",mins:20,title:"Pendulating — coming back gently",note:"How the body returns to safety without bypassing."},
      {id:"a5",mins:10,title:"Closing words, what to carry",note:"Brief, in your own time."} ],
    preEmail:true, worksheet:true, postNote:true, recording:false,
    enrollMode:"application", waitlist:true,
    questions:[
      {id:"q1",q:"What's drawn you to this evening?",hint:"A line or two."},
      {id:"q2",q:"Is there a loss you're holding right now?",hint:"Share what you'd like — held in confidence."},
      {id:"q3",q:"Anything physical I should know about?",hint:"A knee, a back — how you sit or move."} ],
    price:"42", currency:"GBP", scholarship:2, cancelWindow:"48h", noShow:"forgiven" },
  phases:[
    IntentPhase({ noun:"workshop", titlePh:"Returning to the body after loss", taglinePh:"A two-hour evening for grief that doesn't have language yet.", intentPh:"When someone lands on this workshop's page, what do you want them to feel?" }),
    DescPhase({ noun:"workshop", descPh:"We gather for an evening, fourteen of us in a quiet room. The work moves between breath, body, and held silence — we don't process anything; we just let the body know it's allowed to be where it is…", bulletPh:"A single sentence about one moment of the workshop…", sugg:["Arrive ten minutes early to settle into the room.","All practice is invitational — nothing is required of you.","You won't be asked to share more than feels right.","If anything lands hard, you can step back, off-camera."] }),
    { name:"The event", done:(d)=>!!d.date&&!!d.startTime,
      render:(d,set)=>{
        const endOf=(hhmm,add)=>{const[h,m]=(hhmm||"0:0").split(":").map(Number);let t=(((h*60+m+add)%1440)+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");};
        return (<>
        <PI eyebrow="phase 03 · the event" question={`When &amp; <em>where</em>`} lede="A workshop happens once, at a set time. Set the moment and the room." />
        <F label="date" required><DateField value={d.date} onChange={v=>set("date",v)} /></F>
        <div className="cc-2up">
          <F label="start" required><TimeField value={d.startTime} onChange={v=>set("startTime",v)} /></F>
          <F label="how long"><ST value={d.duration} onChange={v=>set("duration",v)} min={30} max={480} step={15} unit={(v)=>v%60===0?((v/60)+(v===60?" hour":" hours")):(v+" min")} /></F>
        </div>
        <NT>Runs {d.startTime}–{endOf(d.startTime,d.duration)} on the day.</NT>
        <F label="where it happens">
          <Segmented options={[{id:"inperson",label:"In person"},{id:"online",label:"Online"},{id:"hybrid",label:"Either"}]} value={d.modality} onChange={v=>set("modality",v)} />
        </F>
        {(d.modality==="inperson"||d.modality==="hybrid") && <F label="venue"><TI value={d.venueName} onChange={v=>set("venueName",v)} placeholder="The studio on Elm Row" /></F>}
        <F label="how many can come"><ST value={d.capacity} onChange={v=>set("capacity",v)} min={2} max={200} unit="seats" /></F>
      </>); } },
    { name:"Run of show", done:(d)=>d.agenda.some(a=>a.title.trim()),
      render:(d,set)=>(<>
        <PI eyebrow="phase 04 · run of show" question={`The <em>shape</em> of the time`} lede="Plan the evening stretch by stretch. It keeps you steady on the day — and a client sees a calm outline of what's ahead." />
        <F label="the agenda"><AgendaField items={d.agenda} onChange={v=>set("agenda",v)} start={d.startTime} /></F>
      </>) },
    { name:"Care & materials", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 05 · care &amp; materials" question={`Holding them <em>around</em> the day`} lede="The touches before and after that make people feel met — all optional." />
        <TR title="Send a welcome note before" sub="A few days ahead — what to expect, how to arrive" value={d.preEmail} onChange={v=>set("preEmail",v)} />
        <TR title="Share a worksheet or materials" sub="An optional download to keep" value={d.worksheet} onChange={v=>set("worksheet",v)} />
        <TR title="A morning-after note" sub="One thing to carry, sent the next day" value={d.postNote} onChange={v=>set("postNote",v)} />
        <TR title="Record the session" sub="Shared after, only with everyone's agreement" value={d.recording} onChange={v=>set("recording",v)} />
      </>) },
    { name:"Enrollment", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 06 · enrollment" question={`Holding the <em>room</em>`} lede="How seats are offered, and how you choose who joins." />
        <F label="how people join">
          <OL value={d.enrollMode} onChange={v=>set("enrollMode",v)} options={[
            {id:"open",icon:I.users,title:"Open",sub:"Anyone can book a seat"},
            {id:"application",icon:I.doc,title:"By application",sub:"You read a few words first"},
            {id:"invite",icon:I.user,title:"By invitation",sub:"Only people you invite"}]} />
        </F>
        {d.enrollMode==="application" && (
          <F label="what you'll ask" hint="A few gentle questions — people answer when they apply.">
            <QuestionsField items={d.questions} onChange={v=>set("questions",v)} />
          </F>
        )}
        <TR title="Open a waitlist when full" sub="People can put their name down for a freed seat" value={d.waitlist} onChange={v=>set("waitlist",v)} />
      </>) },
    { name:"Exchange", done:(d)=>Number(d.price)>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 07 · exchange" question={`The <em>exchange</em>`} lede="What a seat costs — and how you keep a door open for those who need it." />
        <F label="price per seat" required>
          <MO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
        </F>
        <F label="offer a few seats by gift" hint="Low- or no-cost seats, quietly held for those who ask.">
          <ST value={d.scholarship} onChange={v=>set("scholarship",v)} min={0} max={10} unit={(v)=>v===1?"seat":"seats"} />
        </F>
        <F label="if a guest cancels">
          <Segmented options={[{id:"48h",label:"48h notice"},{id:"1w",label:"1 week"},{id:"none",label:"No refund"}]} value={d.cancelWindow} onChange={v=>set("cancelWindow",v)} />
        </F>
        <F label="if someone doesn't show">
          <Segmented options={[{id:"forgiven",label:"Forgiven"},{id:"charged",label:"Seat charged"}]} value={d.noShow} onChange={v=>set("noShow",v)} />
        </F>
        <NT>A full refund is on its way automatically inside the window — no awkward conversations.</NT>
      </>) },
  ],
  summary:(d)=>[
    {phase:0,title:"Intent",rows:[["Name",d.title||"Untitled workshop",!d.title]]},
    {phase:2,title:"The event",rows:[["When",(d.date||"—")+" · "+d.startTime],["Length",d.duration%60===0?(d.duration/60)+"h":d.duration+"m"],["Seats",String(d.capacity)]]},
    {phase:3,title:"Run of show",rows:[["Stretches",d.agenda.filter(a=>a.title.trim()).length+" planned"]]},
    {phase:5,title:"Enrollment",rows:[["Joining",{open:"Open",application:"By application",invite:"By invitation"}[d.enrollMode]]]},
    {phase:6,title:"Exchange",rows:[["Price",CUR(d)+d.price+" / seat"],["Gift seats",d.scholarship>0?String(d.scholarship):"None",d.scholarship===0]]},
  ],
};

// ════════════════════ CIRCLE ════════════════════
const CIRCLE = {
  type:"circle", label:"Circle", accent:"var(--accent-circle)", soft:"var(--accent-circle-soft)",
  tagline:"A small room that returns each week.",
  initial:{ title:"Tuesday evening circle", tagline:"A small room that returns each week.", pillar:"soul", cover:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop", intent:"For those who want the steadiness of the same room, the same hour, every week.", description:"",
    expectations:["The same people, the same hour, every week.","Ninety minutes of meeting, held gently.","A private space to share between gatherings."],
    prep:"", bring:"", aftercare:"", cadence:"weekly", days:["tue"], time:"19:00", duration:90,
    themes:[
      {text:"Naming what we don't say out loud"},
      {text:"The weight we carry without noticing"},
      {text:"What softening asks of us"} ],
    capacity:12, membership:"application", waitlist:true,
    questions:[
      {id:"q1",q:"What brings you to this room, right now?",hint:"A few lines, in your own words."},
      {id:"q2",q:"Have you sat in circle work before? Either is welcome.",hint:"Optional."},
      {id:"q3",q:"Anything I should know — anything tender?",hint:"Held in confidence."} ],
    agreements:[
      "What's shared in the room stays in the room.",
      "We speak from our own experience, not advice.",
      "Silence is welcome; no one has to speak.",
      "We arrive on time, and stay to the close." ],
    ritualOpen:true, ritualSpace:true, morningPrompt:true, postRecap:true, recording:false,
    price:"18", currency:"GBP", commit:"none", cancelWindow:"any", trialFirst:true },
  phases:[
    IntentPhase({ noun:"circle", titlePh:"Tuesday evening circle", taglinePh:"A small room that returns each week.", intentPh:"When someone lands on this circle's page, what do you want them to feel?" }),
    DescPhase({ noun:"circle", descPh:"We meet on Tuesdays at 19:00, every week, for ninety minutes. The same people, the same hour. Slowly, the room learns its own rhythm…", bulletPh:"A single sentence about what it feels like inside the circle…", sugg:["The same people, the same hour, returning each week.","All practice is invitational — silence is as welcome as speech.","What's shared in the room stays in the room.","Between meetings, a private space to keep the thread."] }),
    { name:"Rhythm", done:(d)=>d.days.length>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 03 · rhythm" question={`The <em>rhythm</em>`} lede="A circle returns. Set the beat it keeps — the same day, the same hour — and sketch the themes the next gatherings will hold." />
        <F label="how often">
          <Segmented options={[{id:"weekly",label:"Weekly"},{id:"fortnightly",label:"Fortnightly"},{id:"monthly",label:"Monthly"}]} value={d.cadence} onChange={v=>set("cadence",v)} />
        </F>
        <F label="which day"><DP value={d.days} onChange={v=>set("days",v.slice(-1))} /></F>
        <div className="cc-2up">
          <F label="time"><TimeField value={d.time} onChange={v=>set("time",v)} /></F>
          <F label="for how long"><ST value={d.duration} onChange={v=>set("duration",v)} min={30} max={180} step={15} unit="min" /></F>
        </div>
        <F label="themes for the next gatherings" opt hint="A loose thread per meeting — members see what's coming. You can change any of these later.">
          <LB numbered items={d.themes} onChange={v=>set("themes",v)} placeholder="Name a theme…" addLabel="Add a theme" subFor={(it,i)=>i===0?"next gathering":(i===1?"then":"later")} />
        </F>
      </>) },
    { name:"Membership", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 04 · membership" question={`Who's in the <em>room</em>`} lede="How big the circle grows, and how people come to belong in it." />
        <F label="how many at most"><ST value={d.capacity} onChange={v=>set("capacity",v)} min={3} max={24} unit="members" /></F>
        <F label="how people join">
          <OL value={d.membership} onChange={v=>set("membership",v)} options={[
            {id:"rolling",icon:I.users,title:"Rolling",sub:"Join anytime there's a seat"},
            {id:"application",icon:I.doc,title:"By application",sub:"A few words before they join"},
            {id:"cohort",icon:I.cal,title:"Closed cohort",sub:"Everyone starts together"}]} />
        </F>
        {d.membership==="application" && (
          <F label="what you'll ask first-timers" hint="Gentle questions, answered when they apply.">
            <QuestionsField items={d.questions} onChange={v=>set("questions",v)} />
          </F>
        )}
        <TR title="Open a waitlist when full" sub="People can hold a place for the next freed seat" value={d.waitlist} onChange={v=>set("waitlist",v)} />
      </>) },
    { name:"Group agreements", done:(d)=>d.agreements.filter(a=>(typeof a==="string"?a:a.text||"").trim()).length>=1,
      render:(d,set)=>(<>
        <PI eyebrow="phase 05 · group agreements" question={`The <em>covenant</em>`} lede="What everyone agrees to when they sit down. A circle is only as safe as its agreements — members see these before they join, and at the open." />
        <F label="the agreements">
          <ExpectationsField items={d.agreements} onChange={v=>set("agreements",v)} max={7}
            toggleLabel="How members see it" previewEyebrow="before we begin" previewSub="our agreements"
            placeholder="One thing we agree to…"
            suggestLead="Common <em>agreements.</em> Tap to add, then make them yours."
            suggestions={["We listen without fixing or advising.","We keep our phones away and our attention here.","We let people finish before we respond.","We can pass at any time, no explanation needed.","We hold each other's stories with care outside the room."]} />
        </F>
      </>) },
    { name:"Care & container", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 06 · care &amp; container" question={`The <em>container</em>`} lede="The small constants that make the room safe to return to — all optional." />
        <TR title="Open each gathering the same way" sub="A breath, a check-in — your ritual" value={d.ritualOpen} onChange={v=>set("ritualOpen",v)} />
        <TR title="Send a prompt the morning of" sub="A line to sit with before you meet" value={d.morningPrompt} onChange={v=>set("morningPrompt",v)} />
        <TR title="A private space between meetings" sub="Where members keep the thread" value={d.ritualSpace} onChange={v=>set("ritualSpace",v)} />
        <TR title="A short note after every circle" sub="One line to carry into the next" value={d.postRecap} onChange={v=>set("postRecap",v)} />
        <TR title="Record the gathering" sub="Rarely, and only with everyone's agreement" value={d.recording} onChange={v=>set("recording",v)} />
      </>) },
    { name:"Exchange", done:(d)=>Number(d.price)>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 07 · exchange" question={`The <em>exchange</em>`} lede="A circle is a standing subscription — a monthly rhythm of belonging. Heelar handles the billing quietly." />
        <F label="price per month" required>
          <MO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
        </F>
        <TR title="Let people try their first gathering free" sub="A gentle door in — they only pay from the second month" value={d.trialFirst} onChange={v=>set("trialFirst",v)} />
        <F label="how long they commit" hint="A circle steadies when people stay a while — but no one's trapped.">
          <Segmented options={[{id:"none",label:"No minimum"},{id:"3m",label:"3 months"},{id:"season",label:"A season"}]} value={d.commit} onChange={v=>set("commit",v)} />
        </F>
        <F label="leaving">
          <Segmented options={[{id:"any",label:"Anytime"},{id:"month",label:"End of month"}]} value={d.cancelWindow} onChange={v=>set("cancelWindow",v)} />
        </F>
      </>) },
  ],
  summary:(d)=>[
    {phase:0,title:"Intent",rows:[["Name",d.title||"Untitled circle",!d.title]]},
    {phase:2,title:"Rhythm",rows:[["Meets",{weekly:"Weekly",fortnightly:"Fortnightly",monthly:"Monthly"}[d.cadence]],["When",dayStr(d.days)+" · "+d.time],["Themes",d.themes.filter(t=>(t.text||"").trim()).length+" sketched"]]},
    {phase:3,title:"Membership",rows:[["Size","Up to "+d.capacity],["Joining",{rolling:"Rolling",application:"By application",cohort:"Closed cohort"}[d.membership]]]},
    {phase:4,title:"Agreements",rows:[["Covenant",d.agreements.filter(a=>(typeof a==="string"?a:a.text||"").trim()).length+" agreements"]]},
    {phase:6,title:"Exchange",rows:[["Price",CUR(d)+d.price+" / month"],["Trial",d.trialFirst?"First free":"None",!d.trialFirst]]},
  ],
};

// ════════════════════ JOURNEY ════════════════════
const JOURNEY = {
  type:"journey", label:"Journey", accent:"var(--accent-journey)", soft:"var(--accent-journey-soft)",
  tagline:"A long arc — held for the season, not the hour.",
  initial:{ title:"Re-arrival", tagline:"A long arc — held for the season, not the hour.", pillar:"soul", cover:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop", intent:"For someone ready to give a season to the slow work, walked with others.", description:"",
    expectations:["A few practices woven through each week.","A live circle to gather as a group.","A journal prompt for the moment of the arc you're in."],
    prep:"", bring:"", aftercare:"", chapters:[
      { id:"c1", title:"Slowing the noise", summary:"Naming what we've been carrying. Letting the body have a say.", weeks:[
        { id:"w1", title:"What's been waiting", milestone:"First 1:1 with you · 30 min" },
        { id:"w2", title:"Tracking sensation, not story", milestone:"" },
        { id:"w3", title:"The first softening", milestone:"" } ] },
      { id:"c2", title:"Meeting what's held", summary:"What's actually happening, and how to be with it.", weeks:[
        { id:"w4", title:"Sleep, hunger, the tides", milestone:"" },
        { id:"w5", title:"What the breath can do", milestone:"" },
        { id:"w6", title:"Halfway — what's shifting", milestone:"Second 1:1 with you · 30 min" } ] },
      { id:"c3", title:"Re-arrival", summary:"Composing the next season with who you are now.", weeks:[
        { id:"w7", title:"What you're not going back to", milestone:"" },
        { id:"w8", title:"A practice you can keep", milestone:"" },
        { id:"w9", title:"Closing — what you carry forward", milestone:"Third 1:1 with you · 30 min" } ] } ],
    rhythm:[
      { id:"r1", type:"letter", day:"Sunday", title:"A letter arrives — what we're sitting with" },
      { id:"r2", type:"audio", day:"Wednesday", title:"A short audio practice, in your voice" },
      { id:"r3", type:"reflection", day:"Thursday", title:"One reflection prompt — their own time" } ],
    membership:"cohort", startDate:"2026-04-05", intake:true,
    price:"480", currency:"GBP", plan:true, planMonths:3, cancelWindow:"14d",
    closeRitual:true, afterNote:true, keepLetters:true },
  phases:[
    IntentPhase({ noun:"journey", titlePh:"Re-arrival", taglinePh:"A long arc — held for the season, not the hour.", intentPh:"When someone lands on this journey's page, what do you want them to feel?" }),
    DescPhase({ noun:"journey", descPh:"Over the months of this journey we walk together through something that asks for time. Six chapters, built across twenty-four weeks…", bulletPh:"A single sentence about one piece of the arc…", sugg:["Each week weaves a practice, a prompt, and time to rest.","We walk it as a cohort — you won't do this alone.","Some weeks ask more than others; that's part of the arc.","We close together, marking what was carried."] }),
    { name:"Compose", done:(d)=>d.chapters.filter(c=>c.title.trim()).length>=2 && d.chapters.some(c=>c.weeks.some(w=>w.title.trim())),
      render:(d,set)=>(<>
        <PI eyebrow="phase 03 · compose" question={`The <em>arc</em>`} lede="A journey is woven from chapters, each holding a run of weeks. Weeks number straight through the whole arc — star any week that carries a milestone, like a 1:1 with you." />
        <F label="the arc"><ChaptersField chapters={d.chapters} onChange={v=>set("chapters",v)} /></F>
      </>) },
    { name:"Weekly rhythm", done:(d)=>d.rhythm.some(r=>r.title.trim()),
      render:(d,set)=>(<>
        <PI eyebrow="phase 04 · weekly rhythm" question={`A <em>typical</em> week`} lede="The beat each week keeps — what lands, and when. It's the same shape across the arc, so the weeks feel familiar." />
        <F label="what arrives each week"><RhythmField items={d.rhythm} onChange={v=>set("rhythm",v)} /></F>
        <NT heart>Rhythm is what turns a long arc into a habit the body can trust.</NT>
      </>) },
    { name:"Enrollment", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 05 · enrollment" question={`Walking <em>together</em>`} lede="A long arc holds best as a cohort — everyone moving through it side by side." />
        <F label="how people join">
          <OL value={d.membership} onChange={v=>set("membership",v)} options={[
            {id:"cohort",icon:I.users,title:"As a cohort",sub:"Everyone begins together"},
            {id:"rolling",icon:I.user,title:"Rolling start",sub:"Each begins on their own day"}]} />
        </F>
        {d.membership==="cohort" && <F label="when the cohort begins"><DateField value={d.startDate} onChange={v=>set("startDate",v)} /></F>}
        <TR title="Ask a short intake first" sub="So you know who you're walking with" value={d.intake} onChange={v=>set("intake",v)} />
      </>) },
    { name:"Exchange", done:(d)=>Number(d.price)>0,
      render:(d,set)=>(<>
        <PI eyebrow="phase 06 · exchange" question={`The <em>exchange</em>`} lede="What the whole arc costs. A season is a real commitment — a plan can make the door gentler." />
        <F label="price for the whole arc" required>
          <MO value={d.price} onChange={v=>set("price",v)} currency={d.currency} onCurrency={v=>set("currency",v)} />
        </F>
        <TR title="Let people pay across the season" sub="Spread over the months of the arc" value={d.plan} onChange={v=>set("plan",v)} />
        {d.plan && (
          <F label="split into">
            <Segmented options={[{id:2,label:"2 months"},{id:3,label:"3 months"},{id:6,label:"6 months"}]} value={d.planMonths} onChange={v=>set("planMonths",v)} />
          </F>
        )}
        {d.plan && <NT>{CUR(d)}{Math.ceil(Number(d.price)/d.planMonths)} a month for {d.planMonths} months — they keep the arc throughout.</NT>}
        <F label="if someone leaves the arc early">
          <Segmented options={[{id:"14d",label:"14-day window"},{id:"30d",label:"30 days"},{id:"none",label:"No refund"}]} value={d.cancelWindow} onChange={v=>set("cancelWindow",v)} />
        </F>
      </>) },
    { name:"The close", done:()=>true,
      render:(d,set)=>(<>
        <PI eyebrow="phase 07 · the close" question={`How it <em>ends</em>`} lede="A journey deserves a closing — a way to mark the season's end and what was carried." />
        <TR title="Hold a closing ritual" sub="A final gathering to mark the arc" value={d.closeRitual} onChange={v=>set("closeRitual",v)} />
        <TR title="Send a note some weeks after" sub="A quiet check-in once the arc has settled" value={d.afterNote} onChange={v=>set("afterNote",v)} />
        <TR title="The letters stay theirs, forever" sub="They can return to any week, any time" value={d.keepLetters} onChange={v=>set("keepLetters",v)} />
        <NT heart>The ending is part of the medicine. Let it be held, not just finished.</NT>
      </>) },
  ],
  summary:(d)=>[
    {phase:0,title:"Intent",rows:[["Name",d.title||"Untitled journey",!d.title]]},
    {phase:2,title:"The arc",rows:[["Chapters",d.chapters.filter(c=>c.title.trim()).length+" chapters"],["Weeks",d.chapters.reduce((n,c)=>n+c.weeks.length,0)+" weeks"],["Milestones",d.chapters.reduce((n,c)=>n+c.weeks.filter(w=>w.milestone).length,0)+" marked"]]},
    {phase:3,title:"Weekly rhythm",rows:[["Touchpoints",d.rhythm.filter(r=>r.title.trim()).length+" a week"]]},
    {phase:4,title:"Enrollment",rows:[["Joining",d.membership==="cohort"?"As a cohort":"Rolling start"]]},
    {phase:5,title:"Exchange",rows:[["Price",CUR(d)+d.price],["Plan",d.plan?(d.planMonths+" monthly"):"Pay in full",!d.plan]]},
  ],
};

function CUR(d){ return ({GBP:"£",USD:"$",EUR:"€",AED:"AED "})[d.currency]||"£"; }

window.CREATE_SPECS_OFFERINGS = { session:SESSION, course:COURSE, workshop:WORKSHOP, circle:CIRCLE, journey:JOURNEY };
