import React, { useState } from 'react';
import { ENGAGEMENT_STEPS, ORG_FACTS, SERVICES_CATALOG } from '../../content/siteFacts';

const PRINCIPLES = [
  {
    title: 'Dedicated Project Ownership',
    text: 'Our leadership team drafts the architecture, wireframe roadmap, budget milestones and delivery schedule, and you take full source code ownership at launch.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20" />
      </svg>
    )
  },
  {
    title: 'Structured Sprint Communication',
    text: 'Live staging previews and written sprint updates keep you in the loop, so your feedback shapes the product while it is being built.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  },
  {
    title: 'Documented Scope and Support',
    text: 'Scope, pricing and the delivery schedule are agreed in writing before work starts, and every launch closes with staff training and 30 days of post-launch support.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M9 15h6M9 11h2" />
      </svg>
    )
  }
];

export default function GlobalFootprintSection({ onServicesClick }) {
  const [activeHubId, setActiveHubId] = useState('nepal');

  const hubs = [
    {
      id: 'nepal',
      mapX: 668,
      mapY: 236,
      code: 'NP',
      country: 'Nepal',
      city: 'Kathmandu',
      role: 'Headquarters & Architecture Hub',
      timezone: 'NPT (UTC +5:45)',
      status: 'Head Office',
      statLabel: 'How Work Is Led',
      statValue: 'Founder-reviewed scope, builds and handovers',
      locations: [
        { name: 'Balkumari (HQ)', detail: 'Ring Road, Kathmandu' }
      ]
    },
    {
      id: 'india',
      mapX: 652,
      mapY: 252,
      code: 'IN',
      country: 'India',
      city: 'Bengaluru & Delhi NCR',
      role: 'Regional Client Delivery',
      timezone: 'IST (UTC +5:30)',
      status: 'Regional Delivery',
      statLabel: 'How We Coordinate',
      statValue: 'Same-day reviews in overlapping hours',
      locations: [
        { name: 'Bengaluru', detail: 'South India delivery hub' },
        { name: 'Delhi NCR', detail: 'North India operations' },
        { name: 'Shared timezone', detail: 'IST (UTC +5:30)' },
        { name: 'Overlap window', detail: '5:30 AM - 6:30 PM NPT' }
      ]
    },
    {
      id: 'usa',
      mapX: 226,
      mapY: 225,
      code: 'US',
      country: 'United States',
      city: 'Eastern & Pacific time',
      role: 'Remote Client Engagements',
      timezone: 'EST / PST (UTC -5 / -8)',
      status: 'Remote Scheduling Window',
      statLabel: 'How We Coordinate',
      statValue: 'Written handovers so reviews continue the same day',
      locations: [
        { name: 'Eastern Time', detail: 'EST (UTC -5)' },
        { name: 'Pacific Time', detail: 'PST (UTC -8)' },
        { name: 'Async workflow', detail: 'Written documentation' },
        { name: 'Call windows', detail: 'Early AM or evening US time' }
      ]
    },
    {
      id: 'australia',
      mapX: 812,
      mapY: 400,
      code: 'AU',
      country: 'Australia',
      city: 'Sydney & Melbourne',
      role: 'Remote Client Engagements',
      timezone: 'AEST (UTC +10:00)',
      status: 'Remote Scheduling Window',
      statLabel: 'How We Coordinate',
      statValue: 'Four and a half hours ahead of Bengaluru',
      locations: [
        { name: 'Sydney', detail: 'Primary delivery window' },
        { name: 'Melbourne', detail: 'Secondary hub' },
        { name: 'AEST (UTC +10)', detail: 'Ahead of our day' },
        { name: 'Same-day reviews', detail: 'Morning our time' }
      ]
    },
    {
      id: 'bangladesh',
      mapX: 682,
      mapY: 250,
      code: 'BD',
      country: 'Bangladesh',
      city: 'Dhaka',
      role: 'Remote Client Engagements',
      timezone: 'BST (UTC +6:00)',
      status: 'Remote Scheduling Window',
      statLabel: 'How We Coordinate',
      statValue: 'Half an hour ahead of Bengaluru',
      locations: [
        { name: 'Dhaka', detail: 'Main office location' },
        { name: 'BST (UTC +6)', detail: 'Nearly overlapping' },
        { name: 'Live calls', detail: 'Easy to schedule' },
        { name: 'Business hours', detail: 'Full overlap daily' }
      ]
    },
    {
      id: 'nigeria',
      mapX: 522,
      mapY: 317,
      code: 'NG',
      country: 'Nigeria',
      city: 'Lagos',
      role: 'Remote Client Engagements',
      timezone: 'WAT (UTC +1:00)',
      status: 'Remote Scheduling Window',
      statLabel: 'How We Coordinate',
      statValue: 'Four and a half hours behind Bengaluru',
      locations: [
        { name: 'Lagos', detail: 'West Africa hub' },
        { name: 'WAT (UTC +1)', detail: 'Behind our timezone' },
        { name: 'Evening reviews', detail: 'Our time, next AM yours' },
        { name: 'Async support', detail: 'Written documentation' }
      ]
    }
  ];

  const currentHub = hubs.find(h => h.id === activeHubId) || hubs[0];
  const metrics = [
    { value: '01', label: 'Kathmandu headquarters' },
    { value: String(hubs.length - 1).padStart(2, '0'), label: 'Regional coverage markets' },
    { value: String(ENGAGEMENT_STEPS.length).padStart(2, '0'), label: 'Engagement steps' },
    { value: '30', label: 'Days post-launch support' }
  ];

  return (
    <section className="hp-band hp-band--white gf-operations">
      <div className="container">
        <header className="gf-hero">
          <div className="gf-hero__copy">
            <p className="gf-eyebrow">International operations &amp; delivery</p>
            <h2 className="gf-hero__title">Based in Kathmandu.<br />Working to your business hours.</h2>
            <p className="gf-hero__lede">
              Velora Global builds and maintains custom web platforms, mobile applications and AI assistants for business clients from our headquarters in Balkumari, Kathmandu, Nepal. We coordinate regional delivery remotely, and what changes by region is how your working hours overlap with ours.
            </p>
            <p className="gf-hero__location">
              <span className="gf-location-mark" aria-hidden="true" />
              Headquarters · Balkumari, Kathmandu, Nepal
            </p>
          </div>

          <div className="gf-map-figure">
            <svg
              className="gf-map"
              viewBox="0 0 960 540"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="World map showing Velora Global's Kathmandu base and regional delivery areas"
            >
              <defs>
                <pattern id="gf-map-grid-lines" width="160" height="108" patternUnits="userSpaceOnUse">
                  <path d="M160 0H0V108" fill="none" stroke="#101010" strokeOpacity="0.08" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="960" height="540" fill="#F7F6F2" />
              <rect width="960" height="540" fill="url(#gf-map-grid-lines)" />
              <g className="gf-map-land">
                <path d="M105 145 139 115 189 105 222 120 257 118 281 136 323 143 345 166 334 187 307 193 293 216 274 223 267 247 241 259 228 284 207 292 195 321 176 328 165 303 145 292 139 264 119 250 120 221 101 200 91 171Z" />
                <path d="M258 321 284 328 303 347 318 357 323 385 344 406 337 436 350 461 337 492 319 516 305 494 294 467 291 439 274 414 270 387 253 362Z" />
                <path d="M420 153 444 139 464 143 479 130 505 135 518 150 541 146 552 161 539 175 517 179 505 194 480 193 465 206 444 196 428 179Z" />
                <path d="M468 208 492 198 515 205 531 225 548 235 553 262 570 280 563 309 550 328 545 355 527 378 518 408 500 428 485 402 479 372 462 351 455 320 440 298 447 268 438 242Z" />
                <path d="M541 144 568 128 604 130 625 116 662 124 689 114 719 126 752 122 777 140 815 144 843 166 871 179 865 202 838 207 821 225 788 221 770 236 737 230 720 247 691 235 672 247 646 235 622 245 603 228 576 231 557 211 535 205 526 183Z" />
                <path d="M737 352 763 342 790 351 819 349 843 365 837 386 856 404 844 425 816 433 792 422 769 427 746 408 729 385Z" />
                <path d="M462 118 478 107 492 113 487 128 472 134Z" />
                <path d="M873 302 885 296 895 303 891 315 878 316Z" />
              </g>
              <g className="gf-map-markers">
                {hubs.map((hub) => (
                  <g
                    key={hub.id}
                    className={`gf-map-point ${hub.id === 'nepal' ? 'gf-map-point--hq' : 'gf-map-point--coverage'} ${hub.id === activeHubId ? 'is-selected' : ''}`}
                    transform={`translate(${hub.mapX} ${hub.mapY})`}
                  >
                    {hub.id === 'nepal' && <circle className="gf-map-point__hq-ring" r="11" />}
                    {hub.id === activeHubId && <circle className="gf-map-point__focus" r="8" />}
                    <circle className="gf-map-point__dot" r={hub.id === 'nepal' ? '5' : '3.5'} />
                  </g>
                ))}
              </g>
            </svg>
            <div className="gf-map-legend" role="group" aria-label="Map legend">
              <span><i className="gf-map-legend__hq" /> Kathmandu headquarters</span>
              <span><i className="gf-map-legend__coverage" /> Regional delivery coverage</span>
            </div>
          </div>
        </header>

        <dl className="gf-stat-strip" aria-label="International delivery facts">
          {metrics.map((metric) => (
            <div className="gf-stat" key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        <section className="gf-regions" aria-labelledby="gf-regions-title">
          <header className="gf-section-heading">
            <p className="gf-eyebrow">Regional coverage</p>
            <h3 id="gf-regions-title">One headquarters. Delivery across time zones.</h3>
          </header>

          <div className="gf-region-layout">
            <nav className="gf-region-nav" aria-label="Choose a delivery region">
              {hubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  className={`gf-region-nav__item ${hub.id === activeHubId ? 'is-active' : ''}`}
                  onClick={() => setActiveHubId(hub.id)}
                  aria-pressed={hub.id === activeHubId}
                  aria-controls="gf-region-panel"
                >
                  <span className="gf-region-nav__code">{hub.code}</span>
                  <span className="gf-region-nav__copy">
                    <strong>{hub.country}</strong>
                    <small>{hub.id === 'nepal' ? 'Headquarters' : hub.role}</small>
                  </span>
                  <span className="gf-region-nav__indicator" aria-hidden="true" />
                </button>
              ))}
            </nav>

            <article className="gf-region-panel" id="gf-region-panel" aria-labelledby="gf-region-title" key={currentHub.id}>
              <header className="gf-region-panel__head">
                <p className="gf-region-panel__classification">{currentHub.status} · {currentHub.role}</p>
                <h4 className="gf-region-panel__title" id="gf-region-title">{currentHub.country}</h4>
                <p className="gf-region-panel__intro">
                  Regional coverage includes {currentHub.city}. Its classification is {currentHub.role.toLowerCase()}, and the listed time zone is {currentHub.timezone}.
                </p>
              </header>

              <dl className="gf-region-meta">
                <div><dt>City / region</dt><dd>{currentHub.city}</dd></div>
                <div><dt>Time zone</dt><dd>{currentHub.timezone}</dd></div>
                <div><dt>Delivery classification</dt><dd>{currentHub.status}</dd></div>
              </dl>

              <div className="gf-region-columns">
                <section className="gf-region-column" aria-labelledby="gf-deliver-title">
                  <h5 id="gf-deliver-title">What We Deliver</h5>
                  <ul className="gf-service-list">
                    {SERVICES_CATALOG.map((service) => (
                      <li key={service.name}>
                        <strong>{service.name}</strong>
                        <span>{service.description}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="gf-region-column" aria-labelledby="gf-coordinate-title">
                  <h5 id="gf-coordinate-title">How We Coordinate</h5>
                  <p className="gf-region-summary">
                    <span>{currentHub.statLabel}</span>
                    {currentHub.statValue}
                  </p>
                  <h6 className="gf-coverage-title">Coverage &amp; working windows</h6>
                  <ul className="gf-coverage-list">
                    {currentHub.locations.map((location) => (
                      <li key={`${location.name}-${location.detail}`}>
                        <strong>{location.name}</strong>
                        <span>{location.detail}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </article>
          </div>
        </section>

        <section className="gf-principles" aria-label="Delivery principles">
          {PRINCIPLES.map((principle) => (
            <article key={principle.title} className="gf-principle">
              <span className="gf-principle__icon">{principle.icon}</span>
              <h4>{principle.title}</h4>
              <p>{principle.text}</p>
            </article>
          ))}
        </section>

        <section className="gf-process" aria-labelledby="gf-process-title">
          <header className="gf-section-heading">
            <p className="gf-eyebrow">Engagement process</p>
            <h3 id="gf-process-title">From first conversation to launch.</h3>
          </header>
          <ol className="gf-process-list">
            {ENGAGEMENT_STEPS.map((step, index) => (
              <li key={step.name}>
                <span className="gf-process-list__number">{String(index + 1).padStart(2, '0')}</span>
                <h4>{step.name}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="gf-contact" aria-labelledby="gf-contact-title">
          <div>
            <p className="gf-eyebrow">Start a conversation</p>
            <h3 id="gf-contact-title">Discuss a project or delivery requirement.</h3>
          </div>
          <div className="gf-contact__links">
            {onServicesClick && (
              <button type="button" onClick={onServicesClick}>
                Project enquiries
              </button>
            )}
            <a href={`mailto:${ORG_FACTS.email}?subject=${encodeURIComponent('International delivery discussion')}`}>
              Delivery discussions
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}

