import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const SYSTEM_PROMPT = `You are a dental referral triage assistant for an oral surgery practice.
Given a synthetic referral note, respond in strict JSON with keys:
"urgency" (one of: routine, soon, urgent, emergency),
"summary" (one sentence, plain language),
"flags" (array of short clinical or medical coordination flags),
"suggested_message" (a warm, no-pressure scheduling message; never diagnose or guarantee outcomes).
Return only JSON. Sentence case. No emojis.`

function sendJson(response, status, body) {
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify(body))
}

async function readJson(request, maxBytes = 16_384) {
  let raw = ''
  for await (const chunk of request) {
    raw += chunk
    if (Buffer.byteLength(raw) > maxBytes) throw new Error('request too large')
  }
  return JSON.parse(raw || '{}')
}

function localTriageProxy(env) {
  return {
    name: 'sapyyn-local-triage-proxy',
    configureServer(server) {
      server.middlewares.use('/api/triage', async (request, response, next) => {
        if (request.method !== 'POST') return next()
        if (!env.OPENAI_API_KEY) return sendJson(response, 503, { error: 'Local GPT-5.6 is not configured.' })

        try {
          const body = await readJson(request)
          const note = typeof body.note === 'string' ? body.note.trim() : ''
          if (!note || note.length > 8_000) return sendJson(response, 400, { error: 'A synthetic referral note is required.' })

          const baseUrl = (env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
          const upstream = await fetch(`${baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
              model: env.OPENAI_MODEL || 'gpt-5.6',
              messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: note }
              ],
              response_format: { type: 'json_object' }
            })
          })

          if (!upstream.ok) {
            console.error(`OpenAI triage request failed with status ${upstream.status}`)
            return sendJson(response, 502, { error: 'The model service could not complete triage.' })
          }

          const result = await upstream.json()
          const content = result.choices?.[0]?.message?.content
          return sendJson(response, 200, JSON.parse(content || '{}'))
        } catch (error) {
          console.error('Local triage proxy error:', error.message)
          return sendJson(response, 400, { error: 'The triage request could not be processed.' })
        }
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localTriageProxy(env)],
    define: {
      'import.meta.env.VITE_LOCAL_AI_ENABLED': JSON.stringify(env.OPENAI_API_KEY ? 'true' : 'false')
    },
    server: { port: 5173 }
  }
})
