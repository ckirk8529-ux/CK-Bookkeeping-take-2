"use client";

import { createContext, useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Capture mode: ?static=1 renders every element in its final state with no
   JS-driven animation, on the server as well as the client. Used for
   screenshot tooling and automated audits — real visitors never hit this
   path. The context carries the flag through SSR; the location check covers
   any client-only edge. */
const StaticModeContext = createContext(false);

export function StaticModeProvider({ value, children }) {
  return <StaticModeContext.Provider value={value}>{children}</StaticModeContext.Provider>;
}

export function useStaticMode() {
  const fromContext = useContext(StaticModeContext);
  const fromLocation =
    typeof window !== "undefined" && /[?&]static=1/.test(window.location.search);
  return fromContext || fromLocation;
}

/* Shared viewport reveal with directional variants. */
export function Reveal({ children, from = "up", delay = 0, className, ...rest }) {
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;
  if (staticMode) return <div className={className}>{children}</div>;
  const offsets = {
    up: { y: 28, x: 0 },
    down: { y: -28, x: 0 },
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
    none: { x: 0, y: 0 },
  };
  const o = offsets[from] ?? offsets.up;

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...o }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className, gap = 0.09, ...rest }) {
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;
  if (staticMode) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Item({ children, from = "up", className, ...rest }) {
  const staticMode = useStaticMode();
  if (staticMode) return <div className={className}>{children}</div>;
  const offsets = {
    up: { y: 26, x: 0 },
    left: { x: 26, y: 0 },
    right: { x: -26, y: 0 },
  };
  const o = offsets[from] ?? offsets.up;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, ...o },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function HoverButton({ children, className, href, ...rest }) {
  const staticMode = useStaticMode();
  const reduced = useReducedMotion() || staticMode;
  if (staticMode) return <a href={href} className={className}>{children}</a>;
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={reduced ? undefined : { scale: 1.035 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}

export const Check = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 7.5 5.5 11 12 3.5" />
  </svg>
);
