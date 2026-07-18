// Synthetic demo data only. No real patients, providers, or PHI.
// All names, codes, and notes are fabricated for demonstration.

export const STATUSES = ['new', 'needs review', 'contacted', 'scheduled', 'seen', 'converted']
export const URGENCY = ['routine', 'soon', 'urgent', 'emergency']
export const SOURCES = ['qr', 'tap card', '6-digit code', 'web form']

export const referrals = [
  {
    id: 'r1', confirmation: 'DEMO-4821', patient: 'Synthetic patient A', urgency: 'urgent', source: 'qr',
    status: 'needs review', created: '2026-07-16',
    note: 'Synthetic scenario: a fractured lower molar with a failed restoration. The sample record includes diabetes and anticoagulation considerations and asks about implant and sedation options.'
  },
  {
    id: 'r2', confirmation: 'DEMO-4822', patient: 'Synthetic patient B', urgency: 'soon', source: 'web form',
    status: 'new', created: '2026-07-16',
    note: 'Synthetic scenario: a denture consultation for a person exploring full-arch fixed treatment and asking about cost and timeline.'
  },
  {
    id: 'r3', confirmation: 'DEMO-4823', patient: 'Synthetic patient C', urgency: 'emergency', source: '6-digit code',
    status: 'new', created: '2026-07-17',
    note: 'Synthetic scenario: swelling, severe pain, and difficulty opening, with a possible infection requiring prompt review.'
  },
  {
    id: 'r4', confirmation: 'DEMO-4824', patient: 'Synthetic patient D', urgency: 'routine', source: 'tap card',
    status: 'contacted', created: '2026-07-14',
    note: 'Synthetic scenario: an asymptomatic wisdom-teeth evaluation referred for imaging review and consultation.'
  },
  {
    id: 'r5', confirmation: 'DEMO-4825', patient: 'Synthetic patient E', urgency: 'soon', source: 'qr',
    status: 'scheduled', created: '2026-07-12',
    note: 'Synthetic scenario: a mobile implant requiring evaluation for possible revision.'
  },
  {
    id: 'r6', confirmation: 'DEMO-4826', patient: 'Synthetic patient F', urgency: 'routine', source: 'web form',
    status: 'seen', created: '2026-07-08',
    note: 'Synthetic scenario: a single-tooth implant consultation awaiting imaging review.'
  },
  {
    id: 'r7', confirmation: 'DEMO-4827', patient: 'Synthetic patient G', urgency: 'urgent', source: 'tap card',
    status: 'converted', created: '2026-07-02',
    note: 'Synthetic scenario: a full-arch reconstruction with bone-grafting considerations and a scheduled procedure.'
  },
  {
    id: 'r8', confirmation: 'DEMO-4828', patient: 'Synthetic patient H', urgency: 'soon', source: '6-digit code',
    status: 'needs review', created: '2026-07-15',
    note: 'Synthetic scenario: sinus-lift and implant planning with a sleep-apnea coordination flag and a question about sedation.'
  }
]

export function metrics(rows) {
  return {
    total: rows.length,
    needsReview: rows.filter(r => r.status === 'needs review' || r.status === 'new').length,
    scheduled: rows.filter(r => r.status === 'scheduled').length,
    converted: rows.filter(r => r.status === 'converted').length
  }
}
