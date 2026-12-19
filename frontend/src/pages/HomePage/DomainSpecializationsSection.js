import React from 'react';
import { SERVICES_CATALOG } from '../../content/siteFacts';

const SERVICE_IMAGES = {
  'Custom Web Application Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=88',
  'Mobile App Development': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=88',
  'AI Chatbots & Intelligent Agents': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=88',
  'SEO & Digital Growth': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=88',
  'Digital Marketing': 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=88',
  'Website Maintenance & Support': 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=88'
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
                  alt={`${service.name} service`}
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
