import React, { useEffect, useState } from 'react';
import DialogShell from './DialogShell';

export default function ProjectGrid({ projects }) {
  const [activeId, setActiveId] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  // DialogShell unmounts on demand, so the exit animation needs the panel kept alive
  // for its duration before the detail is dropped.
  useEffect(() => {
    if (!isClosing) return undefined;
    const timer = setTimeout(() => {
      setActiveId(null);
      setIsClosing(false);
    }, 240);
    return () => clearTimeout(timer);
  }, [isClosing]);

  const activeProject = projects.find((project) => project.id === activeId) || null;
  const closeDetail = () => setIsClosing(true);

  return (
    <>
      <div className="concept-grid">
        {projects.map((project) => (
          <article key={project.id} className="concept-card">
            <div className="concept-copy">
              <p className="concept-sector">{project.sector}</p>
              <h3 className="concept-card-title">{project.title}</h3>
              <p className="concept-tagline">{project.tagline}</p>
            </div>

            <div className="concept-media">
              <img
                className="concept-image"
                src={project.image}
                alt={`${project.title} concept`}
                width="900"
                height="600"
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                className="concept-more"
                aria-haspopup="dialog"
                aria-expanded={activeId === project.id && !isClosing}
                onClick={() => setActiveId(project.id)}
              >
                See Full Project
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <DialogShell
          labelId="project-detail-title"
          onClose={closeDetail}
          panelClassName={`concept-modal${isClosing ? ' is-closing' : ''}`}
          overlayStyle={{ animation: isClosing ? 'conceptOverlayOut 0.22s ease both' : 'conceptOverlayIn 0.26s ease both' }}
          panelStyle={{ animation: isClosing ? 'conceptModalOut 0.22s ease both' : 'conceptModalIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both' }}
        >
          <button type="button" className="concept-modal-close" aria-label="Close project details" onClick={closeDetail}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 2.5l9 9M11.5 2.5l-9 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <span className="concept-sector">{activeProject.sector}</span>
          <h3 id="project-detail-title" className="concept-card-title">{activeProject.title}</h3>
          <p className="concept-region">{activeProject.region}</p>
          <p className="concept-modal-tagline">{activeProject.tagline}</p>

          <p className="concept-label">Key Architectural Deliverables</p>
          <ul className="concept-deliverables">
            {activeProject.deliverables.map((item) => (
              <li key={item}>
                <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="rgba(125, 211, 252, 0.16)" />
                  <path d="M6 10L8.5 12.5L14 7" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {activeProject.stack && (
            <>
              <p className="concept-label">Technology Stack</p>
              <div className="concept-modal-tags">
                {activeProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </>
          )}

          <div className="concept-foot">
            <span className="concept-foot-label">Capability Covered</span>
            <span className="concept-foot-value">{activeProject.metric}</span>
          </div>
        </DialogShell>
      )}
    </>
  );
}
