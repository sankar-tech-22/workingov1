import React, { useState } from "react";
import { Link } from "react-router-dom";

const faq = [
  ["Is Workingo free for workers?", "Yes. Workers can browse nearby jobs, apply and contact employers directly at no cost."],
  ["Is there any commission for employers?", "No. Employers can post jobs and hire without paying any listing fee or commission."],
  ["How do I apply for a job?", "Find a job, review the details and tap apply. You can also call the employer directly from the app."],
  ["Are jobs verified?", "Yes. We verify employers and job postings so workers see real opportunities."],
  ["What languages are supported?", "The app currently supports English, Hindi and Kannada."],
  ["How do I contact support?", "Use the Contact form or WhatsApp link in the Contact section."],
];

export default function FAQPage() {
  const [open, setOpen] = useState({});
  const toggle = (i) => setOpen((o) => ({ ...o, [i]: !o[i] }));
  return (
    <div className="section">
      <div className="container-page">
        <Heading
          eyebrow="FAQs"
          title="Common questions, clear answers."
          copy="Everything you need to know about using Workingo as a worker or employer."
          center
        />
        <div className="mt-12 max-w-3xl mx-auto grid gap-3">
          {faq.map(([q, a], i) => (
            <article key={q} className="card">
              <button
                onClick={() => toggle(i)}
                className="faq-btn"
              >
                <span className="font-extrabold text-wg-navy">{q}</span>
                <span className="text-wg-green">{open[i] ? "−" : "+"}</span>
              </button>
              {open[i] && <p className="mt-3 text-sm leading-7 text-slate-600">{a}</p>}
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-slate-600">Still have questions?</p>
          <Link to="/contact" className="btn-primary mt-4 inline-flex">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}

function Heading({ eyebrow, title, copy, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}
