/* global window */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — COMMS data (Messages + Notifications)
// Matched 1:1 to the codebase:
//  · containers/cc/messages (two tabs: Practitioner Support = shared
//    SupportQueuePanel, role-based, first-responder-wins, "Handled by";
//    Client Support = contacts + groups + full ChatPanel)
//  · messageService: conversations/messages/reply/markRead, statuses
//    sent→delivered→read, attachments (file/image/voice+duration),
//    replyTo, reactions, edit, delete-for-everyone, link previews,
//    typing, archive, groups (name/icon/members, CreateGroupModal)
//  · notificationService: type/title/message/redirectUrl/isRead +
//    unreadCount; bell popover (Recent 5 / Earlier), mark one/all,
//    socket new-notification (AdminStaff-scoped)
//  · settings/notifications: the Notification Engine — config rows
//    (key/name/trigger/category/channels/isActive/sequenceSteps),
//    suppression rules, cron jobs (read-only, defined in code)
// ════════════════════════════════════════════════════════════════

// ─── Support queue (practitioner tab) ───
const COMMS_QUEUE = [
  { id: "sq1", name: "Maya R.", col: "#0F4E29", email: "maya@heelar-practice.com", unread: true, time: "09:42",
    preview: "The payout page says my bank account is closed but I updated it on Monday — can someone look?",
    msgs: [
      ["them", "Morning — the payout page says my bank account is closed but I updated it on Monday. Can someone look?", "09:42"],
    ]},
  { id: "sq2", name: "Jon Park", col: "#6F5CA7", email: "jon.p@stillpoint.uk", unread: true, time: "08:15",
    preview: "Stripe is asking me to re-verify my identity — is this from you or them?",
    msgs: [
      ["them", "Stripe is asking me to re-verify my identity — is this from you or them? Don't want to click a phishing link.", "08:15"],
    ]},
  { id: "sq3", name: "Putu Ardika", col: "#0E7490", email: "putu@breathbali.id", unread: false, time: "Yesterday", handledBy: "Rajiv",
    preview: "Terima kasih! The Wise verification went through.",
    msgs: [
      ["them", "Hello — Wise says my recipient account needs one more verification step. What do they need?", "Tue"],
      ["admin", "Hi Putu — it's the standard ID document check on Wise's side. Upload your KTP in their app and it clears in a day. Your earnings are safe on the ledger meanwhile.", "Tue", "Rajiv"],
      ["them", "Terima kasih! The Wise verification went through.", "Yesterday"],
    ]},
  { id: "sq4", name: "Leila H.", col: "#462E8A", email: "leila@griefgently.com", unread: false, time: "Yesterday", handledBy: "Niki",
    preview: "Perfect, the cover image is updated now.",
    msgs: [
      ["them", "The journey cover upload keeps failing on the last step — tried twice.", "Yesterday"],
      ["admin", "Hi Leila — there was a hiccup on image processing this morning, fixed now. Try once more?", "Yesterday", "Niki"],
      ["them", "Perfect, the cover image is updated now.", "Yesterday"],
    ]},
  { id: "sq5", name: "Aaron T.", col: "#A96127", email: "aaron@yinroots.com", unread: false, time: "Mon", handledBy: "Aryan",
    preview: "Understood — I'll wait for the review. Thanks for being straight with me.",
    msgs: [
      ["them", "I sent a challenge on the £38 reversal — how long does the review take?", "Mon"],
      ["admin", "Hi Aaron — a founder reviews it against the session record, usually within a day. Your payouts aren't paused for asking.", "Mon", "Aryan"],
      ["them", "Understood — I'll wait for the review. Thanks for being straight with me.", "Mon"],
    ]},
];

// ─── Client support (client tab — contacts + groups, full chat) ───
const COMMS_CLIENTS = [
  { id: "cc1", name: "Ellie Marsh", col: "#0F4E29", type: "direct", online: true, unread: 2, time: "10:05",
    preview: "Voice message",
    msgs: [
      ["them", "Hi — I booked the sound bath for Thursday but the calendar invite shows Wednesday?", "09:58"],
      ["them", null, "10:05", null, { voice: "0:34" }],
    ]},
  { id: "cc2", name: "Dana Kovač", col: "#A96127", type: "direct", online: false, unread: 0, time: "Yesterday", lastSeen: "2h ago",
    preview: "You: The refund is on its way — 5–10 days to land.",
    msgs: [
      ["them", "My card was charged for the course installment after I cancelled?", "Yesterday"],
      ["admin", "Hi Dana — you're right, the retry fired before the cancellation landed. The refund is on its way — 5–10 days to land.", "Yesterday", "You", { status: "read" }],
      ["them", "Thank you for sorting it so fast 🙏", "Yesterday", null, { reaction: "❤️" }],
    ]},
  { id: "cc3", name: "Heelar+ founding members", col: "#462E8A", type: "group", members: 24, unread: 0, time: "Mon",
    preview: "Raj: Will the breathwork series get more dates?",
    msgs: [
      ["them", "Will the breathwork series get more dates? The Tuesday slot fills in minutes.", "Mon", "Raj P."],
      ["admin", "Working on it — Maya's adding a second weekly slot from July. Watch your Today page.", "Mon", "You", { status: "delivered" }],
    ]},
  { id: "cc4", name: "Tom Bryce", col: "#0E7490", type: "direct", online: false, unread: 0, time: "Sun", lastSeen: "3d ago", archived: false,
    preview: "You: attachment",
    msgs: [
      ["them", "Could I get an invoice for my workshop bookings this quarter? Work reimburses wellbeing.", "Sun"],
      ["admin", null, "Sun", "You", { file: "Q2-invoices-tom-bryce.pdf", size: "184 KB", status: "read" }],
    ]},
];

// ─── Notifications (bell + page) — schema: type/title/message/redirectUrl/isRead ───
const COMMS_NOTIFS = [
  { id: "n1", type: "payout_failed", title: "Payout failed — Maya R.", message: "£206 returned: bank account closed. Retry available once the method is fixed.", route: "financial/ledger/maya", isRead: false, ago: "12m ago" },
  { id: "n2", type: "interview_booked", title: "Interview booked", message: "Priya Anand picked Thursday 14:00 with Niki for the vetting interview.", route: "practitioners/onboarding", isRead: false, ago: "38m ago" },
  { id: "n3", type: "flag_validated", title: "Flag awaiting validation", message: "A client reported a blog post for misleading claims — needs the human gate.", route: "content/moderation", isRead: false, ago: "1h ago" },
  { id: "n4", type: "dispute_opened", title: "Dispute opened — £45", message: "'Service not received' on the sound bath. Evidence pack is assembled; due in 6 days.", route: "financial/transactions/disputes", isRead: false, ago: "2h ago" },
  { id: "n5", type: "insurance_expiring", title: "Insurance lapses in 9 days", message: "Maya Okonkwo's professional indemnity expires 20 Jun. Reminder sequence is running.", route: "practitioners/insurance", isRead: true, ago: "5h ago" },
  { id: "n6", type: "application_accepted", title: "Application moved to interview", message: "Sam Okafor passed screening — awaiting an interview slot.", route: "practitioners/onboarding", isRead: true, ago: "Yesterday" },
  { id: "n7", type: "waitlist_signup", title: "142 waitlist signups this week", message: "Weekly digest: +20.3% week over week.", route: "clients/waitlist", isRead: true, ago: "Yesterday" },
  { id: "n8", type: "session_cancelled", title: "Workshop cancelled — refunds issued", message: "Forest breath walk: 10 people notified, £350 returned per policy.", route: "sess/w-canc", isRead: true, ago: "Mon" },
  { id: "n9", type: "subscription_milestone", title: "Heelar+ passed 600 subscribers", message: "612 active — 388 monthly, 224 annual. Pool accrual £1,920.", route: "clients/subscriptions", isRead: true, ago: "Mon" },
];

const COMMS_NOTIF_ICON = {
  interview: ["I", "var(--cc-course-soft)", "var(--cc-course)"],
  insurance: ["S", "var(--cc-workshop-soft)", "var(--cc-workshop)"],
  payout: ["P", "var(--cc-amber-soft)", "var(--cc-amber)"],
  dispute: ["D", "var(--cc-amber-soft)", "var(--cc-amber)"],
  flag: ["F", "var(--cc-amber-soft)", "var(--cc-amber)"],
  accepted: ["A", "var(--cc-accent-soft)", "var(--cc-ok)"],
  cancelled: ["X", "var(--cc-amber-soft)", "var(--cc-amber)"],
  waitlist: ["U", "var(--cc-circle-soft)", "var(--cc-circle)"],
  subscription: ["✦", "var(--cc-accent-soft)", "var(--cc-accent)"],
  session: ["X", "var(--cc-amber-soft)", "var(--cc-amber)"],
};
const commsNotifIcon = (type) => {
  for (const k of Object.keys(COMMS_NOTIF_ICON)) if (type.includes(k)) return COMMS_NOTIF_ICON[k];
  return ["N", "var(--cc-surface-3)", "var(--cc-text-3)"];
};

// ─── Notification engine (settings/notifications) ───
const ENGINE_CATS = {
  booking: { label: "Booking & sessions · event-driven", icon: "sessions", tone: "var(--cc-accent)" },
  reminder: { label: "Reminders · cron-driven", icon: "clock", tone: "var(--cc-course)" },
  subscription: { label: "Heelar+ subscription · sequences", icon: "star2", tone: "var(--cc-accent)" },
  payment: { label: "Payment · sequences", icon: "payout", tone: "var(--cc-workshop)" },
  practitioner: { label: "Practitioner", icon: "practitioners", tone: "var(--cc-accent)" },
  marketing: { label: "Marketing · scheduled", icon: "comms", tone: "var(--cc-circle)" },
  security: { label: "Account & security", icon: "shield", tone: "var(--cc-circle)" },
  system: { label: "System", icon: "settings", tone: "var(--cc-text-3)" },
};

const ENGINE_NOTIFS = [
  { key: "booking_confirmed", name: "Booking confirmation", trigger: "booking.created", category: "booking", channels: ["email", "push", "in-app"], active: true, desc: "Fires the moment a booking lands — session name, time in the client's timezone, calendar file attached." },
  { key: "booking_cancelled", name: "Cancellation notice (cancel-with-care)", trigger: "booking.cancelled", category: "booking", channels: ["email", "push", "in-app"], active: true, desc: "The caring notification from the cancellation cascade — reason-shaped copy, refund line included." },
  { key: "session_reminder_24h", name: "Session reminder — 24 hours", trigger: "cron: reminders-hourly", category: "reminder", channels: ["email", "push"], active: true, desc: "Skips if the client booked within the last 24h (suppression rule)." },
  { key: "session_reminder_1h", name: "Session reminder — 1 hour + join link", trigger: "cron: reminders-5min", category: "reminder", channels: ["push", "in-app"], active: true, desc: "Includes the room join link and a device check." },
  { key: "hplus_trial", name: "Trial journey", trigger: "subscription.trial_started", category: "subscription", channels: ["email"], active: true, sequence: 4, desc: "Day 0 welcome · day 3 first practice nudge · day 5 what members keep · day 7 decision day. Stops the moment they convert." },
  { key: "hplus_winback", name: "Cancelled member win-back", trigger: "subscription.cancelled +30d", category: "subscription", channels: ["email"], active: false, desc: "Single kind note a month after cancellation. Paused — review tone before launch." },
  { key: "payment_dunning", name: "Failed payment ladder", trigger: "invoice.payment_failed", category: "payment", channels: ["email", "in-app"], active: true, sequence: 3, desc: "Kind notice → retry day 2 → retry day 5, progression pauses on the unpaid installment. The F1 dunning case is this ladder's end state." },
  { key: "payout_paid", name: "Payout sent", trigger: "payout.paid", category: "payment", channels: ["email", "push"], active: true, desc: "Amount, rail, and FX leg where applicable — mirrors the Earnings ledger line." },
  { key: "prac_insurance", name: "Insurance expiry ladder", trigger: "cron: insurance-daily", category: "practitioner", channels: ["email", "in-app"], active: true, sequence: 3, desc: "30 days · 14 days · 7 days before expiry, then the worklist row takes over." },
  { key: "prac_notice", name: "Notice delivery (flags & notices)", trigger: "case.notice_issued", category: "practitioner", channels: ["email", "in-app"], active: true, desc: "Carries the validated flag, the term, the remedy, and the deadline — Studio surface + email, always together." },
  { key: "weekly_digest", name: "Member weekly digest", trigger: "cron: digest-weekly", category: "marketing", channels: ["email"], active: true, desc: "Personalised from the For-you inputs — never sent to clients with digests off." },
  { key: "security_login", name: "New device sign-in", trigger: "auth.new_device", category: "security", channels: ["email"], active: true, desc: "Device, place, time, and the freeze link." },
  { key: "security_bankchange", name: "Bank details changed (48h hold)", trigger: "payout_method.changed", category: "security", channels: ["email", "push"], active: true, desc: "The takeover-protection notice — verified email only, with 'Wasn't you? Freeze my account now.'" },
  { key: "system_export", name: "Data export ready", trigger: "gdpr.export_ready", category: "system", channels: ["email"], active: true, desc: "Secure time-limited link to the GDPR archive." },
];

const ENGINE_RULES = [
  { id: "r1", name: "Quiet hours", desc: "No push between 22:00 and 08:00 in the recipient's timezone — email queues, push waits.", active: true },
  { id: "r2", name: "Fresh-booking suppression", desc: "Skip the 24h reminder when the booking is younger than 24 hours.", active: true },
  { id: "r3", name: "Sequence collision guard", desc: "A client never receives two sequence emails on the same day — the lower-priority step shifts.", active: true },
  { id: "r4", name: "Hard bounce auto-stop", desc: "Two hard bounces stops all email to that address and raises a worklist row.", active: true },
];

const ENGINE_CRONS = [
  { name: "reminders-hourly", expr: "0 * * * *", next: "in 23 min", cat: "notifications", active: true },
  { name: "reminders-5min", expr: "*/5 * * * *", next: "in 3 min", cat: "notifications", active: true },
  { name: "insurance-daily", expr: "0 6 * * *", next: "tomorrow 06:00", cat: "notifications", active: true },
  { name: "digest-weekly", expr: "0 9 * * 4", next: "Thu 09:00", cat: "notifications", active: true },
  { name: "payout-run-friday", expr: "0 10 * * 5", next: "Fri 10:00", cat: "financial", active: true },
  { name: "dunning-retries", expr: "0 2 * * *", next: "tonight 02:00", cat: "financial", active: true },
  { name: "engagement-rollup", expr: "30 1 * * *", next: "tonight 01:30", cat: "analytics", active: true },
];

window.CCCommsData = { COMMS_QUEUE, COMMS_CLIENTS, COMMS_NOTIFS, commsNotifIcon, ENGINE_CATS, ENGINE_NOTIFS, ENGINE_RULES, ENGINE_CRONS };
