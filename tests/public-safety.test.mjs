import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { metrics, referrals } from '../src/data.js'

test('seed records are unmistakably synthetic', () => {
  assert.equal(referrals.length, 8)
  for (const referral of referrals) {
    assert.match(referral.patient, /^Synthetic patient [A-H]$/)
    assert.match(referral.confirmation, /^DEMO-\d{4}$/)
    assert.match(referral.note, /^Synthetic scenario:/)
  }
})

test('metrics summarize the referral pipeline', () => {
  assert.deepEqual(metrics(referrals), {
    total: 8,
    needsReview: 4,
    scheduled: 1,
    converted: 1
  })
})

test('browser source cannot accept an OpenAI API key', async () => {
  const source = await readFile(new URL('../src/ai.js', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /VITE_OPENAI_API_KEY|Authorization\s*:/)
})

test('public HTML has no third-party asset requests', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.doesNotMatch(html, /https?:\/\//)
})

test('README contains no unfinished publication instruction', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8')
  assert.doesNotMatch(readme, /Action required|Describe your specific/i)
})
