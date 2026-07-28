"use client";

import { Reveal, HoverButton } from "./motion";

export default function CatchUp() {
  return (
    <div className="catchup ledger-dark" role="region" aria-label="Catch-up bookkeeping">
      <div className="wrap catchup-inner">
        <Reveal from="right">
          <h2>
            Behind on your books? <em>There&rsquo;s a clear way forward.</em>
          </h2>
          <p>
            Catch-up work starts with a free review, then moves into a clear plan to get your
            books current, corrected where needed, and easier to manage going forward.
          </p>
        </Reveal>
        <Reveal from="left" delay={0.15}>
          <HoverButton className="btn btn-primary" href="#contact">Book a free consultation</HoverButton>
        </Reveal>
      </div>
      <svg className="seam" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ marginTop: 64 }}>
        <path d="M0,90 C420,14 1020,14 1440,90 L1440,90 L0,90 Z" fill="#dfe3d0" />
      </svg>
    </div>
  );
}
