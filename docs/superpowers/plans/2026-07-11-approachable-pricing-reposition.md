# Approachable Pricing Reposition Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite the homepage copy so CK Bookkeeping presents approachable fixed monthly pricing, equal-weight business and personal finance services, and no fixed monthly close deadline.

**Architecture:** Update the existing copy-only React components in place so the visual design stays intact while the messaging shifts. Keep the homepage structure familiar, but revise the hero, services, pricing, about, and FAQ sections so they support the approved positioning consistently.

**Tech Stack:** Next.js 16, React 19, JSX component copy, pnpm, local browser preview

---

### Task 1: Rewrite the hero and trust framing

**Files:**
- Modify: `components/Hero.jsx`
- Modify: `components/About.jsx`

- [ ] **Step 1: Update the hero messaging and terms card**

Change the visitor-facing text in `components/Hero.jsx` to remove the fixed close-date promise and soften the premium tone.

Use this content direction:

- Headline should promise relief and clear support without saying "closed by the 10th"
- Standing terms should replace `Books closed / By the 10th` with a dependable but flexible promise such as `Monthly reports / Clear and on schedule`
- Intro paragraph should emphasize direct access to Christine, fixed monthly pricing, and plain-English help

- [ ] **Step 2: Update the About section tone**

Revise `components/About.jsx` so the copy feels more neighborly and approachable while preserving:

- direct one-to-one service
- remote nationwide work
- not a CPA and does not file taxes

Keep the candor box meaning intact.

- [ ] **Step 3: Run a quick browser check**

Run: use the existing dev server and reload `http://localhost:3000`

Expected: the hero no longer mentions a fixed deadline, and the About section still feels trustworthy and clear.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.jsx components/About.jsx
git commit -m "Copy edits by Christine: soften hero and about message"
```

### Task 2: Reframe services for business and personal finance

**Files:**
- Modify: `components/Services.jsx`

- [ ] **Step 1: Rewrite service intro and business copy**

Update the `Services.jsx` intro so it welcomes both small businesses and households. Remove any remaining references that imply a universal fixed close deadline.

Keep the business services, but describe monthly work as dependable and clear rather than tied to one date.

- [ ] **Step 2: Expand the personal finance positioning**

Revise the personal and household extra service so it reads like a true service line. Emphasize:

- organized accounts
- easier tax prep
- fewer surprises
- clearer household records

- [ ] **Step 3: Reload the preview**

Run: reload the homepage in the in-app browser

Expected: the services section reads as intentionally serving both business and personal clients.

- [ ] **Step 4: Commit**

```bash
git add components/Services.jsx
git commit -m "Copy edits by Christine: reframe services for business and personal"
```

### Task 3: Replace pricing with the approved approachable structure

**Files:**
- Modify: `components/Pricing.jsx`

- [ ] **Step 1: Replace the business plan grid**

Update `components/Pricing.jsx` so the business pricing becomes:

- Starter: `$99`
- Essentials: `$179`
- Growth: `$299`
- Custom: `Quote`

Rewrite the plan blurbs and features so they feel accessible to very small businesses. The section must reinforce:

- fixed monthly pricing
- no surprise invoices
- conversation before a package increase if someone outgrows it

- [ ] **Step 2: Add personal finance pricing directly underneath**

Add a personal finance subsection in the same pricing area. Use two clear plans with wording centered on:

- organized records
- easier tax prep
- fewer surprises

The personal plans should feel equal in importance, but can be visually simpler than the business cards.

- [ ] **Step 3: Update the surrounding pricing explanation**

Revise the section intro and notes so they no longer reference a fixed close date and instead emphasize simple monthly pricing and personal guidance.

- [ ] **Step 4: Reload the preview**

Run: reload `http://localhost:3000`

Expected: business pricing appears first, personal pricing follows naturally, and the page feels more approachable overall.

- [ ] **Step 5: Commit**

```bash
git add components/Pricing.jsx
git commit -m "Copy edits by Christine: add approachable business and personal pricing"
```

### Task 4: Align the FAQ with the new offer

**Files:**
- Modify: `components/Faq.jsx`

- [ ] **Step 1: Rewrite the pricing and scheduling answers**

Update FAQ answers so they explain:

- fixed monthly pricing instead of hourly billing
- no guaranteed universal close-by date
- personal finance help as organized records and easier tax prep, not tax filing

- [ ] **Step 2: Preserve required honesty**

Keep the existing truth that Christine is not a CPA and does not file taxes. Keep the tone plain and reassuring.

- [ ] **Step 3: Reload the preview**

Run: reload the page and open the FAQ section

Expected: the answers support the new pricing structure and no longer promise the 10th.

- [ ] **Step 4: Commit**

```bash
git add components/Faq.jsx
git commit -m "Copy edits by Christine: align faq with new pricing and scheduling"
```

### Task 5: Verify, build, and wrap up

**Files:**
- Verify: `components/Hero.jsx`
- Verify: `components/About.jsx`
- Verify: `components/Services.jsx`
- Verify: `components/Pricing.jsx`
- Verify: `components/Faq.jsx`

- [ ] **Step 1: Run the style-rule check**

```bash
grep -rn "—\\|–" components/ app/ --include='*.jsx' | grep -v motion.jsx
```

Expected: no output

- [ ] **Step 2: Run the production build**

```bash
pnpm build
```

Expected: successful build with the site routes generated

- [ ] **Step 3: Check the static preview route**

Run: open or reload `http://localhost:3000/capture`

Expected: the revised copy appears correctly with animations disabled

- [ ] **Step 4: Make the final session commit**

```bash
git add components/Hero.jsx components/About.jsx components/Services.jsx components/Pricing.jsx components/Faq.jsx
git commit -m "Copy edits by Christine: approachable pricing and personal finance rewrite"
```
