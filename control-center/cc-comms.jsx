/* global React, Icon, CCPracUI, CCCommsData */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — MESSAGES (support inbox)
// Matches containers/cc/messages: two tabs —
//  · Practitioner support → the shared support queue (role-based,
//    first-responder-wins, "Handled by" attribution, All/Unread)
//  · Client support → contacts + groups with the full chat panel
//    (voice, attachments, reply-to, reactions, read receipts, typing,
//    archive, new group)
// ════════════════════════════════════════════════════════════════
const { useState, useMemo, useRef, useEffect } = React;
const { PageHead, Avatar, ConfirmAudit } = CCPracUI;
const CD = CCCommsData;

const MsgStatus = ({ s }) => s ? (
  <span style={{ display: "inline-flex", marginLeft: 5, color: s === "read" ? "var(--cc-accent)" : "var(--cc-text-4)" }} title={s}>
    <Icon name="check" size={11} />{s !== "sent" && <Icon name="check" size={11} style={{ marginLeft: -7 }} />}
  </span>
) : null;

function Bubble({ m, who }) {
  const [side, content, time, sender, extra = {}] = m;
  const admin = side === "admin";
  return (
    <div style={{ display: "flex", justifyContent: admin ? "flex-end" : "flex-start" }}>
      <div style={{ maxWidth: "70%" }}>
        {sender && <div style={{ fontSize: 10.5, color: "var(--cc-text-4)", textAlign: admin ? "right" : "left", marginBottom: 2 }}>{sender}</div>}
        <div className={"cm-bubble" + (admin ? " admin" : "")}>
          {extra.voice ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
              <span className="cm-voice-play"><Icon name="chevron" size={13} /></span>
              <span className="cm-voice-wave">{[4, 9, 6, 11, 7, 12, 5, 9, 6, 10, 4, 8].map((h, i) => <span key={i} style={{ height: h }} />)}</span>
              <span style={{ fontSize: 11, opacity: .8 }}>{extra.voice}</span>
            </span>
          ) : extra.file ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
              <Icon name="doc" size={16} /><span><span style={{ display: "block", fontWeight: 600, fontSize: 12.5 }}>{extra.file}</span><span style={{ fontSize: 10.5, opacity: .75 }}>{extra.size}</span></span>
            </span>
          ) : content}
        </div>
        {extra.reaction && <div style={{ fontSize: 13, marginTop: -4, textAlign: admin ? "right" : "left" }}><span className="cm-reaction">{extra.reaction}</span></div>}
        <div style={{ fontSize: 10, color: "var(--cc-text-4)", marginTop: 3, textAlign: admin ? "right" : "left" }}>{time}<MsgStatus s={extra.status} /></div>
      </div>
    </div>
  );
}

function Thread({ convo, kind, pushToast, onArchive }) {
  const [msgs, setMsgs] = useState(convo.msgs);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  useEffect(() => { setMsgs(convo.msgs); setInput(""); }, [convo.id]);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [msgs]);

  const send = () => {
    const t = input.trim(); if (!t) return;
    setMsgs((p) => [...p, ["admin", t, "now", kind === "queue" ? "You" : "You", { status: "sent" }]]);
    setInput("");
    setTimeout(() => setMsgs((p) => p.map((m, i) => i === p.length - 1 ? [m[0], m[1], m[2], m[3], { ...m[4], status: "delivered" }] : m)), 900);
    if (convo.id === "cc1") { setTyping(true); setTimeout(() => setTyping(false), 2600); }
  };

  return (
    <div className="cm-thread">
      <div className="cm-thread-head">
        <Avatar name={convo.name} colour={convo.col} size={34} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--cc-text)", fontFamily: "'Poppins',sans-serif" }}>{convo.name}{convo.type === "group" && <span className="cc-pill sm" style={{ marginLeft: 8, background: "var(--cc-surface-3)", color: "var(--cc-text-3)" }}>{convo.members} members</span>}</div>
          <div style={{ fontSize: 11, color: "var(--cc-text-3)" }}>{convo.email || (convo.online ? "online" : convo.lastSeen ? `last seen ${convo.lastSeen}` : convo.type === "group" ? "group conversation" : "Heelar support thread")}</div>
        </div>
        {kind === "client" && <button className="cc-btn ghost sm" onClick={onArchive}><Icon name="inbox" size={13} /> Archive</button>}
      </div>
      <div ref={scrollRef} className="cm-msgs">
        {msgs.map((m, i) => <Bubble key={i} m={m} who={convo.name} />)}
        {typing && <div style={{ fontSize: 11.5, color: "var(--cc-text-4)" }}>{convo.name.split(" ")[0]} is typing…</div>}
      </div>
      <div className="cm-compose">
        {kind === "client" && <button className="cc-iconbtn" style={{ width: 36, height: 36 }} title="Attach" onClick={() => pushToast("Attachment picker — files and images, thumbnails generated")}><Icon name="doc" size={16} /></button>}
        {kind === "client" && <button className="cc-iconbtn" style={{ width: 36, height: 36 }} title="Voice message" onClick={() => pushToast("Hold to record a voice message")}><Icon name="comms" size={16} /></button>}
        <textarea className="cc-textarea" rows={1} style={{ flex: 1, minHeight: 38, maxHeight: 96 }} value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={kind === "queue" ? "Reply as Heelar support…" : "Message…"} />
        <button className="cc-btn primary sm" style={{ height: 38 }} disabled={!input.trim()} onClick={send}><Icon name="arrowRight" size={15} /></button>
      </div>
    </div>
  );
}

function MessagesRoom({ onNavigate, pushToast }) {
  const [tab, setTab] = useState("queue");
  const [queue, setQueue] = useState(CD.COMMS_QUEUE);
  const [clients, setClients] = useState(CD.COMMS_CLIENTS);
  const [activeQ, setActiveQ] = useState(null);
  const [activeC, setActiveC] = useState(null);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [q, setQ] = useState("");
  const [archiveC, setArchiveC] = useState(false);
  const [groupModal, setGroupModal] = useState(false);

  const unreadQ = queue.filter((x) => x.unread).length;
  const rows = useMemo(() => {
    const base = tab === "queue" ? queue : clients;
    return base.filter((x) => (!onlyUnread || x.unread) && (!q || x.name.toLowerCase().includes(q.toLowerCase()) || (x.email || "").toLowerCase().includes(q.toLowerCase())));
  }, [tab, queue, clients, onlyUnread, q]);

  // first-responder-wins: opening clears unread for everyone
  const openQ = (id) => {
    setActiveQ(id);
    setQueue((p) => p.map((x) => x.id === id ? { ...x, unread: false, handledBy: x.unread ? "You" : x.handledBy } : x));
  };
  const openC = (id) => {
    setActiveC(id);
    setClients((p) => p.map((x) => x.id === id ? { ...x, unread: 0 } : x));
  };

  const active = tab === "queue" ? queue.find((x) => x.id === activeQ) : clients.find((x) => x.id === activeC);

  return (
    <div className="cc-page cc-rise" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 120px)" }}>
      <PageHead title="Messages" subtitle="The support inbox — shared between the three of you; first to open a thread holds it"
        crumbs={[{ label: "Operations" }, { label: "Messages" }]} onNavigate={onNavigate}
        actions={<div className="cc-period">
          {[["queue", `Practitioner support${unreadQ ? ` · ${unreadQ}` : ""}`], ["clients", "Client support"]].map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => { setTab(k); }}>{l}</button>)}
        </div>} />

      <div className="cm-shell">
        {/* list */}
        <div className="cm-list">
          <div className="cm-list-head">
            <div className="cc-fsearch" style={{ minWidth: 0, flex: 1 }}><Icon name="search" size={14} color="var(--cc-text-3)" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tab === "queue" ? "Search practitioner…" : "Search client or group…"} /></div>
          </div>
          <div style={{ display: "flex", gap: 6, padding: "0 12px 10px", alignItems: "center" }}>
            {[["all", "All", !onlyUnread], ["unread", "Unread", onlyUnread]].map(([k, l, on]) => (
              <button key={k} className={"cc-togchip" + (on ? " on" : "")} style={{ cursor: "pointer" }} onClick={() => setOnlyUnread(k === "unread")}>{l}</button>
            ))}
            {tab === "clients" && <button className="cc-reflink" style={{ marginLeft: "auto" }} onClick={() => setGroupModal(true)}>+ New group</button>}
          </div>
          <div style={{ flex: 1, overflowY: "auto" }}>
            {rows.length === 0 ? <div style={{ padding: 24, textAlign: "center", fontSize: 12, color: "var(--cc-text-3)" }}>{onlyUnread ? "Nothing unread — the inbox is held." : "No support conversations yet."}</div>
              : rows.map((it) => (
                <button key={it.id} className={"cm-row" + ((tab === "queue" ? activeQ : activeC) === it.id ? " sel" : "")} onClick={() => tab === "queue" ? openQ(it.id) : openC(it.id)}>
                  <Avatar name={it.name} colour={it.col} size={34} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: it.unread ? 700 : 600, color: "var(--cc-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {it.name}{it.type === "group" && <Icon name="user" size={11} style={{ marginLeft: 5, verticalAlign: "-1px", color: "var(--cc-text-4)" }} />}
                      </span>
                      <span style={{ fontSize: 10, color: "var(--cc-text-4)", flexShrink: 0 }}>{it.time}</span>
                    </span>
                    <span style={{ display: "flex", justifyContent: "space-between", gap: 6, marginTop: 2 }}>
                      <span style={{ fontSize: 11.5, color: it.unread ? "var(--cc-text-2)" : "var(--cc-text-3)", fontWeight: it.unread ? 500 : 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.preview}</span>
                      {it.unread ? <span className="cm-unread">{typeof it.unread === "number" ? it.unread : ""}</span> : null}
                    </span>
                    {!it.unread && it.handledBy && <span style={{ display: "block", fontSize: 10, color: "var(--cc-text-4)", marginTop: 2 }}>Handled by {it.handledBy}</span>}
                  </span>
                </button>
              ))}
          </div>
        </div>

        {/* thread */}
        {active ? (
          <Thread convo={active} kind={tab === "queue" ? "queue" : "client"} pushToast={pushToast} onArchive={() => setArchiveC(true)} />
        ) : (
          <div className="cm-thread" style={{ alignItems: "center", justifyContent: "center", display: "flex" }}>
            <div style={{ textAlign: "center", color: "var(--cc-text-3)", fontSize: 13 }}>
              <Icon name="messages" size={26} color="var(--cc-text-4)" />
              <div style={{ marginTop: 10 }}>Select a conversation to view the thread.</div>
              {tab === "queue" && <div style={{ fontSize: 11.5, marginTop: 4, color: "var(--cc-text-4)" }}>Opening a thread clears its unread for everyone — first responder holds it.</div>}
            </div>
          </div>
        )}
      </div>

      {archiveC && (
        <ConfirmAudit icon="inbox" title={`Archive the conversation with ${active?.name}?`} body="It leaves the list but nothing is deleted — it returns if they write again." reasonLabel={null} reasonMin={0} confirmLabel="Archive"
          onConfirm={() => { setClients((p) => p.filter((x) => x.id !== activeC)); setActiveC(null); setArchiveC(false); pushToast("Conversation archived"); }} onClose={() => setArchiveC(false)} />
      )}
      {groupModal && (
        <div className="cc-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setGroupModal(false); }}>
          <div className="cc-modal" style={{ maxWidth: 440 }}>
            <div className="cc-modal-head"><div className="cc-modal-icon" style={{ background: "var(--cc-accent-soft)", color: "var(--cc-accent)" }}><Icon name="user" size={18} /></div><div><h2>New group conversation</h2><p>A named space with chosen members — e.g. a cohort, or the founding-member circle.</p></div></div>
            <div className="cc-modal-body">
              <label className="cc-field"><span className="cc-field-label">Group name</span><input className="cc-input" placeholder="e.g. July breathwork cohort" /></label>
              <label className="cc-field"><span className="cc-field-label">Members</span><input className="cc-input" placeholder="Search clients to add…" /></label>
            </div>
            <div className="cc-modal-foot"><button className="cc-btn ghost" onClick={() => setGroupModal(false)}>Cancel</button><button className="cc-btn primary" onClick={() => { setGroupModal(false); pushToast("Group created — members notified"); }}>Create group</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

window.CCComms = { MessagesRoom };
