"use client";

import { useState } from "react";

const ITEMS = [
  "Clear monthly reports",
  "Secure document sharing",
  "Month-to-month",
  "QuickBooks + Xero",
  "Budgeting visibility",
  "Direct communication",
  "Catch-up help available",
];

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  const row = (hidden) => (
    <span aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item}>
          {item} <span className="diamond">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee-band${paused ? " paused" : ""}`} role="region" aria-label="Practice principles">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
      <button
        className="marquee-pause"
        aria-pressed={paused}
        aria-label={paused ? "Resume scrolling banner" : "Pause scrolling banner"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.5v9l7-4.5-7-4.5Z" /></svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z" /></svg>
        )}
      </button>
    </div>
  );
}
