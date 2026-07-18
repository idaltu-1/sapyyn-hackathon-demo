# IP and compliance notes for this demo repo

This repo was built clean for public submission. Status of the usual risk areas:

- **PHI / real data:** none. All patients, confirmation codes, and clinical notes in `src/data.js` are fabricated. The public form warns users not to enter real information.
- **Secrets / credentials:** none committed. AI config is read from `.env` (gitignored). `.env.example` holds placeholders only. No API keys, tokens, or connection strings in source.
- **Proprietary logic:** excluded. This demo intentionally omits Sapyyn's production referral-matching, scoring, and automation internals. The AI triage here is a self-contained showcase, not the production engine.
- **Third-party brand assets / images:** none. The UI is photo-free and uses no third-party logos, renders, or stock imagery. The Sapyyn mark shown is a simple text badge.
- **Fonts / icons:** Inter and JetBrains Mono via Google Fonts (SIL Open Font License). No icon libraries bundled.
- **Open-source deps:** React, Vite, @vitejs/plugin-react (MIT). Compliant with the hackathon rule that submissions build on top of open source.
- **Naming:** "Sapyyn" and "ReferralTap" are the owner's own brands.

## Before you make the repo public
- [ ] Confirm no `.env` file is committed (only `.env.example`).
- [ ] Record the demo video with only synthetic data and no third-party marks or copyrighted music on screen.
- [ ] Keep the production Sapyyn repo private; submit this demo repo as the code link.
