/* global React, Icon, CCPracUI */
// ════════════════════════════════════════════════════════════════
// Heelar Control Centre — AD2 · practitioners domain additions
// Taxonomy queue · age chips · dual-clock · no-shows · join moment ·
// week calendar · suspension severity · payout hold · rejection sheet
// ════════════════════════════════════════════════════════════════
const { useState, useEffect } = React;

// ─── age chips: quiet sand, amber past threshold, never red ───
function AgeChip({ days, sla }) {
  const breach = days >= sla;
  return (
    <span className="cc-pill sm" title={breach ? `Past the ${sla}-day mark — also on Home's Critical tier` : `${days} day${days === 1 ? "" : "s"} in stage`}
      style={{ background: breach ? "var(--cc-amber-soft)" : "var(--cc-surface-3)", color: breach ? "var(--cc-amber)" : "var(--cc-text-3)", fontVariantNumeric: "tabular-nums" }}>
      {days}d{breach ? " · over" : ""}
    </span>
  );
}

// ─── dual-clock chip: interviewer zone · applicant zone ───
function DualClock({ host, them, zone }) {
  return (
    <span className="cc-dualclock" title={`Their local time · ${zone}`}>
      <Icon name="clock" size={11} />{host} <span className="sep">·</span> {them} <span className="zone">{zone}</span>
    </span>
  );
}

// ─── taxonomy proposals (Onboarding › Taxonomy tab) ───
const TAXONOMY_PROPOSALS = [
  { id: "tx1", name: "Somatic Experiencing", pillar: "Physical", applicant: "Priya Anand", evidence: "SEI practitioner certificate", similar: "Somatic therapy", age: 2 },
  { id: "tx2", name: "Forest bathing (Shinrin-yoku)", pillar: "Spiritual", applicant: "Sam Okafor", evidence: "ANFT guide credential", similar: null, age: 5 },
  { id: "tx3", name: "EFT tapping", pillar: "Emotional", applicant: "Elena Costa", evidence: "EFT International level 2", similar: "Energy work", age: 1 },
];
const PILLARS = ["Emotional", "Mental", "Physical", "Spiritual", "Social"];
const EXISTING_MODALITIES = ["Breathwork", "Somatic therapy", "Meditation", "Sound healing", "Energy work", "Yoga therapy", "Ayurveda", "Hypnotherapy", "Trauma therapy", "Acupuncture"];

// ─── interview no-shows + booked rows (dual-clocked) ───
const BOOKED_INTERVIEWS = [
  { id: "b1", who: "Priya Anand", date: "Wed 11 Jun", host: "10:00 BST", them: "14:30", zone: "IST", state: "upcoming", mins: 47 },
  { id: "b2", who: "Marcus Webb", date: "Wed 11 Jun", host: "14:30 BST", them: "14:30", zone: "BST", state: "joinable", mins: 6 },
  { id: "b3", who: "Sam Okafor", date: "Thu 12 Jun", host: "09:00 BST", them: "16:00", zone: "WITA", state: "upcoming", mins: 1380 },
  { id: "b4", who: "Lena Vogt", date: "Tue 10 Jun", host: "11:00 BST", them: "12:00", zone: "CEST", state: "applicant-missed", offers: 1 },
  { id: "b5", who: "Tomás Lind", date: "Mon 9 Jun", host: "15:00 BST", them: "16:00", zone: "CEST", state: "interviewer-missed" },
];

// week-view grid (interviewer zone), blocked dates shaded
const WEEK_GRID = {
  days: ["Mon 9", "Tue 10", "Wed 11", "Thu 12", "Fri 13"],
  blocked: ["Fri 13"],
  events: [
    { day: "Mon 9", time: "15:00", who: "Tomás Lind", them: "16:00 CEST", state: "interviewer-missed" },
    { day: "Tue 10", time: "11:00", who: "Lena Vogt", them: "12:00 CEST", state: "applicant-missed" },
    { day: "Wed 11", time: "10:00", who: "Priya Anand", them: "14:30 IST", state: "upcoming" },
    { day: "Wed 11", time: "14:30", who: "Marcus Webb", them: "14:30 BST", state: "joinable" },
    { day: "Thu 12", time: "09:00", who: "Sam Okafor", them: "16:00 WITA", state: "upcoming" },
  ],
};

// pending decisions with 48h SLA ages (hours)
const DECISION_AGES = { "a-elena": 54 };

window.CCPracAD2 = { AgeChip, DualClock, TAXONOMY_PROPOSALS, PILLARS, EXISTING_MODALITIES, BOOKED_INTERVIEWS, WEEK_GRID, DECISION_AGES };
