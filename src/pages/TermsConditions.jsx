import React from "react";
import { Link } from "react-router-dom";

export default function TermsConditions() {
  return (
    <div className="section">
      <div className="container-page">
        <Heading
          eyebrow="Legal"
          title="Terms and Conditions"
          copy="Rules and guidelines for using the Workingo platform."
          center
        />
        <div className="mt-10 max-w-3xl mx-auto text-sm leading-7 text-slate-600 space-y-6">
          <p>
            By accessing or using Workingo, you agree to be bound by these Terms and Conditions. Please read them carefully.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">1. Acceptance of Terms</h3>
          <p>
            You must agree to these terms to use the platform. If you do not agree, please do not use Workingo.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">2. Use of Platform</h3>
          <p>
            Workingo connects workers and employers. Users must provide accurate information, respect others,
            and comply with applicable laws. Misuse of the platform may result in suspension.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">3. Employer Responsibilities</h3>
          <p>
            Employers must post genuine job opportunities, provide accurate details, and treat workers fairly.
            Workingo does not guarantee employment outcomes.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">4. Worker Responsibilities</h3>
          <p>
            Workers must provide accurate profile information, apply genuinely, and communicate professionally.
            Workingo is a platform for discovery and connection, not an employment agency.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">5. Fees and Payments</h3>
          <p>
            Workingo is free for workers. Employers can post jobs for free. Any future paid features will be
            clearly disclosed before purchase.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">6. Limitation of Liability</h3>
          <p>
            Workingo is not liable for disputes between workers and employers, job outcomes, or indirect damages
            arising from use of the platform.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">7. Changes to Terms</h3>
          <p>
            We may update these terms from time to time. Continued use of the platform after changes means you
            accept the updated terms.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Contact Us</h3>
          <p>
            For questions about these terms, please reach out through our <Link to="/contact" className="text-wg-green font-extrabold">Contact</Link> page.
          </p>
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
