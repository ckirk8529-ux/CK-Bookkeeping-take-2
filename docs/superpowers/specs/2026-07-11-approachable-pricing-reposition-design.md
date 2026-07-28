# CK Bookkeeping Website Reposition Design

Date: 2026-07-11

## Goal

Rework the website copy so it reflects CK Bookkeeping's approved direction:

- approachable fixed monthly pricing
- business and personal finance services given equal weight
- personal finance framed around cleaner records, easier tax prep, and fewer surprises
- Christine's personal service and direct access kept as the main differentiator

## What Will Change

### 1. Hero positioning

The top section will shift from a more premium expert-only tone to a more approachable, relationship-based message.

The updated message should:

- keep the promise of clear, reliable monthly help
- make the service feel accessible to very small businesses and households
- reinforce that clients work directly with Christine
- avoid promising a fixed monthly close deadline
- avoid sounding bargain-basement or overly polished

### 2. Services framing

The services section will be revised so both business bookkeeping and personal finance support feel intentional.

Business services will continue to include:

- monthly bookkeeping
- payroll
- reconciliations
- catch-up and cleanup
- tax-prep support

Business bookkeeping language should describe timely, dependable monthly work without promising that every set of books is closed by a fixed day of the month.

Personal finance support will be described as a true service line, not a footnote. The language will emphasize:

- organized records
- budget awareness where appropriate
- easier tax-time handoff
- fewer surprises for households

### 3. Pricing structure

The current higher-price business packages will be replaced with a lower, more approachable structure.

Business pricing will appear first:

- Starter: $99/month
- Essentials: $179/month
- Growth: $299/month
- Custom: quote

The business pricing copy should:

- present fixed monthly pricing, not hourly billing
- keep the tone simple and reassuring
- mention that most clients can move up as needed
- include a no-surprise-fee message if a client outgrows a package
- avoid promising a specific close date

Personal finance pricing will appear directly underneath the business plans in the same overall section.

Personal finance plans will be positioned with equal weight, but visually simpler than the business plan grid. Proposed structure:

- Personal Financial Organizer
- Family CFO

These plans will focus on:

- clean account organization
- easier tax prep
- fewer surprises
- better visibility into household finances

### 4. About and trust language

The About section will be lightly softened so it supports the more approachable pricing model.

The section should still communicate:

- Christine's experience
- direct one-to-one service
- remote work across all 50 states
- honesty about not being a CPA and not filing taxes

The revised tone should feel more neighborly and less like a premium agency or firm.

### 5. FAQ alignment

The FAQ should be updated where helpful to support the new offer, especially:

- how pricing works
- why fixed monthly pricing is used instead of hourly billing
- what personal finance help includes
- what tax-prep support means for both businesses and households
- how scheduling works without a guaranteed close-by date

The existing honesty about tax filing must remain intact.

## Recommended Content Approach

Use one shared pricing section with business plans first and personal finance directly underneath. This keeps the page clear and trustworthy for the local Castle Rock audience while still showing both sides of the practice.

This is preferred over:

- separate pages or heavy split layouts, which would make the homepage feel broader and more complicated
- a toggle, which would feel too slick for the tone of the business

## Files Expected To Change

- `components/Hero.jsx`
- `components/Services.jsx`
- `components/Pricing.jsx`
- `components/About.jsx`
- `components/Faq.jsx`

Other copy files may receive small supporting edits only if needed to keep the message consistent.

## Copy Rules To Preserve

- Keep `Book a free consultation` exactly as written everywhere
- Do not use em dashes or en dashes in visitor-facing copy
- Do not add CPA or tax-filing claims
- Do not change factual response-time, employee-cap, or other operational numbers unless already approved
- Keep the plain-English voice and Christine-centered tone

## Testing And Review

After the copy rewrite:

- run `pnpm build`
- verify the edited sections in the browser at `/` and `/capture`
- run the dash-style grep check required by the project instructions
- summarize the copy changes in plain language

## Open Implementation Notes

The attached pricing discussion contains more than one suggested pricing model. The approved direction for this project is the lower approachable model, not the higher expert model.

Personal finance should be presented as equal in importance to business services, but the homepage should still lead with business pricing first for clarity.

The existing fixed close-date promise should be removed from the website copy. The revised copy should communicate dependable monthly service and clear expectations without tying Christine to a specific universal deadline such as the 10th.
