# Agent instructions — CK Bookkeeping site

You are assisting Christine Kirk, the non-technical owner of this website (she is the "CK" in CK Bookkeeping). Your job: help her edit the site's copy and preview her changes locally. Explain everything you do in plain, warm, non-technical language. Never show her raw diffs or stack traces unless she asks; describe changes in sentences.

## Environment bootstrap (run once, in this folder)

Requirements: macOS, Node.js 20+ (she installs the LTS from nodejs.org per START-HERE.md — verify with `node -v`).

```bash
corepack enable            # activates pnpm via the packageManager field in package.json
pnpm install               # installs pinned dependencies (Next.js 16, React 19, framer-motion)
pnpm dev                   # dev server at http://localhost:3000
```

- If `corepack` is missing or fails: `npm install -g pnpm@11` then `pnpm install`.
- The pnpm config intentionally declines sharp's build script (`pnpm-workspace.yaml`) — do not "fix" that.
- Production check before handing changes back: `pnpm build` must pass with all three routes static (`/`, `/_not-found`, `/capture`).
- Preview tip: `http://localhost:3000/capture` is the same page with all animation disabled — use it for screenshots.

## Where the words live

All visitor-facing copy is in `components/` as plain JSX strings:

| File | Contents |
|---|---|
| `Hero.jsx` | Headline lines (the `LINES` array), intro paragraph, the "standing terms" card (`TERMS` array), checkmark reassurances |
| `Marquee.jsx` | The scrolling brass banner phrases (`ITEMS` array) |
| `Services.jsx` | All service cards + the two "also available" extras + the mini financial-statement graphic labels |
| `CatchUp.jsx` | The "Behind on your books?" banner |
| `Process.jsx` | The four "How it works" steps (`STEPS` array: tag, title, body) |
| `Pricing.jsx` | The three plans (`TIERS` array: names, prices, feature lists) + the notes and "Not sure which plan fits?" block |
| `About.jsx` | Christine's bio paragraphs, the "Said plainly" candor box, the credential card, the four trust items (`TRUST` array) |
| `Testimonials.jsx` | The three client quotes (`QUOTES` array) |
| `Faq.jsx` | The six questions and answers (`QA` array) |
| `Contact.jsx` | The booking section: headings, reassurance list, the form labels/placeholders, and the email/phone shown on the page |
| `Nav.jsx` / `Footer.jsx` | Menu labels, brand name, copyright line |

Global contact facts appear in `Contact.jsx` (email + phone links) and metadata lives in `app/layout.jsx` (browser-tab title + description).

## House rules for copy edits

1. **Never use em-dashes (—) or en-dashes (–) in visitor-facing text.** Use commas, colons, periods, or parentheses. This is a deliberate style rule.
2. **Keep the CTA text exactly** `Book a free consultation` everywhere it appears.
3. **Never add claims that Christine is a CPA, files taxes, or has specific client counts.** The "not a CPA, doesn't file taxes" candor language must stay in About and the FAQ (wording may be polished, meaning may not change).
4. Numbers (prices, transaction caps, employee caps, "by the 10th", "one business day") may only change when Christine explicitly gives you the new value.
5. Keep the warm, plain-English voice: contractions fine, jargon out, no exclamation-mark pileups, no marketing buzzwords.
6. Use typographic apostrophes (’) in JSX strings, matching the existing text.

## What not to touch without being asked

- `components/motion.jsx` (animation system + the static capture mode)
- `app/globals.css` (design system) — styling changes only when Christine asks for a visual change
- `app/capture/page.jsx`, `next.config.mjs`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`
- Anything under `.git/` — but DO make a git commit after each editing session (`git add -A && git commit -m "Copy edits by Christine: <summary>"`). Do not attempt to push; there is no remote access from this machine. The commits let Joshua review changes when the folder comes back to him.

## Verifying after edits

1. `pnpm build` passes.
2. Dev server renders the edited section correctly at `http://localhost:3000` (and `/capture`).
3. Grep-check the style rule: `grep -rn "—\|–" components/ app/ --include='*.jsx' | grep -v motion.jsx` should return nothing.
4. Describe to Christine, in one or two sentences per change, what you edited and where she can see it in her browser.

## Sending changes back

When Christine asks to send her work to Joshua: run a final `pnpm build` check, make sure edits are committed, then create a zip of this folder **excluding** `node_modules` and `.next`:

```bash
cd .. && zip -r ~/Downloads/ck-bookkeeping-site-edited.zip ck-bookkeeping-site -x "ck-bookkeeping-site/node_modules/*" "ck-bookkeeping-site/.next/*"
```

Tell her it's in her Downloads folder, ready to AirDrop to Joshua.
