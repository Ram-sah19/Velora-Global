import React, { useState } from 'react';
import DialogShell from './DialogShell';
import { api } from '../services/api';
import { INQUIRY_RECIPIENT_EMAIL } from '../constants';

export default function CareerApplicationModal({ position, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    const description = [
      `Position: ${position}`,
      form.message,
      form.portfolioUrl ? `Portfolio / Resume: ${form.portfolioUrl}` : ''
    ].filter(Boolean).join('\n\n');

    const subject = encodeURIComponent(`Career Application - ${position}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nPosition: ${position}\n\n${form.message}\n\nPortfolio / Resume: ${form.portfolioUrl || 'Not provided'}`
    );
    const mailto = `mailto:${INQUIRY_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;

    try {
      await api.submitClientInquiry({
        clientName: form.name,
        email: form.email,
        phone: form.phone,
        companyName: position,
        projectType: 'career',
        budget: '',
        description
      });
      setResult({ sent: true, mailto });
    } catch (err) {
      setResult({
        sent: err.status === 503,
        mailto,
        message: err.status === 503
          ? 'Your application was saved, but email delivery is temporarily unavailable.'
          : (err.message || 'We could not submit your application.')
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DialogShell labelId="career-application-title" onClose={onClose} panelClassName="svc-modal career-application-modal">
      <button type="button" className="svc-modal__close" aria-label="Close application" onClick={onClose}>
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2.5 2.5l9 9M11.5 2.5l-9 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>

      <header className="career-application__header">
        <p className="career-application__eyebrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
          </svg>
          CAREER APPLICATION
        </p>
        <h2 id="career-application-title" className="career-application__title">{position}</h2>
        <p className="career-application__intro">
          Tell us a little about yourself and what you would bring to the team. Our hiring team will review your application.
        </p>
        <span className="career-application__role">Applying for <strong>{position}</strong></span>
      </header>

      {result ? (
        <div role="status" aria-live="polite" className={`svc-result career-application__result${result.sent ? '' : ' svc-result--warning'}`}>
          <p className="svc-result__message">
            {result.sent
              ? 'Your application was received. Our team will contact you if your profile is shortlisted.'
              : result.message}
          </p>
          <p className="svc-result__fallback">
            <a href={result.mailto}>Open a prepared email to {INQUIRY_RECIPIENT_EMAIL}</a>
          </p>
          <div className="svc-result__actions">
            <button type="button" onClick={onClose} className="svc-btn svc-btn--quiet">Close</button>
          </div>
        </div>
      ) : (
        <form className="svc-form career-application__form" onSubmit={handleSubmit}>
          <div className="career-application__section-heading">
            <span>01</span>
            <div>
              <h3>Your details</h3>
              <p>How can we get in touch with you?</p>
            </div>
          </div>
          <div className="svc-form__row">
            <div className="svc-field">
              <label className="svc-field__label" htmlFor="career-name">Full name *</label>
              <input id="career-name" className="svc-input" autoComplete="name" placeholder="Your full name" required minLength={2} value={form.name} onChange={update('name')} />
            </div>
            <div className="svc-field">
              <label className="svc-field__label" htmlFor="career-email">Email address *</label>
              <input id="career-email" className="svc-input" type="email" autoComplete="email" placeholder="you@example.com" required value={form.email} onChange={update('email')} />
            </div>
          </div>

          <div className="svc-form__row">
            <div className="svc-field">
              <label className="svc-field__label" htmlFor="career-phone">Phone / WhatsApp *</label>
              <input id="career-phone" className="svc-input" type="tel" autoComplete="tel" placeholder="+977 98XXXXXXXX" required value={form.phone} onChange={update('phone')} />
            </div>
            <div className="svc-field">
              <label className="svc-field__label" htmlFor="career-portfolio">Portfolio or resume link</label>
              <input id="career-portfolio" className="svc-input" type="url" placeholder="https://" value={form.portfolioUrl} onChange={update('portfolioUrl')} />
            </div>
          </div>

          <div className="career-application__section-heading career-application__section-heading--message">
            <span>02</span>
            <div>
              <h3>Your interest</h3>
              <p>Share what makes this role a good fit.</p>
            </div>
          </div>
          <div className="svc-field">
            <label className="svc-field__label" htmlFor="career-message">Why are you interested in this role? *</label>
            <textarea id="career-message" className="svc-input career-application__textarea" placeholder="Tell us about your experience, strengths, and what interests you about this opportunity..." required minLength={20} value={form.message} onChange={update('message')} />
          </div>

          <div className="svc-form__actions">
            <button type="submit" className="svc-btn svc-btn--primary" disabled={submitting}>
              {submitting ? 'Submitting application...' : 'Submit application'}
            </button>
          </div>
          <p className="career-application__privacy">
            Your application will be shared securely with the Velora Global hiring team.
          </p>
        </form>
      )}
    </DialogShell>
  );
}
