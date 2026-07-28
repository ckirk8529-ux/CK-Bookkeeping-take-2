"use client";

import { Reveal } from "./motion";

const TRUST = [
  {
    title: "Safe, secure systems",
    body: "Your information stays protected, and Christine never needs your banking passwords.",
    icon: <><rect x="4" y="8.5" width="12" height="8" rx="1.5" /><path d="M7 8.5v-2a3 3 0 0 1 6 0v2" /></>,
  },
  {
    title: "Month-to-month engagement",
    body: "No long-term contracts. Stay because it&rsquo;s working, not because you&rsquo;re stuck.",
    icon: <path d="M16.5 10a6.5 6.5 0 1 1-2-4.7M16.5 3.5v3h-3" />,
  },
  {
    title: "Steady monthly bookkeeping",
    body: "Your books stay current, organized, and ready when you need them.",
    icon: <><rect x="3" y="4" width="14" height="13" rx="2" /><path d="M3 8h14M7 2.5v3M13 2.5v3" /></>,
  },
  {
    title: "Timely response",
    body: "You hear back from the person who knows your books in a timely way, with direct communication when something needs attention.",
    icon: <path d="M17 9.5A7 7 0 1 0 9.5 17l4.5 1-1-4.5" />,
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2>The bookkeeper who keeps things clear and accountable.</h2>
            </div>
            <p>
              <strong>CK Bookkeeping Services, LLC is the practice of Christine Kirk</strong>, a
              Certified QuickBooks ProAdvisor who built her firm around a simple idea: people
              want steady bookkeeping, honest answers, and direct access to the person who knows
              their numbers.
            </p>
            <p>
              Christine works fluently in both QuickBooks Online and Xero, from her office in
              Castle Rock, Colorado. The practice is fully remote and serves small businesses and
              households nationwide. When you hire CK Bookkeeping, you work directly with
              Christine. The person answering your call or email is the same person handling your
              books, keeping things organized, and helping you understand what&rsquo;s going on.
            </p>
            <div className="candor">
              <span className="eyebrow">Said plainly</span>
              <p>
                Christine is not a CPA and does not file taxes. She keeps your books organized,
                prepares your 1099s, and works directly with your CPA or tax preparer so tax
                season goes more smoothly.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="about-side">
          <Reveal from="left">
            <div className="cred-card">
              <h3>Certified QuickBooks ProAdvisor</h3>
              <p>Christine Kirk, Principal · Castle Rock, Colorado</p>
              <div className="cred-chips">
                <span>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 7.5 5.5 11 12 3.5" /></svg>
                  QuickBooks Online
                </span>
                <span>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 7.5 5.5 11 12 3.5" /></svg>
                  Xero
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal from="left" delay={0.12}>
            <div className="trust-list">
              {TRUST.map((t) => (
                <div className="trust-item" key={t.title}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {t.icon}
                  </svg>
                  <div>
                    <strong>{t.title}</strong>
                    <p>{t.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
