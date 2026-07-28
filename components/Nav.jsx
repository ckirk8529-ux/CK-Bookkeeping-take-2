"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useStaticMode } from "./motion";

const LINKS = [
  ["#services", "Services"],
  ["#how", "How it works"],
  ["#pricing", "Pricing"],
  ["#about", "About"],
  ["#faq", "FAQ"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const staticMode = useStaticMode();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (staticMode) document.documentElement.dataset.static = "1";
  }, [staticMode]);

  return (
    <header className="nav-shell">
      <div className="nav">
        <a className="brand" href="#top" aria-label="CK Bookkeeping Services, back to top">
          <img className="brand-logo" src="/ck-bookkeeping-logo-final.png" alt="CK Bookkeeping Services LLC" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href="#contact">Book a free consultation</a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobileMenu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4 4 16" /> : <path d="M3 5.5h14M3 10h14M3 14.5h14" />}
          </svg>
        </button>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`} id="mobileMenu">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>
          Book a free consultation
        </a>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
