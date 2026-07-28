"use client";

import { useState } from "react";
import { Reveal, Check } from "./motion";

export default function Contact() {
  const [confirmed, setConfirmed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body =
      `Name: ${data.get("name")}\n` +
      `Email: ${data.get("email")}\n` +
      `Business: ${data.get("business") || "-"}\n` +
      `Help with: ${data.get("need")}\n\n` +
      `${data.get("message") || ""}`;
    const href =
      "mailto:christinekirk@booksbyck.com" +
      `?subject=${encodeURIComponent("Free consultation request")}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setConfirmed(true);
  }

  return (
    <section className="contact on-dark" id="contact">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow light">Get started</p>
          <h2>Book your free consultation.</h2>
          <p className="lede">
            We&rsquo;ll spend about twenty minutes talking through where things stand. No prep
            needed. You&rsquo;ll hear back within one business day.
          </p>
        </Reveal>
        <div className="contact-grid">
          <Reveal from="right">
            <div className="reach">
              <h3>Reach Christine directly</h3>
              <p>Prefer to skip the form? Email or call. You&rsquo;ll be reaching out to the person who handles your books.</p>
              <div className="reach-row">
                <span className="eyebrow">Email</span>
                <a href="mailto:christinekirk@booksbyck.com">christinekirk@booksbyck.com</a>
              </div>
              <div className="reach-row">
                <span className="eyebrow">Phone</span>
                <a href="tel:+18173608615">(817) 360-8615</a>
              </div>
              <div className="reach-row">
                <span className="eyebrow">Practice</span>
                <span className="plain">Castle Rock, CO · remote, nationwide</span>
              </div>
              <div className="assure-strip">
                <span><Check size={14} />Free 20-minute intro call, no prep needed</span>
                <span><Check size={14} />A clear review of where your books stand</span>
                <span><Check size={14} />Clear next steps based on where your books stand</span>
              </div>
            </div>
          </Reveal>
          <Reveal from="left" delay={0.12}>
            <form
              className="form-card"
              onSubmit={handleSubmit}
              onChange={() => confirmed && setConfirmed(false)}
            >
              <h3>Request your free consultation</h3>
              <p className="formsub">
                Fill this out and your email app will open with everything ready to send. Nothing
                is sent until you send the email.
              </p>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-name">Your name</label>
                  <input id="f-name" name="name" type="text" placeholder="Alex Rivera" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" placeholder="alex@yourbusiness.com" autoComplete="email" required />
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="f-biz">Business name <small>(optional)</small></label>
                  <input id="f-biz" name="business" type="text" placeholder="Your Business, LLC" autoComplete="organization" />
                </div>
                <div className="field">
                  <label htmlFor="f-need">What do you need help with?</label>
                  <select id="f-need" name="need" required defaultValue="">
                    <option value="" disabled>Choose one…</option>
                    <option>Monthly bookkeeping</option>
                    <option>Payroll</option>
                    <option>Catch-up &amp; cleanup</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-msg">
                  Briefly describe where your books stand and what you&rsquo;re looking for.{" "}
                  <small>(for example: how far behind things are, what platform you use, or your goals)</small>
                </label>
                <textarea id="f-msg" name="message" placeholder="A sentence or two about your business and where the books stand." />
              </div>
              <button className="btn btn-primary" type="submit">Book a free consultation</button>
              <p className="form-note">Opens your email app. Nothing is stored on this site.</p>
              <p className={`form-confirm${confirmed ? " show" : ""}`} role="status">
                <Check size={15} />
                <span>
                  Your email app should have opened with everything pre-filled. If nothing opened,
                  email <a href="mailto:christinekirk@booksbyck.com">christinekirk@booksbyck.com</a>{" "}
                  directly and Christine will reply within one business day.
                </span>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
