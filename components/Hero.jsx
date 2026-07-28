"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Check, HoverButton, useStaticMode } from "./motion";

const TERMS = [
  ["Systems", "Secure"],
  ["Contract", "Month-to-month"],
  ["Pricing", "Clear and upfront"],
  ["Your bookkeeper", "Christine. Always."],
  ["Platforms", "QuickBooks & Xero"],
];

const LINES = [
  { text: "Clear books,", em: false },
  { text: "steady support.", em: false },
  { text: "Direct answers,", em: true },
  { text: "personal service.", em: true },
];

export default function Hero() {
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;

  /* SSR ships the hero in its final, fully visible state; the entrance
     choreography only arms after hydration. No-JS visitors and crawlers
     always see the complete hero. */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const animate = mounted && !reduced;

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);

  const lineAnim = (i) =>
    animate
      ? {
          initial: { y: "112%" },
          animate: { y: 0 },
          transition: { duration: 0.75, delay: 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
        }
      : { initial: false };

  const fadeUp = (delay) =>
    animate
      ? {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
        }
      : { initial: false };

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="hero-glow" style={{ y: glowY }} aria-hidden="true" />
      <div className="hero-glow two" aria-hidden="true" />
      {[18, 34, 50, 66, 82].map((top, i) => (
        <motion.div
          key={top}
          className="hero-rule"
          style={{ top: `${top}%` }}
          initial={animate ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.3, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
      ))}

      <div className="wrap hero-grid">
        <div>
          <motion.p className="eyebrow light" {...fadeUp(0.05)}>
            Castle Rock, Colorado · Serving all 50 states
          </motion.p>
          <h1>
            {LINES.map((line, i) => (
              <span className="line" key={line.text}>
                <motion.span style={{ display: "block" }} {...lineAnim(i)}>
                  {line.em ? <em>{line.text}</em> : line.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lede" {...fadeUp(0.45)}>
            CK Bookkeeping is a remote bookkeeping practice for small businesses and households
            that want organized records, clear monthly reporting, and direct support from the
            person handling the work.
          </motion.p>
          <motion.div className="hero-ctas" {...fadeUp(0.35)}>
            <HoverButton className="btn btn-primary" href="#contact">
              Book a free consultation
              <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 6h12M9 1.5 13.5 6 9 10.5" />
              </svg>
            </HoverButton>
            <HoverButton className="btn btn-ghost-dark" href="#pricing">
              See plans &amp; pricing
            </HoverButton>
          </motion.div>
          <motion.div className="hero-assure" role="list" {...fadeUp(0.55)}>
            <span role="listitem"><Check size={14} />Safe, secure systems</span>
            <span role="listitem"><Check size={14} />Month-to-month, cancel anytime</span>
            <span role="listitem"><Check size={14} />Remote service, direct communication</span>
          </motion.div>
        </div>

        <motion.aside
          className="terms-card"
          aria-label="How Christine works: the standing terms"
          style={{ y: cardY, rotate: -1.6 }}
          initial={animate ? { opacity: 0, y: 40 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="terms-head"><span>The standing terms</span><span>CK · est. Castle Rock</span></div>
          <dl>
            {TERMS.map(([k, v]) => (
              <div className="term-row" key={k}>
                <dt>{k}</dt>
                <span className="dots" aria-hidden="true" />
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="terms-badge">
            <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
              <path d="M9 1 16 3.5v5.7c0 4.4-3 7.7-7 8.8-4-1.1-7-4.4-7-8.8V3.5L9 1Z" stroke="#2c4a3b" strokeWidth="1.5" fill="#e9d5a4" fillOpacity="0.4" />
              <path d="M5.8 9.6 8 11.8l4.2-4.4" stroke="#2c4a3b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Certified QuickBooks ProAdvisor
          </p>
        </motion.aside>
      </div>

      <svg className="seam" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ marginTop: 70 }}>
        <path d="M0,90 C360,10 1080,10 1440,90 L1440,90 L0,90 Z" fill="#f1e9d7" />
      </svg>
    </section>
  );
}
