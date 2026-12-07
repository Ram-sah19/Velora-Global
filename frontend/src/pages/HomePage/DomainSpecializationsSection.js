import React from 'react';
import { SERVICES_CATALOG } from '../../content/siteFacts';

const SERVICE_IMAGES = {
  'Custom Web Application Development': '/media/svc-web-apps.jpg',
  'Mobile App Development': '/media/svc-mobile.jpg',
  'AI Chatbots & Intelligent Agents': '/media/svc-ai-agents.jpg',
  'SEO & Digital Growth': '/media/svc-seo.jpg',
  'Digital Marketing': '/media/svc-marketing.jpg',
  'Website Maintenance & Support': '/media/svc-support.jpg'
};

export default function DomainSpecializationsSection({ onServicesClick }) {
  return (
    <section className="hp-band hp-band--white hp-mosaic">
      <div className="container">
        <header className="hp-mosaic__head">
          <p className="hp-mosaic__pill">Service Lines</p>
          <h2 className="hp-mosaic__title">What We Do</h2>
          <p className="hp-mosaic__lede">We build and maintain digital systems for business clients: the platforms your team runs daily operations on, the applications your customers use, and the support that keeps both working after launch. Each line below is scoped to what your business actually needs rather than sold as a fixed package.</p>
        </header>

        <div className="hp-mosaic__tiles">
          {SERVICES_CATALOG.map((service, index) => (
            <article key={service.name} className="hp-mosaic__tile">
              <div className="hp-mosaic__panel">
                <img
                  className="hp-mosaic__image"
                  src={SERVICE_IMAGES[service.name]}
                  alt=""
                  width="900"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="hp-mosaic__scrim" aria-hidden="true" />
                <span className="hp-mosaic__num">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="hp-mosaic__chip">{service.name}</h3>
              </div>
              <p className="hp-mosaic__text">{service.description}</p>
            </article>
          ))}
        </div>

        {onServicesClick && (
          <div className="hp-mosaic__cta">
            <button type="button" className="svc-btn svc-btn--primary" onClick={onServicesClick}>
              Explore Our Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
