# Sapyyn hackathon demo

A public-safe demonstration of the **Sapyyn** dental referral workflow, with a secure **GPT-5.6 referral-triage integration** and a credential-free deterministic mode for reviewers.

Sapyyn helps practices receive, prioritize, and track referrals. This focused demo shows a referral pipeline, a synthetic public intake form, status management, and structured AI triage that proposes urgency, summarizes the referral, identifies coordination flags, and drafts a warm scheduling message.

- **Source:** https://github.com/idaltu-1/sapyyn-hackathon-demo
- **Production product:** https://portal.sapyyn.com
- **Demo video:** [Watch the 48-second narrated Sapyyn demo on YouTube](https://youtu.be/SlIyZH75m0w)

> This repository is a purpose-built demo. It contains synthetic records only, no real patients or providers, no PHI, and no credentials. It is not the production Sapyyn codebase and is not for clinical use.

## How Codex and GPT-5.6 were used

### OpenAI Codex: development and release engineering

Codex was used as an engineering agent to turn the supplied prototype into a public-release repository. In this repository, Codex:

- audited source, dependencies, assets, documentation, and Git staging for IP, PHI, secret, and provenance risk;
- replaced realistic-looking sample identities with unmistakably synthetic records;
- moved the OpenAI credential boundary out of browser code and into a local server-side proxy;
- added deterministic public-demo behavior, response normalization, safety tests, and dependency notices;
- corrected unsupported privacy claims and documented the exact demo/runtime boundary;
- ran the build, tests, dependency audit, secret scan, and public-repository verification before pushing.

The work was driven by natural-language requirements and then checked against the actual files and build output. Codex did not rewrite the private production repository or publish its history.

### GPT-5.6: product runtime

The live AI path targets GPT-5.6 through the server-side development proxy in [`vite.config.js`](vite.config.js). When configured, the referral note is sent with a constrained system prompt and the model returns structured JSON containing:

- `urgency`: routine, soon, urgent, or emergency;
- a one-sentence plain-language summary;
- medical coordination flags;
- a warm, no-pressure scheduling message that does not diagnose or promise outcomes.

The browser integration in [`src/ai.js`](src/ai.js) validates and limits the returned fields before rendering them. The public build does not contain an API key. Without a secure proxy, the UI clearly labels and uses a deterministic fallback so judges can complete the workflow without credentials.

**Verification boundary:** the deterministic path, secure credential boundary, tests, and production build are verified in this repository. A live GPT-5.6 response requires an event-authorized API key and model ID in `.env.local`; no credential is included here.

## Run it

Requirements: Node.js 20.19 or later (or Node.js 22.12 or later).

```bash
npm ci
npm test
npm run dev
```

Open the printed local URL, normally `http://localhost:5173`.

### Enable live GPT-5.6 locally

```bash
cp .env.example .env.local
# Add an event-authorized OpenAI API key and exact model ID to .env.local.
npm run dev
```

The key is read only by the Vite development server. It is never exposed through a `VITE_*` variable or included in the browser bundle.

For a hosted demo, deploy a server-side endpoint with the same `{ "note": "..." }` request and structured response contract, then set `VITE_AI_PROXY_URL` to that endpoint. Never put an API key in a `VITE_*` variable.

## What to try

1. **Overview:** review referral totals and the visible AI mode.
2. **Referrals:** open a synthetic referral, run triage, inspect urgency/summary/flags/message, and move the referral through the status pipeline.
3. **Public referral form:** submit synthetic information and confirm that the new referral appears in the pipeline with a demo confirmation code.

## Verification

```bash
npm test
npm run build
npm audit
```

The public-safety tests assert that seed records are explicitly synthetic, browser code cannot accept an OpenAI key, the HTML makes no third-party asset request, and publication TODOs do not return.

## Public-release documentation

- [IP and compliance audit](IP_AUDIT.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)
- [Demo video shot list and rights checklist](VIDEO_SHOTLIST.md)
- [MIT license](LICENSE)

## Technology

React 18 and Vite 8. The interface uses system fonts and contains no images, videos, third-party logos, icon libraries, or remote design assets.

## License

Original demo code and documentation are available under the MIT License. Third-party packages retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
