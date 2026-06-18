/* global React, Icon, CCPracData, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — 09 · PRACTITIONER PROFILE (360°)
// Header + status + actions, then tabs: Overview · Sessions · Clients &
// reviews · Financial · Credentials · Activity. Leads with: is this
// practitioner healthy, compliant, and paid correctly?
// ════════════════════════════════════════════════════════════════
const { useState } = React;
const PPD = CCPracData;
const PP2 = CCPracData2;
const PFL = CCPracFlows;
const PF2 = CCPracFlows2;
const PUI = CCPracUI;
const fmtMoney = (n) => "£" + (n || 0).toLocaleString();

function Profile({ id, onNavigate, pushToast }) {
  const rec = PPD.RECORD[id] || PPD.RECORD["p-maya"];
  const [tab, setTab] = useState("overview");
  const [payoutHold, setPayoutHold] = useState(id === "p-sara" || (PPD.RECORD[id] || {}).status === "suspended");
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState(false);
  const o = rec.overview;
  const fin = rec.financial;

  const credCompliant = rec.insurances.every((i) => i.status === "VERIFIED");

  return (
    <div className="cc-page cc-rise">
      <PUI.PageHead crumbs={[{ label: "Practitioners", route: "practitioners/management" }, { label: "Management", route: "practitioners/management" }, { label: rec.name }]} onNavigate={onNavigate} title=" " />

      {/* HEADER */}
      <div className="cc-prof-head" style={{ marginTop: -8 }}>
        <div className="cc-prof-top">
          <PUI.Avatar name={rec.name} colour={rec.colour} size={68} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
              <div>
                <div className="cc-prof-name">{rec.name} <PUI.StatusPill status={rec.status} /> <span className="cc-prof-pid">P-{id.slice(-5).toUpperCase()}</span></div>
                <div className="cc-prof-bio">{rec.bio}</div>
                <div className="cc-prof-meta">
                  <span>{rec.country}</span><span className="sep" />
                  <span>{rec.modalities.map((m) => m.name).join(", ")}</span><span className="sep" />
                  <span>Joined <b style={{ color: "var(--cc-text-2)" }}>{rec.joined}</b></span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexShrink: 0, height: "fit-content", flexWrap: "wrap" }}>
                <button className="cc-btn sm primary" onClick={() => setMessage(true)}><Icon name="messages" size={14} /> Message</button>
                <button className="cc-btn sm" onClick={() => setTab("details")}><Icon name="settings" size={14} /> Edit</button>
                <button className="cc-btn sm" style={{ color: "var(--cc-amber)" }} onClick={() => setConfirm(true)}><Icon name="lock" size={14} /> Status action</button>
              </div>
            </div>
            <div className="cc-prof-strip">
              {[[rec.stats.sessions, "Sessions"], [rec.stats.clients, "Clients"], [fmtMoney(rec.stats.revenue), "Revenue"], [rec.stats.modalities, "Modalities"], [rec.stats.insurances, "Insurances"]].map(([v, l]) => (
                <div key={l} className="cc-prof-stat"><div className="cc-prof-stat-v">{v}</div><div className="cc-prof-stat-l">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 4 }}>
          <PUI.Tabs active={tab} onChange={setTab} tabs={[
            { key: "overview", label: "Overview" }, { key: "sessions", label: "Sessions" }, { key: "clients", label: "Clients & reviews" },
            { key: "financial", label: "Financial" }, { key: "credentials", label: "Credentials" }, { key: "activity", label: "Activity" },
          ]} />
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        {/* OVERVIEW */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-prof-side">
              <PUI.KpiRow items={[
                { label: "Upcoming sessions", value: o.upcoming, sub: "Next: " + o.nextSession },
                { label: "Avg rating", value: o.rating },
                { label: "Total revenue", value: fmtMoney(rec.stats.revenue) },
                { label: "Repeat clients", value: o.repeat },
                { label: "Total clients", value: rec.stats.clients },
                { label: "Cancel rate", value: Math.round(o.cancelRate * 100) + "%" },
              ]} />
              <div className="cc-card">
                <div className="cc-section-title">Compliance</div>
                {rec.modalities.map((m) => (
                  <div key={m.name} className="cc-compliance-row" style={{ background: m.status === "VERIFIED" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", borderColor: m.status === "VERIFIED" ? "transparent" : "var(--cc-amber-line)" }}>
                    <span className="cc-comp-dot" style={{ width: 7, height: 7, background: m.status === "VERIFIED" ? "var(--cc-ok)" : "var(--cc-warn)" }} />
                    <span style={{ flex: 1, color: "var(--cc-text-2)" }}>{m.name}</span>
                    <PUI.StatusPill status={m.status} size="sm" />
                  </div>
                ))}
                {rec.insurances.map((i) => (
                  <div key={i.name} className="cc-compliance-row" style={{ background: i.status === "VERIFIED" ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", borderColor: i.status === "VERIFIED" ? "transparent" : "var(--cc-amber-line)" }}>
                    <span className="cc-comp-dot" style={{ width: 7, height: 7, background: i.status === "VERIFIED" ? "var(--cc-ok)" : "var(--cc-amber)" }} />
                    <span style={{ flex: 1, color: "var(--cc-text-2)" }}>{i.name}</span>
                    <span style={{ fontSize: 10.5, fontWeight: 600, color: i.status === "VERIFIED" ? "var(--cc-ok)" : "var(--cc-amber)" }}>{i.expiry.split(" — ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cc-card-grid-2">
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Recent sessions</span><button className="cc-card-link" onClick={() => setTab("sessions")}>All <Icon name="arrowRight" size={12} /></button></div>
                {rec.sessions.slice(0, 5).map((s, i) => (
                  <div key={i} className="cc-listrow">
                    <div className="cc-listrow-main"><div className="cc-listrow-t">{s.name}</div><div className="cc-listrow-s">{s.client} · {s.date}</div></div>
                    {s.status === "cancelled" ? <span style={{ fontSize: 11, color: "var(--cc-amber)", fontWeight: 600 }}>Cancelled</span> : <span style={{ fontSize: 12, color: "var(--cc-ok)", fontWeight: 600 }}>{fmtMoney(s.amount)}</span>}
                  </div>
                ))}
              </div>
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Latest reviews</span><button className="cc-card-link" onClick={() => setTab("clients")}>All <Icon name="arrowRight" size={12} /></button></div>
                {rec.reviews.map((r, i) => (
                  <div key={i} className="cc-listrow" style={{ display: "block" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span className="cc-listrow-t">{r.client}</span><span className="cc-stars">{"★".repeat(r.rating)}</span></div>
                    <div className="cc-listrow-s" style={{ lineHeight: 1.45 }}>{r.body}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cc-card">
              <div className="cc-card-head"><span className="cc-card-title">Revenue snapshot</span><button className="cc-card-link" onClick={() => setTab("financial")}>Financial <Icon name="arrowRight" size={12} /></button></div>
              <div className="cc-card-grid-3" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
                {[["Gross", fin.gross], ["Fees", fin.fees], ["Paid out", fin.paidOut], ["Pending", fin.pending]].map(([k, v]) => (
                  <div key={k}><div className="cc-prof-stat-l" style={{ textAlign: "left" }}>{k}</div><div style={{ fontSize: 18, fontWeight: 700, color: k === "Pending" ? "var(--cc-ok)" : "var(--cc-text)", marginTop: 4 }}>{fmtMoney(v)}</div></div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SESSIONS */}
        {tab === "sessions" && (() => {
          const sa = PP2.SESSION_ANALYTICS[id] || PP2.SESSION_ANALYTICS["p-maya"];
          return (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <PUI.KpiRow items={[
                { label: "Completed", value: sa.completed, dot: "var(--cc-ok)" },
                { label: "Upcoming", value: sa.upcoming, dot: "var(--cc-accent)" },
                { label: "Cancelled", value: sa.cancelled, dot: "var(--cc-warn)" },
                { label: "No-show", value: sa.noShow, dot: "var(--cc-amber)", subWarn: sa.noShow > 0, sub: sa.noShow > 0 ? "follow up" : null },
                { label: "Completion", value: Math.round(sa.completionRate * 100) + "%" },
                { label: "Cancel rate", value: Math.round(sa.cancellationRate * 100) + "%" },
              ]} />
              <div className="cc-card-grid-2">
                <div className="cc-card">
                  <div className="cc-section-title">Revenue by session type</div>
                  {sa.typeBreakdown.map((t) => {
                    const tot = sa.typeBreakdown.reduce((a, b) => a + b.revenue, 0);
                    return <div key={t.type} className="cc-rbar"><span className="cc-rbar-k" style={{ width: 110, textAlign: "left", color: "var(--cc-text-2)" }}>{t.type}</span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${(t.revenue / tot) * 100}%`, background: t.tone }} /></span><span className="cc-rbar-v" style={{ width: 86, fontVariantNumeric: "tabular-nums" }}>{t.count} · {fmtMoney(t.revenue)}</span></div>;
                  })}
                </div>
                <div className="cc-card">
                  <div className="cc-card-head"><span className="cc-card-title">Upcoming</span><span className="cc-listrow-s">next {sa.nextSessionAt}</span></div>
                  {sa.upcomingRows.map((u, i) => (
                    <div key={i} className="cc-listrow"><div className="cc-listrow-main"><div className="cc-listrow-t">{u.name}</div><div className="cc-listrow-s">{u.client} · {u.date} {u.time}</div></div><span className="cc-pill sm" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}>Upcoming</span></div>
                  ))}
                </div>
              </div>
              <div className="cc-card" style={{ padding: 0 }}>
                <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="sessions" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Recent sessions</span></div>
                <PUI.DataTable rowKey={(r) => r.name + r.date} rows={rec.sessions} columns={[
                  { key: "name", label: "Session", flex: 2, render: (s) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{s.name}</span> },
                  { key: "client", label: "Client", flex: 1.2, render: (s) => <span style={{ color: "var(--cc-text-2)" }}>{s.client}</span> },
                  { key: "date", label: "Date", w: 90, render: (s) => <span style={{ color: "var(--cc-text-3)" }}>{s.date}</span> },
                  { key: "status", label: "Status", w: 110, render: (s) => <span style={{ fontSize: 12, fontWeight: 600, color: s.status === "cancelled" ? "var(--cc-amber)" : "var(--cc-ok)" }}>{s.status === "cancelled" ? "Cancelled" : "Completed"}</span> },
                  { key: "amount", label: "Amount", w: 90, align: "right", render: (s) => <span style={{ fontWeight: 600 }}>{fmtMoney(s.amount)}</span> },
                ]} />
              </div>
            </div>
          );
        })()}

        {/* CLIENTS & REVIEWS */}
        {tab === "clients" && (() => {
          const cd = PP2.CLIENTS_DEPTH[id] || PP2.CLIENTS_DEPTH["p-maya"];
          return (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <PUI.KpiRow items={[
              { label: "Unique clients", value: cd.uniqueClients },
              { label: "Repeat clients", value: cd.repeatClients },
              { label: "Avg rating", value: o.rating },
              { label: "Flagged reviews", value: cd.flaggedCount, dot: cd.flaggedCount ? "var(--cc-amber)" : "var(--cc-ok)", subWarn: cd.flaggedCount > 0, sub: cd.flaggedCount > 0 ? "needs a look" : null },
            ]} />
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <div className="cc-section-title">Rating breakdown</div>
                {[5, 4, 3, 2, 1].map((star) => {
                  const total = Object.values(rec.ratingBreakdown).reduce((a, b) => a + b, 0);
                  const v = rec.ratingBreakdown[star] || 0;
                  return <div key={star} className="cc-rbar"><span className="cc-rbar-k">{star} ★</span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${(v / total) * 100}%` }} /></span><span className="cc-rbar-v">{v}</span></div>;
                })}
                <div style={{ marginTop: 12, fontSize: 12, color: "var(--cc-text-3)" }}>Average <b style={{ color: "var(--cc-text)" }}>{o.rating}</b> across {rec.stats.clients} clients</div>
              </div>
              <div className="cc-card">
                <div className="cc-section-title">Reviews</div>
                {rec.reviews.map((r, i) => (
                  <div key={i} className="cc-listrow" style={{ display: "block" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}><span className="cc-listrow-t">{r.client}</span><span className="cc-stars">{"★".repeat(r.rating)}</span></div>
                    <div className="cc-listrow-s" style={{ lineHeight: 1.45 }}>{r.body}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="clients" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Top clients</span></div>
              <PUI.DataTable rowKey={(r) => r.name} rows={cd.topClients} columns={[
                { key: "name", label: "Client", flex: 2, render: (c) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{c.name}</span> },
                { key: "sessions", label: "Sessions", w: 90, align: "right", render: (c) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{c.sessions}</span> },
                { key: "spent", label: "Total spent", w: 110, align: "right", render: (c) => <span style={{ fontWeight: 600 }}>{fmtMoney(c.spent)}</span> },
                { key: "last", label: "Last session", w: 110, render: (c) => <span style={{ color: "var(--cc-text-3)" }}>{c.last}</span> },
                { key: "rating", label: "Rating", w: 80, align: "right", render: (c) => <span className="cc-stars">{"★".repeat(c.rating)}</span> },
              ]} />
            </div>
          </div>
        ); })()}

        {/* FINANCIAL */}
        {tab === "financial" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <PUI.KpiRow items={[
              { label: "Gross", value: fmtMoney(fin.gross) },
              { label: "Platform fees", value: fmtMoney(fin.fees) },
              { label: "Paid out", value: fmtMoney(fin.paidOut) },
              { label: "Pending balance", value: fmtMoney(fin.pending), tone: "var(--cc-ok)" },
            ]} />
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <div className="cc-section-title">Revenue by type</div>
                {[["Healing sessions", fin.healingRevenue, "var(--cc-session)"], ["Courses", fin.courseRevenue, "var(--cc-course)"], ["Bazaar", fin.bazaarRevenue, "var(--cc-circle)"]].map(([k, v, c]) => {
                  const tot = fin.healingRevenue + fin.courseRevenue + fin.bazaarRevenue;
                  return <div key={k} className="cc-rbar"><span className="cc-rbar-k" style={{ width: 120, textAlign: "left", color: "var(--cc-text-2)" }}>{k}</span><span className="cc-rbar-track"><span className="cc-rbar-fill" style={{ width: `${(v / tot) * 100}%`, background: c }} /></span><span className="cc-rbar-v" style={{ width: 52 }}>{fmtMoney(v)}</span></div>;
                })}
              </div>
              <div className="cc-card">
                <div className="cc-card-head"><span className="cc-card-title">Payout</span>{payoutHold ? <span className="cc-pill sm" style={{ background: "var(--cc-amber-soft)", color: "var(--cc-amber)" }}><Icon name="lock" size={11} /> Held</span> : <PUI.StatusPill status="VERIFIED" size="sm" />}</div>
                {payoutHold && (
                  <div className="cc-care" style={{ marginBottom: 12 }}><Icon name="lock" size={15} />
                    <span style={{ flex: 1 }}>Payouts held — <b>chargeback pattern under review</b> · review by <b>24 Jun</b> (14-day cap) · applied by Aryan · audited. Earned money is never forfeited — only delayed.</span>
                    <button className="cc-btn sm" onClick={() => { setPayoutHold(false); pushToast("Payout hold released · logged to audit"); }}>Release</button></div>
                )}
                <div style={{ display: "flex", gap: 16, marginBottom: 12, flexWrap: "wrap" }}>
                  <div><div className="cc-prof-stat-l" style={{ textAlign: "left" }}>Stripe Connect</div><div style={{ fontSize: 14, fontWeight: 700, color: "var(--cc-ok)", marginTop: 3 }}>{rec.payout.connect}</div></div>
                  <div><div className="cc-prof-stat-l" style={{ textAlign: "left" }}>Next payout</div><div style={{ fontSize: 14, fontWeight: 700, color: "var(--cc-text)", marginTop: 3 }}>{rec.payout.next}</div></div>
                  <div><div className="cc-prof-stat-l" style={{ textAlign: "left" }}>Threshold</div><div style={{ fontSize: 14, fontWeight: 700, color: "var(--cc-text)", marginTop: 3 }}>{fmtMoney((PP2.FIN_DEPTH[id] || PP2.FIN_DEPTH["p-maya"]).threshold)}</div></div>
                </div>
                {rec.payout.history.map((h, i) => (
                  <div key={i} className="cc-listrow"><div className="cc-listrow-main"><span className="cc-listrow-t">{fmtMoney(h.amount)}</span></div><span className="cc-listrow-s">{h.date}</span><span style={{ fontSize: 11, color: "var(--cc-ok)", fontWeight: 600 }}>{h.status}</span></div>
                ))}
              </div>
            </div>
            <div className="cc-card-grid-2">
              <div className="cc-card">
                <div className="cc-section-title">Month by month</div>
                <PUI.DataTable rowKey={(r) => r.label} rows={(PP2.FIN_DEPTH[id] || PP2.FIN_DEPTH["p-maya"]).months} columns={[
                  { key: "label", label: "Month", flex: 1, render: (m) => <span style={{ fontWeight: 600, color: "var(--cc-text)" }}>{m.label}</span> },
                  { key: "gross", label: "Gross", align: "right", render: (m) => fmtMoney(m.gross) },
                  { key: "fees", label: "Fees", align: "right", render: (m) => <span style={{ color: "var(--cc-text-3)" }}>{fmtMoney(m.fees)}</span> },
                  { key: "net", label: "Net", align: "right", render: (m) => <span style={{ fontWeight: 600, color: "var(--cc-ok)" }}>{fmtMoney(m.net)}</span> },
                ]} />
              </div>
              <div className="cc-card">
                <div className="cc-section-title">Recent transactions</div>
                {(PP2.FIN_DEPTH[id] || PP2.FIN_DEPTH["p-maya"]).transactions.map((t) => (
                  <div key={t.id} className="cc-listrow">
                    <div className="cc-listrow-main"><div className="cc-listrow-t">{t.type} <span style={{ fontWeight: 400, color: "var(--cc-text-3)", fontSize: 11.5 }}>· {t.description}</span></div></div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: t.net < 0 ? "var(--cc-amber)" : "var(--cc-text)", fontVariantNumeric: "tabular-nums" }}>{t.net < 0 ? "−" : ""}{fmtMoney(Math.abs(t.net))}</span>
                    <span className="cc-pill sm" style={{ marginLeft: 10, background: t.status === "Paid" ? "var(--cc-accent-soft)" : t.status === "Refunded" ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: t.status === "Paid" ? "var(--cc-ok)" : t.status === "Refunded" ? "var(--cc-amber)" : "var(--cc-text-3)" }}>{t.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CREDENTIALS */}
        {tab === "credentials" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="practitioners" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Modalities</span></div>
              {rec.modalities.map((m) => (
                <div key={m.name} className="cc-cred" style={{ paddingTop: 12, paddingBottom: 12 }}>
                  <div className="cc-cred-top"><div className="cc-cred-info"><div className="cc-cred-name">{m.name}</div><div className="cc-cred-meta">{m.level}{m.note ? " · " + m.note : ""}</div></div><PUI.StatusPill status={m.status} size="sm" /></div>
                </div>
              ))}
            </div>
            <div className="cc-card" style={{ padding: 0 }}>
              <div className="cc-rsection-head" style={{ cursor: "default" }}><Icon name="insurance" size={16} color="var(--cc-accent)" /><span className="cc-rsection-title">Insurance</span></div>
              {rec.insurances.map((m) => (
                <div key={m.name} className="cc-cred" style={{ paddingTop: 12, paddingBottom: 12 }}>
                  <div className="cc-cred-top"><div className="cc-cred-info"><div className="cc-cred-name">{m.name}</div><div className="cc-cred-meta">{m.provider} · {m.policyNo} · expires {m.expiry}</div></div>
                    {m.status === "EXPIRED" ? <button className="cc-btn sm" onClick={() => onNavigate("practitioners/insurance")}>Resolve</button> : <PUI.StatusPill status={m.status} size="sm" />}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVITY */}
        {tab === "activity" && (
          <div className="cc-alog">
            {rec.activity.map((a, i) => (
              <div key={i} className="cc-alog-item">
                <span className="cc-alog-dot" style={{ background: a.sev === "high" ? "var(--cc-amber)" : a.sev === "medium" ? "var(--cc-warn)" : "var(--cc-ok)" }} />
                <div className="cc-alog-main"><div className="cc-alog-text"><b>{a.who}</b> {a.action}</div></div>
                <span className="cc-alog-time">{a.date}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "details" && (() => {
          const p = PP2.PROFILE_FULL[id] || PP2.PROFILE_FULL["p-maya"];
          return (
          <div className="cc-card">
            <div className="cc-card-head"><span className="cc-card-title">Edit profile</span><span className="cc-listrow-s">backed by updatePractitionerProfileByAdmin</span></div>
            <div className="cc-form-row">
              <label className="cc-field"><span className="cc-field-label">First name</span><input className="cc-input" defaultValue={rec.name.split(" ")[0]} /></label>
              <label className="cc-field"><span className="cc-field-label">Last name</span><input className="cc-input" defaultValue={rec.name.split(" ").slice(1).join(" ")} /></label>
            </div>
            <div className="cc-form-row">
              <label className="cc-field"><span className="cc-field-label">Email</span><input className="cc-input" defaultValue={p.email} /></label>
              <label className="cc-field"><span className="cc-field-label">Phone</span><input className="cc-input" defaultValue={p.phone} /></label>
            </div>
            <div className="cc-form-row">
              <label className="cc-field"><span className="cc-field-label">Country</span><input className="cc-input" defaultValue={rec.country} /></label>
              <label className="cc-field"><span className="cc-field-label">City</span><input className="cc-input" defaultValue={p.city} /></label>
              <label className="cc-field"><span className="cc-field-label">Age</span><input className="cc-input" defaultValue={p.age} /></label>
            </div>
            <div className="cc-form-row">
              <label className="cc-field"><span className="cc-field-label">Languages</span><input className="cc-input" defaultValue={p.languages.join(", ")} /></label>
              <label className="cc-field"><span className="cc-field-label">Website</span><input className="cc-input" defaultValue={p.website} /></label>
            </div>
            <label className="cc-field"><span className="cc-field-label">Healing experience</span><textarea className="cc-textarea" rows={2} defaultValue={p.healingExperience} /></label>
            <label className="cc-field"><span className="cc-field-label">Bio <span className="cc-field-hint">shown on the practitioner's public profile</span></span><textarea className="cc-textarea" rows={2} defaultValue={rec.bio} /></label>
            <label className="cc-field"><span className="cc-field-label">Social</span><input className="cc-input" defaultValue={p.social.map((s) => `${s.platform}: ${s.handle}`).join("  ·  ")} /></label>
            <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "6px 0 16px" }}>
              <span className="cc-pill sm" style={{ background: p.isVerified ? "var(--cc-accent-soft)" : "var(--cc-amber-soft)", color: p.isVerified ? "var(--cc-ok)" : "var(--cc-amber)" }}>{p.isVerified ? "Verified" : "Unverified"}</span>
              <span className="cc-listrow-s">Account setup {p.accountSteps} of 7 complete</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="cc-btn primary" onClick={() => { pushToast("Profile saved · logged to audit"); setTab("overview"); }}><Icon name="check" size={15} /> Save changes</button>
              <button className="cc-btn ghost" onClick={() => setTab("overview")}>Cancel</button>
            </div>
          </div>
        ); })()}
      </div>

      {confirm && (
        <PFL.StatusActionModal practitioner={{ name: rec.name, status: rec.status }} onClose={() => setConfirm(false)}
          onDone={({ op }) => { pushToast(`${rec.name} — ${op.label.toLowerCase()} · logged to audit`); setConfirm(false); }} />
      )}
      {message && <PF2.MessageComposerModal to={rec.name} onClose={() => setMessage(false)} onDone={() => { pushToast(`Message sent to ${rec.name}`); setMessage(false); }} />}
    </div>
  );
}

window.CCPracProfile = { Profile };
