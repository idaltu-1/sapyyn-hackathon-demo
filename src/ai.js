// GPT-5.6 referral triage client.
//
// The browser sends only a synthetic referral note to a same-origin or
// explicitly configured server-side proxy. API credentials never belong in a
// VITE_* variable because Vite embeds those values in the browser bundle.

const CONFIGURED_PROXY = import.meta.env.VITE_AI_PROXY_URL || ''
const LOCAL_PROXY_ENABLED = import.meta.env.VITE_LOCAL_AI_ENABLED === 'true'
const ENDPOINT = CONFIGURED_PROXY || (LOCAL_PROXY_ENABLED ? '/api/triage' : '')

export const AI_ENABLED = Boolean(ENDPOINT)
export const AI_LABEL = AI_ENABLED
  ? 'GPT-5.6 via server-side proxy'
  : 'deterministic demo mode'

export async function triage(note) {
  if (!ENDPOINT) return mockTriage(note)

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note })
  })

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}))
    throw new Error(detail.error || `request failed with status ${res.status}`)
  }

  return normalize(await res.json())
}

function normalize(value) {
  const allowed = new Set(['routine', 'soon', 'urgent', 'emergency'])
  return {
    urgency: allowed.has(value?.urgency) ? value.urgency : 'soon',
    summary: String(value?.summary || '').slice(0, 500),
    flags: Array.isArray(value?.flags)
      ? value.flags.slice(0, 10).map(flag => String(flag).slice(0, 80))
      : [],
    suggested_message: String(value?.suggested_message || '').slice(0, 1000)
  }
}

// Deterministic offline stand-in so reviewers can use the public demo without
// credentials. It is visibly labeled and is not represented as model output.
function mockTriage(note) {
  const text = note.toLowerCase()
  let urgency = 'routine'
  if (/(swelling|infection|severe pain|spreading|difficulty opening)/.test(text)) urgency = 'emergency'
  else if (/(fractured|failed|mobile|blood thinner|anticoag|revision)/.test(text)) urgency = 'urgent'
  else if (/(denture|full-arch|sinus lift|sleep apnea|implant)/.test(text)) urgency = 'soon'

  const flags = []
  if (/diab/.test(text)) flags.push('diabetes')
  if (/(blood thinner|anticoag)/.test(text)) flags.push('anticoagulation')
  if (/(sleep apnea|cpap)/.test(text)) flags.push('sleep apnea / sedation')
  if (/(infection|swelling)/.test(text)) flags.push('possible infection')
  if (/bone loss|bone-graft/.test(text)) flags.push('bone grafting consideration')

  return {
    urgency,
    summary: 'Deterministic demo summary. Configure the server-side proxy for live GPT-5.6 output.',
    flags,
    suggested_message: 'Thank you for trusting us with your care. We would like to review your case and answer your questions with no pressure. Reply here or call the office and we will find a time that works for you.'
  }
}
