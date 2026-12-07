import React from 'react';

const RAIL_ITEMS = [
  { title: 'Written Blueprint', text: 'Architecture, wireframes, budget milestones and a delivery schedule agreed before work starts.' },
  { title: 'Sprint Demos', text: 'Live staging previews and progress updates while your system is being built.' },
  { title: 'Source Ownership', text: 'Full source code transfer and training for your team at handover.' },
  { title: '30-Day Support', text: 'Dedicated post-launch support once we deploy to your servers.' }
];

export default function HeroCloseV2() {
  return (
    <div className="container hero-rail" style={{ position: 'relative', zIndex: 1 }}>
      <ol className="hero-rail__list">
        {RAIL_ITEMS.map((item) => (
          <li className="hero-rail__item" key={item.title}>
            <span className="hero-rail__node" aria-hidden="true" />
            <span className="hero-rail__title">{item.title}</span>
            <p className="hero-rail__text">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
