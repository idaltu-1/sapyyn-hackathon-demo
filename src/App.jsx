import { useMemo, useState } from 'react'
import { referrals as seed, metrics, STATUSES, URGENCY } from './data.js'
import { triage, AI_LABEL } from './ai.js'

const NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'public', label: 'Public referral form' }
]

export default function App() {
  const [view, setView] = useState('overview')
  const [rows, setRows] = useState(seed)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Sapyyn</div>
        </div>
        {NAV.map(n => (
          <button key={n.id} type="button" className={`nav-item ${view === n.id ? 'active' : ''}`} onClick={() => setView(n.id)}>
            {n.label}
          </button>
        ))}
        <div className="nav-spacer" />
        <div className="nav-foot">
          Public demo. Synthetic data only.<br />Not for clinical use.
        </div>
      </aside>

      <main className="content">
        {view === 'overview' && <Overview rows={rows} />}
        {view === 'referrals' && <Referrals rows={rows} setRows={setRows} />}
        {view === 'public' && <PublicForm onSubmit={r => { setRows([r, ...rows]); setView('referrals') }} />}
      </main>
    </div>
  )
}

function Overview({ rows }) {
  const m = metrics(rows)
  return (
    <>
      <div className="page-title">Overview</div>
      <div className="subtle mt-1">Referral activity across your practice.</div>
      <div className="row mt-3">
        <Stat label="Total referrals" value={m.total} />
        <Stat label="Needs review" value={m.needsReview} />
        <Stat label="Scheduled" value={m.scheduled} />
        <Stat label="Converted" value={m.converted} />
      </div>
      <div className="banner mt-3">
        Demonstration environment. Every record is synthetic; do not enter personal or health information.
      </div>
      <div className="card mt-3">
        <div className="between">
          <h3>Recent referrals</h3>
          <span className="tag">AI triage: {AI_LABEL}</span>
        </div>
        <div className="table-scroll mt-2">
          <ReferralTable rows={rows.slice(0, 5)} />
        </div>
      </div>
    </>
  )
}

function Stat({ label, value }) {
  return (
    <div className="card stat">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  )
}

function ReferralTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Patient</th><th>Confirmation</th><th>Urgency</th><th>Source</th><th>Status</th><th>Created</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && <tr><td colSpan="6" className="subtle">No referrals.</td></tr>}
        {rows.map(r => (
          <tr key={r.id}>
            <td>{r.patient}</td>
            <td className="mono">{r.confirmation}</td>
            <td><span className={`chip ${r.urgency}`}>{r.urgency}</span></td>
            <td className="pill-src">{r.source}</td>
            <td><span className="chip status">{r.status}</span></td>
            <td className="subtle">{r.created}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Referrals({ rows, setRows }) {
  const [openId, setOpenId] = useState(null)
  const open = useMemo(() => rows.find(r => r.id === openId), [rows, openId])

  return (
    <>
      <div className="between">
        <div>
          <div className="page-title">Referrals</div>
          <div className="subtle mt-1">Track each referral from new to converted.</div>
        </div>
      </div>
      <div className="card table-card mt-3" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr><th>Patient</th><th>Confirmation</th><th>Urgency</th><th>Source</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.patient}</td>
                <td className="mono">{r.confirmation}</td>
                <td><span className={`chip ${r.urgency}`}>{r.urgency}</span></td>
                <td className="pill-src">{r.source}</td>
                <td>
                  <select value={r.status} onChange={e => setRows(rows.map(x => x.id === r.id ? { ...x, status: e.target.value } : x))} style={{ width: 'auto', margin: 0 }}>
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="btn ghost" onClick={() => setOpenId(r.id === openId ? null : r.id)}>{r.id === openId ? 'Close' : 'Open'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {open && <ReferralDetail key={open.id} referral={open} onUrgency={u => setRows(rows.map(x => x.id === open.id ? { ...x, urgency: u } : x))} />}
    </>
  )
}

function ReferralDetail({ referral, onUrgency }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  async function run() {
    setLoading(true); setError(null); setResult(null)
    try {
      const r = await triage(referral.note)
      setResult(r)
      if (URGENCY.includes(r.urgency)) onUrgency(r.urgency)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card mt-3">
      <div className="between">
        <h3>Clinical referral details</h3>
        <span className="mono">{referral.confirmation}</span>
      </div>
      <div className="ai-out">{referral.note}</div>

      <div className="mt-2">
        <button className="btn" onClick={run} disabled={loading}>
          {loading ? 'Triaging…' : 'Run GPT-5.6 triage'}
        </button>
        <span className="tag" style={{ marginLeft: '0.6rem' }}>{AI_LABEL}</span>
      </div>

      {error && <div className="ai-out" style={{ color: 'var(--urgent)' }}>Could not run GPT-5.6 triage: {error}. Check the server-side configuration, or remove it to use the built-in mock.</div>}

      {result && (
        <div className="ai-out">
          <div><strong>Suggested urgency:</strong> <span className={`chip ${URGENCY.includes(result.urgency) ? result.urgency : 'soon'}`}>{result.urgency}</span></div>
          <div className="mt-1"><strong>Summary:</strong> {result.summary}</div>
          {result.flags?.length > 0 && (
            <div className="mt-1"><strong>Flags:</strong> {result.flags.map((f, i) => <span key={i} className="tag" style={{ marginRight: 4 }}>{f}</span>)}</div>
          )}
          {result.suggested_message && (
            <div className="mt-2"><strong>Suggested patient message:</strong><br />{result.suggested_message}</div>
          )}
        </div>
      )}
    </div>
  )
}

function PublicForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [done, setDone] = useState(null)

  function submit(e) {
    e.preventDefault()
    const conf = 'DEMO-' + Math.floor(1000 + Math.random() * 9000)
    const r = {
      id: 'r' + Date.now(), confirmation: conf, patient: name || 'Synthetic new patient',
      urgency: 'soon', source: 'web form', status: 'new',
      created: new Date().toISOString().slice(0, 10), note: note || 'Submitted via public form.'
    }
    setDone(conf)
    setTimeout(() => onSubmit(r), 1200)
  }

  return (
    <>
      <div className="hero">
        <div className="pill-src" style={{ color: 'rgba(255,255,255,0.85)' }}>You were referred to Sapyyn</div>
        <h1 className="mt-1">Submit your information</h1>
        <p style={{ maxWidth: 520 }}>The practice will review and contact you to schedule. No judgment. No pressure. Just honest answers and world-class care.</p>
        <div className="white-card">
          {done ? (
            <div>
              <strong>Submitted.</strong> Your confirmation code is <span className="mono">{done}</span>. Taking you to the pipeline…
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className="field">Your name
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Synthetic patient name" required />
              </label>
              <label className="field">What is going on? (optional)
                <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Tell us what happened and any questions you have." />
              </label>
              <button className="btn mt-2" type="submit">Submit referral</button>
              <div className="subtle mt-1" style={{ fontSize: 12 }}>Demo form. Do not enter real personal or health information.</div>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
