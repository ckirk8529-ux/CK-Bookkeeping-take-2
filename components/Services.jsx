"use client";

import { Reveal, Stagger, Item, HoverButton } from "./motion";

const Icon = ({ d, extra }) => (
  <span className="icon">
    <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
      {extra}
    </svg>
  </span>
);

export default function Services() {
  return (
    <section className="services ledger-light" id="services">
      <div className="wrap services-grid">
        <div className="services-intro">
          <Reveal from="right">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2>Bookkeeping for businesses, and for households that want clearer financial visibility.</h2>
              <p className="lede">
                Remote monthly support for business and personal finances, with organized records,
                practical reporting, and a cleaner handoff at tax time.
              </p>
            </div>
            <HoverButton className="btn btn-pine" href="#contact">Book a free consultation</HoverButton>
          </Reveal>
        </div>

        <div>
          <Stagger className="bento" gap={0.1}>
            <Item className="svc feature svc-monthly">
              <div>
                <div className="svc-top">
                  <Icon d="M6 7h8M6 10h8M6 13h5" extra={<path d="M4.5 3.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15V5a1.5 1.5 0 0 1 1.5-1.5ZM7 2v3M13 2v3" />} />
                  <span className="svc-tag">Monthly books, kept current</span>
                </div>
              <h3>Monthly bookkeeping</h3>
              <p>
                Every transaction categorized, every account reviewed, and monthly reports that
                show where things stand. Supporting documentation stays attached so receipts and
                records are easy to find when needed.
              </p>
              </div>
            </Item>

            <Item className="svc svc-payroll" from="left">
              <div className="svc-top">
                <Icon d="M4 15.5c.7-2.2 2.3-3.5 4.5-3.5S12.3 13.3 13 15.5M8.5 9.5a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6M13.5 7.5l1.8 1.8 3.2-3.2" />
                <span className="svc-tag">On schedule, every run</span>
              </div>
              <h3>Payroll</h3>
              <p>
                Your team paid accurately and on time, every cycle: pay runs, filings, and payroll
                recorded properly so your books stay accurate and up to date.
              </p>
            </Item>

            <Item className="svc svc-recon offset" from="right">
              <div className="svc-top">
                <Icon d="M4.5 6.5h11M6.5 10h7M8 13.5h4" extra={<rect x="3" y="4.5" width="14" height="11" rx="2" />} />
                <span className="svc-tag">Reviewed monthly</span>
              </div>
              <h3>Bank &amp; account reconciliation</h3>
              <p>
                Every bank, credit-card, and loan account matched to its statement each month, so
                errors, missing items, and unusual charges are easier to catch before they become
                bigger problems.
              </p>
            </Item>

            <Item className="svc svc-catchup" from="left">
              <div className="svc-top">
                <Icon d="M4 10.5 7.2 13.7 16 5" extra={<path d="M3.5 4.5h13M5.5 2.5v4M14.5 2.5v4M5 17h10a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2V15a2 2 0 0 0 2 2Z" />} />
                <span className="svc-tag">Scope reviewed first</span>
              </div>
              <h3>Catch-up &amp; cleanup</h3>
              <p>
                Months, or even years, behind? Catch-up work starts with a review of the books,
                then focuses on clearing the backlog, correcting past issues, and getting
                everything to a workable standard. Depending on the condition of the books, this
                work may be scoped as a project or billed hourly.
              </p>
            </Item>

            <Item className="svc svc-tax offset" from="right">
              <div className="svc-top">
                <Icon d="M6.5 9.5h7M6.5 12.5h7M6.5 15.5h4" extra={<path d="M12 3.5H5.5A1.5 1.5 0 0 0 4 5v10.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-8L12 3.5Z" />} />
                <span className="svc-tag">CPA-ready files</span>
              </div>
              <h3>Tax-prep support</h3>
              <p>
                Year-end-ready books, 1099 preparation, and direct coordination with your CPA or
                tax preparer.
              </p>
            </Item>
          </Stagger>

          <Stagger className="svc-extras" gap={0.12}>
            <Item className="extra">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 15.5 9 2.5l6 13M5.5 11h7" />
              </svg>
              <div>
                <strong>Personal &amp; household bookkeeping</strong>
                <p>
                  Ongoing help for personal and family accounts: organized records, easier tax
                  prep, budgeting visibility, fewer surprises, and a clearer picture of how your
                  household finances are tracking month to month.
                </p>
              </div>
            </Item>
            <Item className="extra">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <rect x="2.5" y="3.5" width="13" height="9" rx="1.5" />
                <path d="M6 15.5h6M9 12.5v3" />
              </svg>
              <div>
                <strong>QuickBooks &amp; Xero setup and training</strong>
                <p>A clean file from day one: chart of accounts, bank feeds, hands-on training.</p>
              </div>
            </Item>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
