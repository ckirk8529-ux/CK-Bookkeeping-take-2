"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal, HoverButton, useStaticMode } from "./motion";

const QA = [
  {
    q: "Do I need to be in Colorado?",
    a: "No. The practice is 100% remote and works with small businesses in all 50 states. Christine is based in Castle Rock, Colorado, and everything (documents, reports, check-ins) happens over email, video calls, and secure document sharing. You’ll never need to mail a shoebox anywhere.",
  },
  {
    q: "Do you only work with businesses?",
    a: "No. CK Bookkeeping works with small businesses and with personal or household finances. On the personal side, the focus is organized records, easier tax prep, and fewer surprises when it is time to gather documents for your tax preparer.",
  },
  {
    q: "Do you work in QuickBooks or Xero?",
    a: "Both, fluently. Christine is a Certified QuickBooks ProAdvisor and works daily in QuickBooks Online and Xero. Already set up in one? She’ll meet you where you are. Starting fresh? You’ll get a straight recommendation on the better fit, not a sales pitch, and a clean setup from day one.",
  },
  {
    q: "How does your monthly pricing work?",
    a: "Monthly bookkeeping is usually billed at a fixed monthly rate, so you know what to expect. If your needs grow beyond the package you started with, Christine will talk with you before anything changes. Some custom or catch-up work may be priced differently depending on the scope.",
  },
  {
    q: "I’m months (or years) behind. What does catch-up cost?",
    a: "Every catch-up project starts with a free review of your books. Most backlogs are fully caught up in two to four weeks, with an emphasis on getting your records current and making the process easier to manage going forward.",
  },
  {
    q: "Do you file my taxes?",
    a: "No, and anyone doing your books should be clear about that. Christine is not a CPA and does not file returns. What you do get is organized records, tax-ready books, 1099 preparation, and direct coordination with your CPA, so tax prep is easier and surprises are fewer when it is time to file.",
  },
  {
    q: "How do you access my accounts?",
    a: "Through read-only bank and credit-card feeds and secure document sharing; never your online banking credentials. Christine can see transactions, which is all bookkeeping needs. She can’t move money or change anything in your accounts. Your keys stay yours.",
  },
  {
    q: "Am I locked into a contract?",
    a: "No. Every engagement is month to month, and you can cancel anytime: no long-term contracts, no cancellation fees. Ongoing bookkeeping is usually billed at a fixed monthly rate, so you know what to expect.",
  },
  {
    q: "Do you guarantee books by a certain day each month?",
    a: "Not with one fixed deadline for every client. Timing depends in part on when statements close, how accounts are set up, and the needs of the business. Monthly work is scheduled accordingly, with expectations kept clear and realistic from the start.",
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(null);
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;

  return (
    <section className="faq ledger-light" id="faq">
      <div className="wrap faq-grid">
        <div className="faq-intro">
          <Reveal from="right">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <h2>Fair questions, straight answers.</h2>
              <p className="lede">
                If yours isn&rsquo;t here, ask on the free consultation. You&rsquo;ll get the same
                plain answers.
              </p>
            </div>
            <HoverButton className="btn btn-pine" href="#contact">Ask Christine directly</HoverButton>
          </Reveal>
        </div>
        <Reveal from="left" className="faq-list-wrap">
          <div className="faq-list">
            {QA.map((item, i) => {
              const open = openIdx === i;
              return (
                <div className="faq-item" key={item.q}>
                  <button
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? null : i)}
                  >
                    {item.q}
                    <motion.span
                      className="chev"
                      aria-hidden="true"
                      animate={{ rotate: open ? 45 : 0, background: open ? "var(--parchment-deep)" : "var(--ivory)" }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 24 }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 1v10M1 6h10" /></svg>
                    </motion.span>
                  </button>
                  {reduced ? (
                    open && (
                      <div>
                        <p className="faq-a-inner">{item.a}</p>
                      </div>
                    )
                  ) : (
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key="panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className="faq-a-inner">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
