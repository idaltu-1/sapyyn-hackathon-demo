# Sapyyn hackathon demo

A stripped, public-safe demo of the **Sapyyn** dental referral and network management platform, with a **GPT-5.6 powered referral triage agent** at its core, built with **OpenAI Codex**.

Sapyyn connects general dentists, specialists, and patients. Referrals are created via QR codes, NFC tap cards, 6-digit codes, or a public web form, then tracked through a pipeline (new to converted). This demo focuses on one high-value workflow and adds an AI triage step: GPT-5.6 reads an incoming referral note and proposes an urgency level, a plain-language summary, medical coordination flags, and a warm, no-pressure message the practice can send the patient.

Live product: https://portal.sapyyn.com

> This repository is a purpose-built demo. It contains **synthetic data only** — no real patients, no real providers, no PHI, no secrets. It is not the production Sapyyn codebase.

## How Codex and GPT-5.6 were used

> Action required: edit this section so it matches exactly what you did. The two claims below must be true. Do not claim Codex built code you wrote another way.

**OpenAI Codex (development):** Codex was used as the coding agent to scaffold and iterate this demo — generating the React portal shell, the referral pipeline and status controls, the public referral form, and the GPT-5.6 triage client in `src/ai.js`. Development was driven through natural-language prompts to Codex, with the tokens and copy taken from the Sapyyn design system. (Describe your specific Codex workflow here: what you prompted, what it generated, what you refined.)

**GPT-5.6 (product runtime):** GPT-5.6 is the model behind the referral triage agent. When staff open a referral and click **Run GPT-5.6 triage**, the note is sent to GPT-5.6 (`src/ai.js`), which returns structured JSON: an urgency classification (routine, soon, urgent, emergency), a one-sentence summary, medical coordination flags (for example anticoagulation, diabetes, possible infection), and a compliant, no-pressure patient message. This turns an unstructured referral into a prioritized, actionable item and drafts the first patient touch.

## Where the AI lives

The AI core is [`src/ai.js`](src/ai.js). It calls GPT-5.6 through an OpenAI-compatible chat completions endpoint and requests a JSON response that drives the urgency chip, summary, flags, and suggested message in the UI. If no API key is configured, the app falls back to a small deterministic mock so reviewers can click through without credentials.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (default http://localhost:5173).

To enable live GPT-5.6 output:

```bash
cp .env.example .env
# then put your OpenAI API key in .env
```

`.env` values:

| var | default | meaning |
| --- | --- | --- |
| `VITE_OPENAI_BASE_URL` | `https://api.openai.com/v1` | OpenAI-compatible endpoint |
| `VITE_OPENAI_MODEL` | `gpt-5.6` | model name (set the exact id the event provides) |
| `VITE_OPENAI_API_KEY` | _none_ | your key. Never commit it |

Security note: a browser-exposed key is fine for local review only. For any public deployment, proxy the call through a small backend and point `VITE_OPENAI_BASE_URL` at that proxy so the key never ships to the client.

## What to try

1. **Overview** — practice metrics and recent referrals.
2. **Referrals** — open any referral, click **Run GPT-5.6 triage**, watch the model set urgency, summarize, flag medical considerations, and draft a patient message. Change status through the pipeline.
3. **Public referral form** — submit a synthetic referral and watch it land in the pipeline with a confirmation code.

## Tech

React + Vite. Design tokens taken from the Sapyyn design system. Fonts (Inter, JetBrains Mono) load from Google Fonts. No other third-party assets.

## License

MIT. See [LICENSE](LICENSE). Fonts are licensed under the SIL Open Font License by their respective authors.
