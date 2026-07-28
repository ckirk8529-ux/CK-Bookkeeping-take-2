"use client";

import { Reveal, Stagger, Item } from "./motion";

const QUOTES = [
  {
    body: "Christine took 14 months of backlogged books and had us tax-ready in three weeks. My CPA actually complimented the files.",
    initials: "MG",
    name: "Marisol G.",
    role: "Owner, Blue Spruce Coffee Co.",
  },
  {
    body: "Payroll used to eat my Sunday nights. Now it just happens: accurate, on time, every time.",
    initials: "DW",
    name: "Dan W.",
    role: "Front Range Fence Co.",
  },
  {
    body: "I finally know my numbers. The reports show up consistently and I can actually read every line of them.",
    initials: "PS",
    name: "Priya S.",
    role: "Private-practice therapist",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials ledger-dark on-dark" id="testimonials">
      <span className="ghost-quote" aria-hidden="true">&ldquo;</span>
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <h2>From owners who can finally exhale.</h2>
            <p className="lede">The measure of a bookkeeper is what clients say when the books are right.</p>
          </div>
        </Reveal>
        <Stagger className="quote-grid" gap={0.15}>
          {QUOTES.map((q) => (
            <Item key={q.initials}>
              <figure className="quote">
                <span className="qmark" aria-hidden="true">&ldquo;</span>
                <blockquote>{q.body}</blockquote>
                <figcaption className="attr">
                  <span className="avatar" aria-hidden="true">{q.initials}</span>
                  <span>
                    <strong>{q.name}</strong>
                    <small>{q.role}</small>
                  </span>
                </figcaption>
              </figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
