import React from "react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="section">
      <div className="container-page">
        <Heading
          eyebrow="Legal"
          title="Privacy Policy"
          copy="How Workingo collects, uses and protects your personal information."
          center
        />
        <div className="mt-10 max-w-3xl mx-auto text-sm leading-7 text-slate-600 space-y-6">
          <p>
            Workingo is committed to protecting your privacy. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you use our platform.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Information We Collect</h3>
          <p>
            We may collect personal information such as your name, phone number, email address, and profile details.
            We also collect usage data to improve the platform experience.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">How We Use Your Information</h3>
          <p>
            Your information is used to provide and improve our services, connect workers and employers,
            verify profiles, and communicate updates or support messages.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Data Sharing</h3>
          <p>
            We do not sell your personal data. Information may be shared with employers or workers as part of the
            hiring process, or with service providers who support our operations under strict confidentiality.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Data Security</h3>
          <p>
            We implement reasonable security measures to protect your data. However, no method of transmission
            over the Internet is 100% secure.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Your Choices</h3>
          <p>
            You may update or delete your profile information at any time. You can also contact us to request
            removal of your data where applicable.
          </p>
          <h3 className="text-lg font-extrabold text-wg-navy mt-8">Contact Us</h3>
          <p>
            If you have questions about this Privacy Policy, please reach out through our <Link to="/contact" className="text-wg-green font-extrabold">Contact</Link> page.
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
