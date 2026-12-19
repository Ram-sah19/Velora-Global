import React, { useState } from 'react';
import { CareerApplicationModal, CtaBand, SectionHead } from '../../components';
import { JOB_OPENINGS } from '../../content/jobs';

const OPEN_POSITIONS = JOB_OPENINGS.filter((job) => job.active !== false);

export default function CareersPage() {
  const [selectedPosition, setSelectedPosition] = useState(null);

  return (
    <section className="careers-page">
      <div className="container">
        <SectionHead
          level={1}
          eyebrow="Join Velora Global"
          title="Careers & Open Jobs at Velora Global"
          lede="Join a technology company headquartered in Kathmandu, Nepal, helping businesses ship better software and students build practical technical skills. We are currently hiring for business, sales and teaching roles."
        />

        <div className="careers-intro">
          <div>
            <p className="careers-intro__label">Build meaningful work</p>
            <p className="careers-intro__text">
              Work with a small, ambitious team across software delivery, business growth and
              technical education.
            </p>
          </div>
          <div className="careers-intro__meta">
            <span>03</span>
            <small>Open positions</small>
          </div>
        </div>

        <div className="ip-grid careers-positions">
          {OPEN_POSITIONS.map((position) => (
            <article key={position.title} className="ip-card careers-card">
              <div className="careers-card__topline">
                <span className="careers-card__status">Open role</span>
                <span className="careers-card__number">0{OPEN_POSITIONS.indexOf(position) + 1}</span>
              </div>
              <p className="careers-card__type">{position.type}</p>
              <h2 className="ip-card__title">{position.title}</h2>
              <p className="ip-card__desc">{position.description}</p>
              <ul className="svc-features ip-card__stack">
                {position.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <div className="ip-card__foot">
                <div className="ip-card__actions">
                  <button
                    type="button"
                    className="svc-btn svc-btn--primary"
                    onClick={() => setSelectedPosition(position.title)}
                  >
                    View position &amp; apply
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CtaBand
        eyebrow="Applications"
        title="Interested in joining the team?"
        text="Open the application form and mention the position you are applying for."
        actions={
          <button
            type="button"
            className="svc-btn svc-btn--primary"
            onClick={() => setSelectedPosition(OPEN_POSITIONS[0].title)}
          >
            Open the Application Form
          </button>
        }
      />
      {selectedPosition && (
        <CareerApplicationModal
          position={selectedPosition}
          onClose={() => setSelectedPosition(null)}
        />
      )}
    </section>
  );
}
