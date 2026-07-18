# Demo video shot list and rights checklist

Target: 2:30-3:00, 1080p, public YouTube/Vimeo/Youku URL.

## Before recording

- Use only the synthetic `Synthetic patient A-H` records and `DEMO-*` confirmation codes.
- Keep `.env.local`, API keys, terminal history, browser bookmarks, notifications, account names, and admin dashboards off screen.
- Close unrelated tabs and disable desktop notifications.
- Use no third-party logos, trademarks, screenshots, music, or stock media.
- Silence plus voiceover is safe. If music is added, retain its commercial-use license with the submission records.
- If showing live GPT-5.6, confirm the UI label says `GPT-5.6 via server-side proxy`; otherwise call the visible result deterministic demo mode.
- Review the exported video frame by frame before upload.

## Script

**0:00-0:20 - Problem and product**

Voiceover: "Dental referrals are often fragmented across phone calls, forms, and follow-up lists. Sapyyn gives a practice one operational pipeline and a structured triage step." Show Overview and the synthetic-data banner.

**0:20-0:45 - Built with Codex**

Voiceover: "OpenAI Codex helped audit and harden this public demo: it removed PHI-like seed data, moved the credential boundary server-side, added tests and license notices, and verified the release." Show the repository README or a clean Codex task view with no credentials.

**0:45-1:40 - Triage workflow**

Open Referrals, choose `Synthetic patient C`, and click the triage button.

If live GPT-5.6 is configured: "GPT-5.6 converts the synthetic note into a constrained urgency, summary, coordination flags, and a warm scheduling message. The model does not diagnose or promise an outcome."

If it is not configured: "The public build uses a clearly labeled deterministic fallback. The same browser contract connects to GPT-5.6 through a server-side proxy when credentials are configured."

Change a referral status to show the pipeline interaction.

**1:40-2:15 - Referral intake**

Open Public referral form. Enter `Synthetic video patient` and a clearly synthetic note. Submit it and show the `DEMO-*`/demo confirmation flow landing in Referrals.

**2:15-2:45 - Architecture and trust boundary**

Voiceover: "The public repository contains no production database, patient data, credentials, or proprietary routing logic. OpenAI credentials stay server-side, and every public sample is synthetic."

**2:45-3:00 - Close**

Show Sapyyn text and say: "Sapyyn turns referral intake into prioritized, trackable work."

## After recording

- Confirm no real person, email, phone, address, provider, patient, credential, or third-party brand appears.
- Confirm every spoken product/security claim is implemented in this demo or explicitly framed as production direction.
- Upload publicly to YouTube, Vimeo, or Youku.
- Add the share URL to `README.md` and the Devpost Video demo link field.
