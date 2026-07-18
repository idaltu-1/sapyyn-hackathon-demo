// Synthetic demo data only. No real patients, providers, or PHI.
// All names, codes, and notes are fabricated for demonstration.

export const STATUSES = ['new', 'needs review', 'contacted', 'scheduled', 'seen', 'converted']
export const URGENCY = ['routine', 'soon', 'urgent', 'emergency']
export const SOURCES = ['qr', 'tap card', '6-digit code', 'web form']

export const referrals = [
  {
    id: 'r1', confirmation: 'SPY-4821', patient: 'Marcus D.', urgency: 'urgent', source: 'qr',
    status: 'needs review', created: '2026-07-16',
    note: 'Referring GP reports a fractured lower left molar with prior failed restoration. Patient is diabetic (A1C reportedly ~7.8) and takes a blood thinner. Asking about implant options and whether extraction can be done under sedation.'
  },
  {
    id: 'r2', confirmation: 'SPY-4822', patient: 'Eleanor V.', urgency: 'soon', source: 'web form',
    status: 'new', created: '2026-07-16',
    note: 'Long-time denture wearer, unhappy with fit, interested in full-arch fixed teeth. No major medical history noted on the form. Wants to understand cost and timeline.'
  },
  {
    id: 'r3', confirmation: 'SPY-4823', patient: 'Priya K.', urgency: 'emergency', source: '6-digit code',
    status: 'new', created: '2026-07-17',
    note: 'Swelling and severe pain lower right, spreading over two days, difficulty opening. Possible infection. Requests to be seen as soon as possible.'
  },
  {
    id: 'r4', confirmation: 'SPY-4824', patient: 'Thomas R.', urgency: 'routine', source: 'tap card',
    status: 'contacted', created: '2026-07-14',
    note: 'Wisdom teeth evaluation, ages 24, no symptoms currently, referred for panoramic review and consult.'
  },
  {
    id: 'r5', confirmation: 'SPY-4825', patient: 'Grace L.', urgency: 'soon', source: 'qr',
    status: 'scheduled', created: '2026-07-12',
    note: 'Failed single implant placed elsewhere two years ago, now mobile. Seeking revision. Non-smoker, otherwise healthy.'
  },
  {
    id: 'r6', confirmation: 'SPY-4826', patient: 'Daniel P.', urgency: 'routine', source: 'web form',
    status: 'seen', created: '2026-07-08',
    note: 'Missing upper premolar, wants a single implant. Consult completed, awaiting scan review.'
  },
  {
    id: 'r7', confirmation: 'SPY-4827', patient: 'Anita S.', urgency: 'urgent', source: 'tap card',
    status: 'converted', created: '2026-07-02',
    note: 'Full-arch upper reconstruction, significant bone loss. Treatment plan accepted, surgery scheduled.'
  },
  {
    id: 'r8', confirmation: 'SPY-4828', patient: 'Robert M.', urgency: 'soon', source: '6-digit code',
    status: 'needs review', created: '2026-07-15',
    note: 'Referred for sinus lift and implants upper posterior. History of sleep apnea, uses CPAP. Asking about sedation safety.'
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
