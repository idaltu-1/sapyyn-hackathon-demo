# Sapyyn hackathon demo: IP and compliance audit

Audit date: 2026-07-18

Scope: the public-demo checkout at `/Users/idaltu/sapyyn-hackathon-demo`

Brands: Sapyyn and ReferralTap are owner-supplied brands and are treated as owned by the submitter.

## Executive status

The current `main` working tree is suitable for a public demo after the automated fixes in this report and final verification. It is intentionally separate from the private production codebase.

One high-severity manual issue remains: an earlier version was pushed before this audit was complete, so prior public Git commits contain realistic-looking but described-as-fabricated names and the retired browser-key configuration path. No real secret was found, but removing those historical objects would require a history rewrite and force-push. That action is not authorized by this audit.

## Issues and actions

| Severity | Issue | Action |
| --- | --- | --- |
| High | Browser code accepted `VITE_OPENAI_API_KEY`, which Vite would embed in a client bundle. | Removed. Live local requests now pass through a Vite server-side proxy using unprefixed environment variables. Hosted builds require a secure proxy URL. |
| High | Prior commits in the already-public repository retain the retired browser-key path and realistic-looking synthetic identities. | Fixed at current `main`. History rewrite is flagged for explicit owner approval; no force-push was performed. No actual key was found. |
| Medium | Seed records used plausible partial names and detailed health narratives that could be mistaken for PHI. | Replaced with `Synthetic patient A-H`, `DEMO-*` codes, and notes prefixed `Synthetic scenario:`. |
| Medium | UI and video copy claimed PHI logging, role-based export controls, and redaction that this small demo does not implement. | Replaced with accurate synthetic-data and not-for-clinical-use language. |
| Medium | README contained an unfinished instruction and overstated Codex/GPT-5.6 verification. | Rewritten with exact Codex contributions, the secure runtime design, deterministic fallback, and an explicit live-model verification boundary. |
| Low | Google Fonts created a remote dependency and third-party request. | Removed. The demo uses system sans-serif and monospace stacks. |
| Low | Generated Vite timestamp files, build outputs, video exports, and local environment variants could be accidentally committed. | Added explicit `.gitignore` rules. |
| Low | Third-party dependency attribution was incomplete. | Added a complete lockfile-derived inventory in `THIRD_PARTY_NOTICES.md`. |

## Pass 1: visual and brand assets

- The current source tree contains no images, video, SVG, screenshots, stock renders, vendor logos, branded signage, or third-party trade dress.
- The Sapyyn mark is rendered as owner-supplied text and a CSS initial badge.
- No visual asset required deletion, replacement, or cropping.
- Generated `dist/` and `dist2/` directories are ignored and are not publication inputs.

Assets touched: none.

## Pass 2: fonts, icons, and open-source licenses

- Remote Inter and JetBrains Mono requests were removed; no font files are bundled.
- No icon library, Bootstrap, Material Icons, Tailwind, shadcn/ui, Lucide, or other design-system package is used.
- Direct runtime dependencies: React and React DOM (MIT).
- Direct build dependencies: Vite and `@vitejs/plugin-react` (MIT).
- The lockfile currently resolves 52 package entries: 36 MIT, 12 MPL-2.0 platform variants, 1 ISC, 1 BSD-3-Clause, 1 Apache-2.0, and 1 0BSD. No package lacks a declared license in the lockfile. The MPL-2.0 packages are development-only Lightning CSS platform variants; their source is not committed or modified here.
- Full package/version/license inventory: `THIRD_PARTY_NOTICES.md`.

Status: compatible with public MIT-licensed source distribution. Dependencies retain their own licenses.

## Pass 3: demo video path

- No demo video or music file is tracked.
- `VIDEO_SHOTLIST.md` now contains a rights checklist and uses only product UI, owner-supplied brand text, and synthetic data.
- Do not add copyrighted music, third-party logos, browser bookmarks, notifications, account names, API dashboards, credentials, or real patient/provider information to the recording.
- Devpost accepts public YouTube, Vimeo, or Youku URLs. The final upload must use one of those services and remain publicly viewable.

## Pass 4: PHI and real data

- Current seed records are unmistakably synthetic.
- No emails, phone numbers, street addresses, dates of birth, NPI numbers, provider identities, database dumps, screenshots, or clinical attachments are tracked.
- The public form visibly says not to enter personal or health information.
- Automated tests enforce the synthetic patient/code/note markers.

Current tree result: no real PHI or PII found.

History result: earlier commits retain realistic-looking but declared-fabricated sample names. Manual history decision required.

## Pass 5: secrets and credentials

- No live API key, token, password, private key, webhook secret, database URL, session cookie, or populated environment file was found in the current tracked tree.
- `.env.example` contains a textual replacement instruction, not a credential.
- `.env*` is ignored except `.env.example`.
- The OpenAI key is server-side only and never uses a `VITE_*` name.

Rotation required: none based on this demo repository. If a real key was ever placed in a local `.env*` file or pasted into a public issue/video, rotate it outside this repository.

## Pass 6: trade secrets and proprietary logic

| Component | Recommendation | Trade-off |
| --- | --- | --- |
| Deterministic triage fallback | Keep | It is a simple keyword demo, not novel matching or scoring logic. It makes review possible without credentials. |
| GPT-5.6 prompt and response contract | Keep | Demonstrates the hackathon AI workflow. The prompt is constrained but not a proprietary production routing engine. |
| Referral status metrics | Keep | Basic counts are commodity workflow logic. |
| Production matching, routing, billing, integration, automation, and PHI controls | Keep private | They are excluded from this repository. Publishing them would add security and competitive risk without improving this focused demo. |

## Pass 7: attribution and provenance

- Sapyyn and ReferralTap are owner-supplied brands.
- The initial demo prototype was supplied from the owner's local AI-development workspace. Codex's public-release changes are described precisely in the README.
- No copied snippet, third-party visual, vendor documentation, or unlicensed marketing copy was identified in the current tree.
- Open-source provenance is represented by `package-lock.json` and `THIRD_PARTY_NOTICES.md`.

## Manual review required

1. **Git history:** decide whether to authorize a clean-history replacement/force-push so the retired realistic-looking sample identities and browser-key configuration disappear from earlier public commits. This audit did not rewrite history.
2. **GPT-5.6 evidence:** run one live triage with the event-authorized API key and exact model ID before recording if the hackathon requires proof of model execution. Do not expose the key in the browser, terminal capture, or video.
3. **Video:** record only the synthetic demo, review every frame, use no unlicensed music, upload to YouTube/Vimeo/Youku, and add the public URL to the README and Devpost.
4. **Provenance warranty:** the owner should confirm that the supplied prototype and Sapyyn design tokens are solely owned and that the hackathon rules permit AI-assisted code.
5. **Legal scope:** this is an engineering audit, not a legal opinion. Counsel should review any formal originality or HIPAA warranty if required by the event.
