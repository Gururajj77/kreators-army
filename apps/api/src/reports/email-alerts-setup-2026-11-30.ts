// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from REPORT-alerts.txt.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: 'email-alerts-setup-2026-11-30',
  title: 'Email alerts setup (OpnForm)',
  date: '2026-11-30',
  summary: 'How to turn on an email for each new enquiry through a private OpnForm form: the form, its settings, the token and two secrets, the Send test check, the 21 fields, and how to pause it.',
  markdown: `# Email alerts setup (OpnForm)

Written for you on 30 November 2026. It covers how to turn on an email for each new enquiry, how to check it works, and what each email holds.

## What it does

- Every completed enquiry is saved in /admin, as before, and a copy goes to your private OpnForm form.
- OpnForm then emails it to you. Drafts are never sent.
- If OpnForm is down, nothing breaks. The visitor sees the same thing, and the enquiry is still in /admin.

Alerts stay off until you finish the steps below. Nothing is sent before that.

## Steps

Do these in order. Each step is a short checklist.

### Step 1. Create the form

- [ ] Sign up at opnform.com with **the email address that should get the alerts**. On OpnForm's free plan, the email can only go to the account's own address, and each form can have only one email notification.
- [ ] Optional, but safer: use an OpnForm account just for this inbox. The token in step 5 can read every form and submission on its account.
- [ ] Create a new form with OpnForm's AI. Paste this prompt, unchanged:

\`\`\`
Create a form called "Kreators.Army enquiries (private)". It is an internal inbox: another website sends each enquiry into it automatically, so nobody fills it in by hand.

Rules:
- Use the field names EXACTLY as written below, same spelling, capitals and punctuation. Do not rename, merge, split or reword any field.
- Every field is OPTIONAL. No field is required.
- No character limits, no validation rules, no conditional logic, no hidden fields, no default values.
- Do not add any extra fields, headings, descriptions, consent checkboxes or captcha.
- Keep the fields in this order, all on one page.

Fields (name - type):
1. Enquiry type - Short text
2. Full name - Short text
3. Email address - Email
4. Phone or WhatsApp - Short text
5. Brand name - Short text
6. Website or Instagram - Short text
7. Agency briefing for a client brand - Short text
8. Package you're considering - Short text
9. Videos from the price calculator - Short text
10. Brands from the price calculator - Short text
11. What are these videos mainly for? - Long text
12. How prominently should the brand appear? - Long text
13. What must every video include? - Long text
14. After watching, what should people think, feel or do? - Long text
15. Reference videos - Long text
16. Link to your brand guide - Short text
17. Anything else we should know? - Long text
18. Your question - Long text
19. Received at - Short text
20. Enquiry ID - Short text
21. Open in admin - Short text

Submit button text: "Submit". Thank-you message: "Saved."
\`\`\`

### Step 2. Check the 21 names

- [ ] Compare the form OpnForm built with the table in "The 21 fields" below. The names must match.
- [ ] Small differences are fine: capitals, curly or straight quotes, extra spaces, and a missing "?", ":", "." or "!" at the end. Anything else is not.
- [ ] **Required is off on every field.** A Required field that an enquiry leaves empty makes OpnForm refuse the whole enquiry. The site puts "-" in such a field so the rest still arrives, but turn Required off anyway.
- [ ] There are no extra fields, headings or consent checkboxes.

### Step 3. Form settings

- [ ] Captcha is off. With captcha on, OpnForm refuses every enquiry the site sends.
- [ ] Partial submissions are off.
- [ ] There is no password, closing date or submission limit.
- [ ] The form is published. Don't share its link with anyone.

### Step 4. The email notification

In the form, open **Integrations** and add **Email Notification**:

- [ ] **Send to:** your OpnForm account's own email address (see step 1).
- [ ] **Reply-To:** the "Email address" field. Then you can answer an enquiry straight from the email.
- [ ] **Subject:** we suggest "New enquiry: {Full name} ({Enquiry type})". Insert each name with OpnForm's field picker. If you type the braces yourself, they arrive as plain text.
  - We first suggested "New enquiry: {Brand name} ({Full name})". A question has no brand, so that subject reads "New enquiry:  (Name)" for questions. The new one reads well for both kinds.
- [ ] **Include submission data:** on. The email then lists every answer.
- [ ] **Email body:** keep it to plain words, with no field mentions. OpnForm puts a mentioned answer into the body as raw HTML, so anything a visitor typed that looks like HTML would show as a live link. "Include submission data" shows the answers safely.

### Step 5. The access token

- [ ] In OpnForm, go to **Settings**, then **Access Tokens**.
- [ ] Create a token with **forms-read** only ("Read forms & submissions"). Tick nothing else.
- [ ] Copy it. You paste it once, in step 6. Never paste it in a chat.

The site uses the token only to read the form's field list. Sending an enquiry to OpnForm needs no token.

### Step 6. Set the two secrets

From the repo root, logged in to Cloudflare (\`pnpm cf:whoami\` shows the account), run:

\`\`\`sh
pnpm cf:secret OPNFORM_FORM
pnpm cf:secret OPNFORM_TOKEN
\`\`\`

Each one asks for a value. Paste it and press Enter.

- [ ] **OPNFORM_FORM:** the form's slug. It is the last part of the form's public link, the link OpnForm gives you to share the form: https://opnform.com/forms/your-form-slug. You can also paste the whole link, or the form's number.
- [ ] **OPNFORM_TOKEN:** the token from step 5.

A secret takes effect as soon as wrangler saves it. It needs no deploy, and later deploys keep it.

### Step 7. Deploy, if this round isn't live yet

- [ ] The alert code is part of this round (growth wave 2). If it isn't deployed yet, follow section 8 of the "Growth wave 2" report: both database migrations first, then \`pnpm deploy\` from the repo root.
- [ ] You can set the secrets before or after the deploy. Both work.

### Step 8. Send test

- [ ] Open **/admin/enquiries**. Reload it if it was already open.
- [ ] Open **Email alerts**. On a computer it sits under the summary line. On a phone it sits above the list.
- [ ] It should say **On**. "Not set up" means a secret is missing. "Paused" means OPNFORM_ALERTS is off.
- [ ] Press **Send test**. It sends one plainly fake enquiry ("TEST: alert check") with all 21 fields filled.
- [ ] Check your inbox and spam folder. The email can take a minute, because OpnForm queues it.
- [ ] Optional: delete the test submission in OpnForm afterwards.

What each result means:

| The panel says | What it means | What to do |
|---|---|---|
| "Sent. Check your inbox and spam folder." and "21 of 21 fields matched" | It works. | Wait for the email. |
| "Not on the OpnForm form (add them with these exact names):" and a list | Those names don't match a field on the form. The other fields were still sent. | Rename or add those fields in OpnForm, then press Send test again. |
| "Set to Required on the OpnForm form." and a list | Those fields are Required. An enquiry that leaves one empty gets "-" in it. | Turn Required off for each one. |
| "On the form but not in our list:" and names | The form has extra fields. They are never filled (a Required one gets "-"). | Delete them in OpnForm. |
| "OpnForm did not accept the access token (401)." | The token is wrong, revoked or expired. | Make a new token (step 5), then \`pnpm cf:secret OPNFORM_TOKEN\`. |
| "The access token cannot read this form (403)." | The token lacks forms-read, or belongs to another account. | Make a forms-read token in the account that owns the form. |
| "OpnForm found no form for OPNFORM_FORM (404)." | The slug is wrong. | Copy the form's link again, then \`pnpm cf:secret OPNFORM_FORM\`. |
| "OPNFORM_FORM is not a form slug, id or link." | The value can't name a form. | Set OPNFORM_FORM again. |
| "None of our field names are on the OpnForm form." | OPNFORM_FORM points at another form. | Set OPNFORM_FORM to this form's link. |
| "OpnForm says the form was not found or is not published (404)." | The form isn't published. | Publish it. |
| "OpnForm refused the submission (403)" | The form isn't published, is closed, has a password or reached its limit. | Fix that setting (step 3). |
| "OpnForm wants a captcha (422)" | Captcha is on. | Turn off Captcha in the form's settings. |
| "OpnForm rejected a field (422)" and a field name | That field has a rule or a type the site can't fill. | Make it optional, with no validation rules. Keep "Email address" an Email field, and every other field Short or Long text. |
| "OpnForm is limiting requests (429)." | Too many requests at once. | Try again in a minute. |
| "OpnForm had a problem", "did not answer within 10 seconds" or "Could not reach OpnForm" | OpnForm is down or slow. | Try again later. Real enquiries are still saved in /admin. |
| "OpnForm's answer (200) did not confirm the submission was saved." | OpnForm answered in a way we don't expect. | Try again. If it stays, tell us. |

## The 21 fields

Empty answers are left out, so an email only shows what the person filled in.

| No. | Field name | When it's filled | What arrives |
|---|---|---|---|
| 1 | Enquiry type | Always | "Trial brief" or "Question" |
| 2 | Full name | Always | The name they typed. If OpnForm refuses their email address, the address arrives here too, as "Name (email: address)". |
| 3 | Email address | Always | Their email address |
| 4 | Phone or WhatsApp | When they gave one | The number as typed |
| 5 | Brand name | Trial briefs | The brand |
| 6 | Website or Instagram | Trial briefs, when given | The website or handle as typed |
| 7 | Agency briefing for a client brand | Trial briefs | "Yes" or "No" |
| 8 | Package you're considering | Trial briefs, when a package was chosen | The package as the form sent it, for example "10 videos" or "25 videos (from the calculator) · Founders" |
| 9 | Videos from the price calculator | Trial briefs that came from the price calculator | A number, for example "25" |
| 10 | Brands from the price calculator | Trial briefs that came from the price calculator with a brand count | A number, for example "2" |
| 11 | What are these videos mainly for? | Trial briefs, when answered | The choice, for example "Paid ads or performance marketing". For "Something else", their words follow: "Something else: ..." |
| 12 | How prominently should the brand appear? | Trial briefs, when answered | The choice, for example "Subtle branding throughout", or "Something else: ..." |
| 13 | What must every video include? | Trial briefs, when any are chosen | Every choice, for example "Product shots, Logo visible, Something else: ..." |
| 14 | After watching, what should people think, feel or do? | Trial briefs, when answered | Their words |
| 15 | Reference videos | Trial briefs, when given | The links, one per line |
| 16 | Link to your brand guide | Trial briefs, when given | The link |
| 17 | Anything else we should know? | Trial briefs with a message | Their message |
| 18 | Your question | Questions with a message | Their message |
| 19 | Received at | Always | When it was sent, in India time, for example "30 Nov 2026, 8:15 pm IST" |
| 20 | Enquiry ID | Always | The enquiry's id in /admin |
| 21 | Open in admin | Always | A link to the enquiry: https://kreators.army/admin/enquiries/ and the id. It opens after you sign in. |

So a trial brief fills up to 20 fields ("Your question" is for questions only). A question fills up to 8: Enquiry type, Full name, Email address, Phone or WhatsApp, Your question, Received at, Enquiry ID and Open in admin.

**Sent:** each completed enquiry, once. That is a question from the contact form, a trial brief, or a saved draft when it is finally sent.

**Never sent:** drafts that were never sent, the form's hidden anti-bot field, a second press of Send, and enquiries the site refused (too many from one address, or not valid). Nothing about the visitor's IP address or device is sent.

**If OpnForm fails:** the site tries once more, only when that can help (a form it must read again, a field OpnForm refused, or a short rate limit). It never sends the same enquiry again later. The enquiry is always in /admin.

## Pause or turn off

- **Pause:** run \`pnpm cf:secret OPNFORM_ALERTS\` and type \`off\` when it asks for the value. Enquiries still arrive in /admin, but no email is sent. The panel says Paused, and Send test still works.
- **Resume:** \`pnpm --filter @kreators/api exec wrangler secret delete OPNFORM_ALERTS\`. Or set it to \`on\` with \`pnpm cf:secret OPNFORM_ALERTS\`.
- **Turn off:** \`pnpm --filter @kreators/api exec wrangler secret delete OPNFORM_TOKEN\`. The panel then says Not set up. Delete the token in OpnForm too.
- **Remove it all:** also run \`pnpm --filter @kreators/api exec wrangler secret delete OPNFORM_FORM\`.

Each delete asks you to confirm. Like setting a secret, it takes effect at once, with no deploy.

## Troubleshooting

**No email arrives**

- [ ] Look in your spam folder. If it's there, mark it "not spam".
- [ ] Check the panel says **On**. Paused or Not set up sends nothing.
- [ ] In OpnForm, open the form's submissions. Is the enquiry there?
  - **Yes:** OpnForm got it, so the email step is the problem. Check Integrations: the Email Notification is there, it is on, and it sends to your account's own address.
  - **No:** the site's copy didn't reach OpnForm. Press Send test and read its result (table in step 8).
- [ ] Read the site's log. Run \`pnpm cf:logs\` and wait for the next enquiry. Each enquiry writes one line that starts with "alerts", with the outcome and field names only, never the answers. The Cloudflare dashboard also keeps recent logs: open the kreators-army Worker, then its Logs tab, and search for "alerts".

**Some answers are missing from the email**

- [ ] The name of that field doesn't match. Rename it in OpnForm to match the table exactly.
- [ ] Press Send test. It lists any name that still doesn't match.
- [ ] Real enquiries use the new name within 10 minutes. The site keeps the form's field list for up to 10 minutes. Send test always reads it fresh.

**401 or 403 when reading the form**

- [ ] 401: the token is wrong, revoked or expired. Make a new forms-read token and set OPNFORM_TOKEN again.
- [ ] 403: the token needs forms-read, and it must come from the account that owns the form.

**404**

- [ ] "found no form for OPNFORM_FORM": the slug is wrong. Copy the form's link and set OPNFORM_FORM again.
- [ ] "not found or is not published": publish the form.

**422**

- [ ] "wants a captcha": turn off Captcha in the form's settings.
- [ ] "rejected a field": make that field optional, with no validation rules. Keep "Email address" an Email field, and every other field Short or Long text. Then press Send test.

## Privacy

The privacy page (/legal/privacy, "What we collect") now has this sentence:

> When you send the form, we also pass a copy of your answers to OpnForm (opnform.com), a form service that emails it to us; OpnForm handles it under its own privacy policy.

The words "privacy policy" link to https://opnform.com/privacy-policy. The page's date stays 30 November 2026.

- **Deleting an enquiry in /admin does not delete its OpnForm copy or the email.** When someone asks you to delete their data, delete all three: the enquiry in /admin, the submission in OpnForm and the alert email.

## Rules

- Don't rename, remove or add fields on the OpnForm form without telling us. The 21 names are in the site's code.
- If you must rename one, use the exact name from the table, then press Send test.
- Keep the token secret. Never paste it in a chat, an email, a screenshot or the repo. It goes only into \`pnpm cf:secret OPNFORM_TOKEN\`.
- If the token leaks, delete it in OpnForm, make a new one, and set OPNFORM_TOKEN again.
`,
};

export default report;
