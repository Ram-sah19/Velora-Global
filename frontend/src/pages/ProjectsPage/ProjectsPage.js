import React from 'react';
import { CtaBand, SectionHead } from '../../components';
import ProjectGrid from '../../components/ProjectGrid';
import { ORG_FACTS } from '../../content/siteFacts';
import { PROJECTS } from '../../content/projects';

const CLIENT_PROJECTS = PROJECTS.filter((project) => project.kind === 'client');
const CONCEPT_BUILDS = PROJECTS.filter((project) => project.kind === 'concept');

const PROJECT_FACTS = [
  { label: 'Client projects', value: `${CLIENT_PROJECTS.length} named with permission` },
  { label: 'Concept builds', value: `${CONCEPT_BUILDS.length} design studies` },
  { label: 'What we publish', value: 'Scope and deliverables' },
  { label: 'What we keep back', value: 'URLs, pricing and results' }
];

const CONTACT_FACTS = [
  { label: 'Email', value: ORG_FACTS.email, href: `mailto:${ORG_FACTS.email}` },
  {
    label: 'Phone',
    value: ORG_FACTS.telephone,
    href: `tel:${ORG_FACTS.telephone.replace(/[^+\d]/g, '')}`
  },
  { label: 'Head office', value: ORG_FACTS.headquarters },
  { label: 'Engineering office', value: ORG_FACTS.office }
];

const WHATSAPP_URL = `https://wa.me/${ORG_FACTS.telephone.replace(/\D/g, '')}` +
  '?text=' + encodeURIComponent('Hello Velora Global Team, I would like to discuss a project like the ones on your projects page.');

export default function ProjectsPage() {
  return (
    <section className="projects-page">
      <div className="container">
        <SectionHead
          level={1}
          eyebrow="Selected Work"
          title="Websites and Platforms We Have Built"
          lede="Client systems we delivered and the concept work we design when a brief calls for it. The client names below are published with permission; what we describe is the scope and the deliverables, not the client's URL, pricing or results."
        />

        <dl className="ip-facts">
          {PROJECT_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Full-bleed band: outside the container so the colour covers the viewport. */}
      <section className="concept-band">
        <div className="container">
          <div className="concept-head">
            <span className="premium-eyebrow premium-eyebrow--on-dark">Client Projects</span>
            <h2 className="premium-headline premium-headline--on-dark concept-title">
              Delivered for the organisations named
            </h2>
            <p className="concept-intro">
              Built, launched and maintained for clients who agreed to be named here. Each card opens the
              scope we took on and what the system does day to day.
            </p>
          </div>

          <ProjectGrid projects={CLIENT_PROJECTS} />

          <div className="concept-head concept-head--next">
            <span className="premium-eyebrow premium-eyebrow--on-dark">Concept Builds</span>
            <h2 className="premium-headline premium-headline--on-dark concept-title">
              Product Concepts &amp; Engineering Notes
            </h2>
            <p className="concept-intro">
              Interfaces and architectures we design when a brief calls for them. These are concept builds,
              not live client platforms: we do not publish client names, URLs or results without permission.
            </p>
          </div>

          <ProjectGrid projects={CONCEPT_BUILDS} />
        </div>
      </section>

      <CtaBand
        id="pj-cta-title"
        eyebrow="Start a project"
        title="Brief us on something like these"
        text="Send the idea, the users it serves and when you need it. We come back with a written scope blueprint: architecture, wireframe roadmap, budget milestones and delivery schedule."
        actions={
          <>
            <a className="svc-btn svc-btn--primary" href={`mailto:${ORG_FACTS.email}?subject=Project enquiry`}>
              Email the team
            </a>
            <a className="svc-btn svc-btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </>
        }
        facts={CONTACT_FACTS.map((fact) => ({
          label: fact.label,
          value: fact.href
            ? <a href={fact.href} rel="noopener noreferrer">{fact.value}</a>
            : fact.value
        }))}
      />
    </section>
  );
}
