"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, Item, useStaticMode } from "./motion";

const STEPS = [
  {
    tag: "20 min, no prep",
    title: "Free Consultation",
    body: "A straightforward 20-minute call about your business, where the books stand, and what kind of help you’re looking for.",
  },
  {
    tag: "Clear next steps",
    title: "Review & Recommendations",
    body: "Your books are reviewed as they stand, and the work needed to get everything current and easier to manage is clearly outlined.",
  },
  {
    tag: "Secure setup",
    title: "Setup & Catch-up",
    body: "Secure access is set up, the backlog is addressed if needed, and your file is organized in a way that supports cleaner monthly work going forward.",
  },
  {
    tag: "Steady month to month",
    title: "Monthly Rhythm",
    body: "Your books are reviewed, organized, and kept current each month, with clear reports and direct communication when something needs attention.",
  },
];

export default function Process() {
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;

  return (
    <section className="process" id="how">
      {/* brass connecting thread, drawn on scroll */}
      <svg className="process-path" viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M-20,150 C240,70 420,260 720,220 S1180,340 1460,240"
          fill="none"
          stroke="#c29b4a"
          strokeWidth="1.6"
          strokeDasharray="7 9"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          opacity="0.55"
        />
      </svg>
      <div className="wrap" style={{ position: "relative" }}>
        <Reveal>
          <div className="section-head">
            <h2>Start with a conversation, leave with a clear plan.</h2>
            <p className="lede">A straightforward process for getting your books current, organized, and supported month to month.</p>
          </div>
        </Reveal>
        <Stagger className="steps" gap={0.14}>
          {STEPS.map((s, i) => (
            <Item className="step" key={s.title}>
              <span className="sr-only">Step {i + 1}.</span>
              <span className="num" aria-hidden="true">{i + 1}</span>
              <span className="steptag">{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
