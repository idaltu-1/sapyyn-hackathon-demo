// GPT-5.6 referral triage client.
//
// This is the AI core of the demo. It sends a synthetic referral note to
// OpenAI's GPT-5.6 via an OpenAI-compatible chat completions endpoint and
// gets back structured triage: urgency, a plain-language summary, medical
// coordination flags, and a warm no-pressure message to the patient.
//
// Config comes from .env (see .env.example):
//   VITE_OPENAI_BASE_URL  default https://api.openai.com/v1
//   VITE_OPENAI_MODEL     default gpt-5.6
//   VITE_OPENAI_API_KEY   your key (NEVER commit it)
//
// SECURITY: a browser-exposed key is fine for a local demo only. For any
// public deployment, proxy this call through a small backend so the key is
// never shipped to the client, and point VITE_OPENAI_BASE_URL at that proxy.
//
// If no key/base is configured, a deterministic mock runs so reviewers can
// click through the UI without credentials.

const BASE = import.meta.env.VITE_OPENAI_BASE_URL || 'https://api.openai.com/v1'
const MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-5.6'
const KEY = import.meta.env.VITE_OPENAI_API_KEY

const SYSTEM = `You are a dental referral triage assistant for an oral surgery practice.
Given a referral note, respond in strict JSON with keys:
"urgency" (one of: routine, soon, urgent, emergency),
"summary" (one sentence, plain language),
"flags" (array of short clinical or medical coordination flags, e.g. "anticoagulation", "diabetes", "possible infection"),
"suggested_message" (a warm, no-pressure message the practice could send to invite the patient to schedule; never diagnose; never guarantee outcomes).
Return only JSON. Sentence case. No emojis.`

export const AI_ENABLED = Boolean(KEY)
export const AI_LABEL = AI_ENABLED ? `GPT-5.6 (${MODEL})` : 'built-in mock (add your OpenAI key in .env for GPT-5.6)'

export async function triage(note) {
  if (!KEY) return mockTriage(note)
  const res = await fetch(`${BASE.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: note }
      ],
      response_format: { type: 'json_object' }
    })
  })
  if (!res.ok) throw new Error(`GPT-5.6 request failed: ${res.status}`)
  const data = await res.json()
  const text = data.choices?.[0]?.message?.content ?? '{}'
  return parseLoose(text)
}

function parseLoose(text) {
  try { return JSON.parse(text) } catch (_) {}
  const m = text.match(/\{[\s\S]*\}/)
  if (m) { try { return JSON.parse(m[0]) } catch (_) {} }
  return { urgency: 'soon', summary: text.slice(0, 160), flags: [], suggested_message: '' }
}

// Deterministic offline stand-in so the UI works without an API key.
function mockTriage(note) {
  const t = note.toLowerCase()
  let urgency = 'routine'
  if (/(swelling|infection|severe pain|spreading|as soon as possible|difficulty opening)/.test(t)) urgency = 'emergency'
  else if (/(fractured|failed|mobile|blood thinner|revision)/.test(t)) urgency = 'urgent'
  else if (/(denture|full-arch|sinus lift|sleep apnea|implant)/.test(t)) urgency = 'soon'

  const flags = []
  if (/diab/.test(t)) flags.push('diabetes')
  if (/(blood thinner|anticoag)/.test(t)) flags.push('anticoagulation')
  if (/(sleep apnea|cpap)/.test(t)) flags.push('sleep apnea / sedation')
  if (/(infection|swelling)/.test(t)) flags.push('possible infection')
  if (/bone loss/.test(t)) flags.push('bone grafting likely')

  return {
    urgency,
    summary: 'Referral summarized by built-in mock. Add your OpenAI key in .env for live GPT-5.6 output.',
    flags,
    suggested_message:
      'Thank you for trusting us with your care. We would like to review your case and answer your questions with no pressure. Reply here or call the office and we will find a time that works for you.'
  }
}
