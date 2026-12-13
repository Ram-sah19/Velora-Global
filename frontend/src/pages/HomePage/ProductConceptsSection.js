import React from 'react';
import ProjectGrid from '../../components/ProjectGrid';
import { CONCEPTS } from '../../content/projects';

export default function ProductConceptsSection({ onConsultationClick, onProjectsClick }) {
  return (
    <section className="concept-band">
      <div className="container">
        <div className="concept-head">
          <span className="premium-eyebrow premium-eyebrow--on-dark">PRODUCT CONCEPTS</span>
          <h2 className="premium-headline premium-headline--on-dark concept-title">
            Product Concepts &amp; Engineering Notes
          </h2>
          <p className="concept-intro">
            Interfaces and architectures we design when a brief calls for them. These are concept builds, not live client platforms: we do not publish client names, URLs or results without permission.
          </p>
        </div>

        <ProjectGrid projects={CONCEPTS} />

        <div className="concept-cta">
          {onConsultationClick && (
            <button type="button" className="concept-cta-btn" onClick={onConsultationClick}>
              Inquire for Similar Architecture
            </button>
          )}
          {onProjectsClick && (
            <button type="button" className="concept-cta-btn concept-cta-btn--quiet" onClick={onProjectsClick}>
              See All Projects
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
