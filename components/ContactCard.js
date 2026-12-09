"use client";

import { useState } from "react";
import Icon from "./Icons";

export default function ContactCard({ profile, contact }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section section-contact">
      <div className="contact-panel">
        <span className="contact-orb" aria-hidden="true" />
        <div className="contact-main">
          <p className="eyebrow">
            <span>06</span> Contact
          </p>
          <h2>{contact.heading}</h2>
          <p>{contact.text}</p>
          <div className="btns">
            <a className="btn" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={18} />
              Email me
            </a>
            <a className="btn btn-ghost" href={profile.resume} download>
              <Icon name="download" size={18} />
              Download resume
            </a>
          </div>
          <p className="contact-note">{contact.note}</p>
        </div>

        <div className="contact-details">
          <a className="contact-item" href={`mailto:${profile.email}`}>
            <span className="contact-icon" aria-hidden="true">
              <Icon name="mail" size={19} />
            </span>
            <span>
              <small>Email</small>
              <strong>{profile.email}</strong>
            </span>
          </a>

          <a className="contact-item" href={`tel:${profile.phone}`}>
            <span className="contact-icon" aria-hidden="true">
              <Icon name="phone" size={19} />
            </span>
            <span>
              <small>Phone</small>
              <strong>{profile.phone}</strong>
            </span>
          </a>

          <div className="contact-item">
            <span className="contact-icon" aria-hidden="true">
              <Icon name="map-pin" size={19} />
            </span>
            <span>
              <small>Location</small>
              <strong>{profile.location}</strong>
            </span>
          </div>

          <button type="button" className="copy-button" onClick={copyEmail}>
            <Icon name={copied ? "check" : "copy"} size={16} />
            {copied ? "Email copied" : "Copy email address"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
