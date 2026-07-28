"use client";

import { Reveal, Stagger, Item, HoverButton, Check } from "./motion";

const TIERS = [
  {
    cls: "first",
    name: "Starter",
    fit: "For newer businesses and simpler monthly needs",
    price: "$99",
    items: ["Monthly bookkeeping basics", "Clean reconciliations", "Simple monthly reports", "Direct, personal support"],
    cta: "Book a free consultation",
    btn: "btn-ghost-light",
  },
  {
    cls: "featured",
    name: "Essentials",
    fit: "For steady businesses that want a little more help",
    price: "$179",
    flag: "Most popular",
    plus: "Everything in Starter, plus",
    items: ["Extra account support", "More hands-on monthly review", "Reports that are easier to use", "Room to grow as your needs change"],
    cta: "Book a free consultation",
    btn: "btn-primary",
  },
  {
    cls: "",
    name: "Growth",
    fit: "For growing businesses with more moving parts",
    price: "$299",
    plus: "Everything in Essentials, plus",
    items: ["Deeper monthly bookkeeping support", "More moving parts kept organized", "Priority communication", "A package that can grow with your business"],
    cta: "Book a free consultation",
    btn: "btn-ghost-light",
  },
  {
    cls: "last",
    name: "Custom",
    fit: "For businesses with more complexity or special needs",
    price: "Quote",
    plus: "Built around what you actually need",
    items: ["Custom scope and support", "Accounts payable, invoicing, and accounts receivable", "Monthly or quarterly budget review", "A clear plan and pricing before work begins", "A conversation before any package change"],
    cta: "Book a free consultation",
    btn: "btn-ghost-light",
  },
];

const PERSONAL_TIERS = [
  {
    name: "Personal Financial Organizer",
    price: "$75",
    items: ["Organized records each month", "A simpler hand-off when tax time comes around", "Fewer surprises in personal or family accounts"],
  },
  {
    name: "Family CFO support",
    price: "Custom pricing",
    items: ["Help sorting multiple accounts or categories", "Steady monthly cleanup and check-ins", "Monthly or quarterly budget review", "Support shaped around your household situation"],
  },
];

export default function Pricing() {
  return (
    <section className="pricing ledger-light" id="pricing">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Pricing</p>
            <h2>Straightforward pricing, clear expectations.</h2>
            <p className="lede">
              Most ongoing monthly bookkeeping clients land somewhere between $99 and $299 a
              month. Pricing stays clear, and adjustments are handled with a conversation when
              needed.
            </p>
          </div>
        </Reveal>
        <Stagger className="tiers business-tiers" gap={0.13}>
          {TIERS.map((t) => (
            <Item className={`tier ${t.cls}`} key={t.name}>
              {t.flag && <span className="flag">{t.flag}</span>}
              <h3>{t.name}</h3>
              <p className="fit">{t.fit}</p>
              <div className="price">
                {t.price}
                {t.price !== "Quote" && <small> /mo</small>}
              </div>
              <ul>
                {t.plus && <li className="plus">{t.plus}</li>}
                {t.items.map((item) => (
                  <li key={item}><Check />{item}</li>
                ))}
              </ul>
            </Item>
          ))}
        </Stagger>
        <div className="personal-pricing-block">
          <Reveal>
            <div className="section-head personal-pricing-head" style={{ marginTop: "2.5rem" }}>
              <p className="eyebrow">Personal finance</p>
              <h3>Personal Finance Support</h3>
              <p className="lede">
                Personal and household help has its own place here, with monthly support focused
                on organized records, easier tax prep, and having what you need when it&rsquo;s
                time to gather documents for your tax preparer.
              </p>
            </div>
          </Reveal>
          <Stagger className="tiers personal-tiers" gap={0.13}>
            {PERSONAL_TIERS.map((t) => (
              <Item className="tier personal-tier" key={t.name}>
                <h3>{t.name}</h3>
                <div className="price">{t.price}</div>
                <ul>
                  {t.items.map((item) => (
                    <li key={item}><Check />{item}</li>
                  ))}
                </ul>
              </Item>
            ))}
          </Stagger>
        </div>
        <p className="pricing-note">
          <strong>Catch-up work begins with a free review.</strong> Monthly plans stay simple, and
          any change in scope starts with a conversation.
        </p>
        <div className="software-note">
          <h3>Software Fees</h3>
          <p>
            Software fees are not included in bookkeeping pricing. QuickBooks and Xero both offer
            different subscription levels depending on the size and complexity of the account.
          </p>
          <p>
            In some simpler situations, lower-cost bookkeeping options may be available through
            accounting-practice plans. If that applies, the options can be reviewed so you know
            what makes sense before anything is set up.
          </p>
        </div>
        <Reveal>
          <div className="plan-bridge">
            <h3>Not sure which plan fits?</h3>
            <p>
              A quick conversation can help you figure out what fits right now, whether that&rsquo;s
              business bookkeeping or personal finance support. No prep, no pressure, no
              obligation.
            </p>
            <HoverButton className="btn btn-pine" href="#contact">Book a free consultation</HoverButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
