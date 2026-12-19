import React, { useEffect, useState } from 'react';
import { CareerApplicationModal, CtaBand, PageFaq, SectionHead } from '../../components';
import { ORG_FACTS } from '../../content/siteFacts';
import { JOB_OPENINGS } from '../../content/jobs';
import './LifeAtVeloraGlobalPage.css';

const CULTURE = [
  {
    title: 'Build real things',
    text: 'Work on live software, training programs and client projects with clear ownership and practical feedback.',
    tag: 'Ownership'
  },
  {
    title: 'Learn continuously',
    text: 'Share knowledge across engineering, operations and growth through reviews, mentoring and focused learning.',
    tag: 'Learning'
  },
  {
    title: 'Grow with purpose',
    text: 'Develop meaningful technical and professional skills while contributing to teams and communities.',
    tag: 'Growth'
  },
  {
    title: 'Collaborate openly',
    text: 'Share ideas across functions, celebrate useful feedback and solve meaningful problems as one team.',
    tag: 'Teamwork'
  },
  {
    title: 'Work with balance',
    text: 'Enjoy focused work, flexible collaboration and moments that help everyone stay energized.',
    tag: 'Wellbeing'
  },
  {
    title: 'Celebrate progress',
    text: 'Recognize launches, learning milestones, certifications and every small win that moves the team forward.',
    tag: 'Community'
  }
];

const MOMENTS = [
  {
    src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    alt: 'Team members collaborating in a bright office',
    title: 'Build together'
  },
  {
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=85',
    alt: 'Colleagues sharing ideas around a meeting table',
    title: 'Share ideas'
  },
  {
    src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85',
    alt: 'A team working together at a modern workspace',
    title: 'Learn every day'
  }
];

const DIFFERENTIATORS = [
  {
    title: 'Direct leadership access',
    text: 'Work closely with founders and senior engineers on real decisions instead of getting lost in layers.',
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern architectural facade symbolizing structured engineering leadership'
  },
  {
    title: 'Production-first learning',
    text: 'Every project follows real engineering workflows: scoping, reviews, testing and live deployment.',
    src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
    alt: 'Minimal contemporary workspace built for focused software delivery'
  },
  {
    title: 'Small, high-ownership teams',
    text: 'Your code, ideas and client conversations have visible impact from your very first week.',
    src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    alt: 'Focused collaborative studio interior'
  }
];

const ENVIRONMENT_PILLARS = [
  {
    label: 'Hybrid & Flexible',
    title: 'Structured collaboration, flexible focus',
    text: 'Coordinate from our Kathmandu office or remotely with clear milestones, async updates and protected deep-work time.',
    src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright modern workspace supporting hybrid collaboration'
  },
  {
    label: 'Mentorship Culture',
    title: 'Practical code & career reviews',
    text: 'Regular feedback sessions help interns and team members sharpen engineering quality and communication.',
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    alt: 'Team members discussing code and giving mentorship feedback'
  },
  {
    label: 'Modern Tooling',
    title: 'Industry-standard workflows',
    text: 'Build with React, Node.js, MongoDB, Git workflows, CI/CD pipelines and contemporary AI tooling.',
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    alt: 'Clean code editor on a developer workstation'
  }
];

const EXPERIENCES = [
  {
    quote: 'Working on live client deliverables helped me bridge the gap between classroom concepts and real production software.',
    name: 'Engineering Intern',
    role: 'Full Stack Track · Kathmandu'
  },
  {
    quote: 'Feedback is direct, respectful and focused on growth. Every sprint taught me something I could apply immediately.',
    name: 'Product & Design Contributor',
    role: 'UI/UX Track · Hybrid'
  },
  {
    quote: 'Teaching learners and shipping software side by side keeps the team sharp, curious and genuinely supportive.',
    name: 'Technical Mentor',
    role: 'Learning & Mentorship'
  }
];

const GROWTH_STEPS = [
  {
    step: '01',
    title: 'Onboard & Align',
    text: 'Set clear role goals, meet the team and understand active client or program priorities.'
  },
  {
    step: '02',
    title: 'Ship Real Work',
    text: 'Take ownership of scoped features, outreach initiatives or training modules with mentor support.'
  },
  {
    step: '03',
    title: 'Review & Level Up',
    text: 'Receive structured feedback on quality, problem-solving and communication to unlock bigger scope.'
  },
  {
    step: '04',
    title: 'Lead & Expand',
    text: 'Step into senior responsibilities, mentor incoming interns or transition into long-term roles.'
  }
];

const BEYOND_SCREEN = [
  {
    title: 'Team conversations & demo days',
    text: 'Short internal demos where everyone shares what they built, learned or improved that week.',
    src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
    alt: 'Team gathering for a collaborative demo day session'
  },
  {
    title: 'Community & campus outreach',
    text: 'Workshops, college collaborations and mentoring sessions connecting students with real tech work.',
    src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    alt: 'Students and mentors participating in a tech workshop'
  },
  {
    title: 'Celebrations & milestones',
    text: 'Recognizing product launches, cohort completions and personal achievements together as one team.',
    src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80',
    alt: 'Colleagues celebrating a team milestone together'
  }
];

const HIRING_PROCESS = [
  {
    step: '01',
    title: 'Submit Application',
    text: 'Apply through the form below with your role of interest, portfolio or CV.'
  },
  {
    step: '02',
    title: 'Profile Review',
    text: 'Our team reviews your background, fundamentals and alignment with the role.'
  },
  {
    step: '03',
    title: 'Focused Conversation',
    text: 'A short practical interview to discuss your experience, thinking and expectations.'
  },
  {
    step: '04',
    title: 'Welcome & Onboarding',
    text: 'Receive your offer details and start onboarding with the Velora Global team.'
  }
];

const CAREERS_FAQ = [
  {
    question: 'Can students and fresh graduates apply?',
    answer: 'Yes. We welcome students, recent graduates and early-career professionals who are eager to learn and build real projects.'
  },
  {
    question: 'Are roles remote, hybrid or on-site?',
    answer: 'Most roles support hybrid or remote collaboration from Nepal, with optional office days at our Kathmandu headquarters.'
  },
  {
    question: 'How do I apply if no open role fits me?',
    answer: 'Use the Submit Your Resume option or contact our team with your background and the area you want to contribute to.'
  },
  {
    question: 'How long does the hiring process take?',
    answer: 'We typically review applications and follow up within 5 to 7 business days for shortlisted candidates.'
  }
];

export default function LifeAtVeloraGlobalPage({ onCareersClick }) {
  const [selectedPosition, setSelectedPosition] = useState(null);
  const activeJobs = JOB_OPENINGS.filter((job) => job.active !== false);

  useEffect(() => {
    if (window.location.hash !== '#careers') return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById('careers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.life-editorial .le-reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, self) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        self.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToCareers = () => {
    document.getElementById('careers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const [featuredExperience, ...otherExperiences] = EXPERIENCES;

  return (
    <section className="team-page life-page life-editorial">
      <div className="container">
        <SectionHead
          level={1}
          eyebrow="Life at Velora Global"
          title="Where ambition meets real-world work"
          lede="A collaborative workplace shaped by practical learning, thoughtful mentorship and the drive to build technology that creates measurable value."
        />

        <section className="life-office" aria-labelledby="life-office-title">
          <div className="life-office__gallery">
            <img
              className="life-office__image life-office__image--main"
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="A bright modern workplace in Kathmandu"
            />
            <img
              className="life-office__image life-office__image--small life-office__image--one"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=85"
              alt="Team members learning and collaborating"
            />
            <img
              className="life-office__image life-office__image--small life-office__image--two"
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=85"
              alt="A cheerful corporate office interior"
            />
          </div>
          <div className="life-office__content">
            <p className="ip-label">Kathmandu office</p>
            <h2 id="life-office-title" className="svc-section-title">Corporate life in {ORG_FACTS.office}</h2>
            <p className="life-office__text">
              Our Kathmandu team combines engineering delivery, mentoring and operations in a focused,
              friendly workplace. Ideas are discussed openly, learning is shared across roles, and
              each contribution helps shape the work we deliver.
            </p>
            <p className="life-office__address">{ORG_FACTS.office}</p>
          </div>
        </section>

        <div className="life-highlights" aria-label="Life at Velora Global highlights">
          <div><strong>2</strong><span>Connected offices</span></div>
          <div><strong>One</strong><span>Collaborative team</span></div>
          <div><strong>Real</strong><span>Project experience</span></div>
          <div><strong>Daily</strong><span>Learning moments</span></div>
        </div>

        <section className="life-moments" aria-labelledby="life-moments-title">
          <div className="life-moments__heading">
            <p className="ip-label">Inside the Kathmandu team</p>
            <h2 id="life-moments-title" className="svc-section-title">Moments that make work meaningful</h2>
          </div>
          <div className="life-moments__grid">
            {MOMENTS.map((moment) => (
              <figure className="life-moment" key={moment.title}>
                <img src={moment.src} alt={moment.alt} loading="lazy" />
                <figcaption>{moment.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="life-culture le-section le-reveal" aria-labelledby="life-culture-title">
          <div className="le-magazine-spread">
            <p className="ip-label le-magazine-eyebrow">Our culture</p>
            <h2 id="life-culture-title" className="le-magazine-title">
              <span className="le-mag-line le-mag-line--one">The</span>
              <span className="le-mag-line le-mag-line--two">Velora<sup className="le-mag-ast" aria-hidden="true">*</sup></span>
              <span className="le-mag-row">
                <span className="le-mag-deck">
                  A place to do good work and grow — practical learning, clear ownership and thoughtful mentorship shaped into one team.
                </span>
                <span className="le-mag-line le-mag-line--three">Way</span>
              </span>
            </h2>
            <p className="le-mag-note">
              *Velora Global — Six values that guide how we build software, mentor learners and grow together from Kathmandu.
            </p>
          </div>
          <div className="le-culture-grid">
            {CULTURE.map((item, index) => (
              <article key={item.title} className="le-culture-item">
                <span className="le-culture-num">0{index + 1}</span>
                <div>
                  <p className="le-culture-tag">{item.tag}</p>
                  <h3 className="le-culture-title">{item.title}</h3>
                  <p className="le-culture-text">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="life-different le-section le-reveal" aria-labelledby="life-different-title">
          <div className="le-head">
            <div>
              <p className="ip-label">Why Velora Global</p>
              <h2 id="life-different-title" className="svc-section-title">What Makes Velora Global Different</h2>
            </div>
          </div>
          <div className="le-arch-grid">
            <article className="le-arch-col le-arch-col--tall">
              <span className="le-arch-num">01</span>
              <div className="le-env-frame">
                <img
                  className="le-arch-img le-arch-img--tall"
                  src={DIFFERENTIATORS[0].src}
                  alt={DIFFERENTIATORS[0].alt}
                  loading="lazy"
                />
              </div>
            </article>
            <article className="le-arch-col">
              <span className="le-arch-num">02</span>
              <div className="le-env-frame">
                <img
                  className="le-arch-img"
                  src={DIFFERENTIATORS[1].src}
                  alt={DIFFERENTIATORS[1].alt}
                  loading="lazy"
                />
              </div>
              <h3 className="le-arch-title">{DIFFERENTIATORS[0].title}</h3>
              <p className="le-arch-text">{DIFFERENTIATORS[0].text}</p>
            </article>
            <article className="le-arch-col">
              <span className="le-arch-num">03</span>
              <div className="le-env-frame">
                <img
                  className="le-arch-img"
                  src={DIFFERENTIATORS[2].src}
                  alt={DIFFERENTIATORS[2].alt}
                  loading="lazy"
                />
              </div>
              <h3 className="le-arch-title">{DIFFERENTIATORS[1].title}</h3>
              <p className="le-arch-text">{DIFFERENTIATORS[1].text}</p>
            </article>
            <aside className="le-arch-col le-arch-col--notes">
              <p className="le-arch-notes-head">Highlights</p>
              {DIFFERENTIATORS.map((item, index) => (
                <div key={item.title} className="le-arch-note">
                  <span className="le-arch-note-tag">0{index + 1}</span>
                  <h3 className="le-arch-note-title">{item.title}</h3>
                  <p className="le-arch-text">{item.text}</p>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="life-environment le-section le-reveal" aria-labelledby="life-environment-title">
          <div className="le-head">
            <div>
              <p className="ip-label">How we work</p>
              <h2 id="life-environment-title" className="svc-section-title">Our Work Environment</h2>
            </div>
          </div>
          <div className="le-env-grid">
            {ENVIRONMENT_PILLARS.map((item, index) => (
              <figure
                key={item.title}
                className={`le-env-figure ${index === 1 ? 'le-env-figure--tall' : index === 2 ? 'le-env-figure--wide' : ''}`}
              >
                <div className="le-env-frame">
                  <img
                    className={`le-env-img le-env-img--${index + 1}`}
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                  />
                </div>
                <figcaption className="le-env-cap">
                  <p className="le-env-label">{item.label}</p>
                  <h3 className="le-env-title">{item.title}</h3>
                  <p className="le-env-text">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="life-experiences le-section le-reveal" aria-labelledby="life-experiences-title">
          <div className="le-head">
            <div>
              <p className="ip-label">Team voices</p>
              <h2 id="life-experiences-title" className="svc-section-title">Employee &amp; Intern Experiences</h2>
            </div>
          </div>
          <div className="le-quote-featured">
            <span className="le-quote-mark" aria-hidden="true">&ldquo;</span>
            <blockquote>{featuredExperience.quote}</blockquote>
            <div className="le-quote-author">
              <strong>{featuredExperience.name}</strong>
              <span>{featuredExperience.role}</span>
            </div>
          </div>
          <div className="le-quote-row">
            {otherExperiences.map((item) => (
              <article key={item.name} className="le-quote-secondary">
                <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                <div className="le-quote-author">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="life-growth le-section le-reveal" aria-labelledby="life-growth-title">
          <div className="le-head">
            <div>
              <p className="ip-label">Your path</p>
              <h2 id="life-growth-title" className="svc-section-title">Career Growth at Velora Global</h2>
            </div>
          </div>
          <ol className="le-timeline">
            {GROWTH_STEPS.map((item) => (
              <li key={item.step} className="le-timeline-step">
                <span className="le-timeline-dot">{item.step}</span>
                <h3 className="le-timeline-title">{item.title}</h3>
                <p className="le-timeline-text">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="life-beyond le-section le-reveal" aria-labelledby="life-beyond-title">
          <div className="le-head">
            <div>
              <p className="ip-label">Community</p>
              <h2 id="life-beyond-title" className="svc-section-title">Life Beyond the Screen</h2>
            </div>
          </div>
          <div className="le-beyond-grid">
            {BEYOND_SCREEN.map((item) => (
              <figure key={item.title} className="le-beyond-figure">
                <div className="le-env-frame">
                  <img
                    className="le-beyond-img"
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                  />
                </div>
                <figcaption className="le-env-cap">
                  <h3 className="le-env-title">{item.title}</h3>
                  <p className="le-env-text">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="careers" className="life-careers le-section le-reveal" aria-labelledby="life-careers-title" style={{ scrollMarginTop: '96px' }}>
          <div className="le-head">
            <div>
              <p className="ip-label">Careers</p>
              <h2 id="life-careers-title" className="svc-section-title">Current Job Openings</h2>
            </div>
            <span className="le-jobs-count">
              {activeJobs.length} {activeJobs.length === 1 ? 'Active Role' : 'Active Roles'}
            </span>
          </div>

          {activeJobs.length > 0 ? (
            <div className="le-jobs-list">
              {activeJobs.map((job) => (
                <article key={job.title} className="le-job-row">
                  <div>
                    <h3 className="le-job-title">{job.title}</h3>
                    <p className="le-job-meta">
                      <span>{job.employmentType}</span>
                      <span>{job.workMode}</span>
                      <span>{job.location}</span>
                    </p>
                    <p className="le-job-desc">{job.description}</p>
                    {Array.isArray(job.skills) && job.skills.length > 0 && (
                      <ul className="le-job-skills">
                        {job.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    )}
                  </div>
                  <div>
                    <button
                      type="button"
                      className="svc-btn svc-btn--primary"
                      onClick={() => setSelectedPosition(job.title)}
                    >
                      Apply Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="le-jobs-empty">
              <h3 className="le-job-title">No active vacancies right now</h3>
              <p className="le-job-desc" style={{ margin: '0.5rem auto 1.5rem' }}>
                We do not have any open positions at the moment. Please check back soon or submit your resume for future opportunities at Velora Global.
              </p>
              <button
                type="button"
                className="svc-btn svc-btn--primary"
                onClick={() => setSelectedPosition('General Application')}
              >
                Submit Your Resume
              </button>
            </div>
          )}
        </section>

        <section className="life-hiring le-section le-reveal" aria-labelledby="life-hiring-title">
          <div className="le-head">
            <div>
              <p className="ip-label">How to join</p>
              <h2 id="life-hiring-title" className="svc-section-title">Our Hiring Process</h2>
            </div>
          </div>
          <div className="le-hiring-grid">
            {HIRING_PROCESS.map((item) => (
              <article key={item.step} className="le-hiring-step">
                <p className="le-env-label">Step {item.step}</p>
                <h3 className="le-timeline-title">{item.title}</h3>
                <p className="le-timeline-text">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="life-faq le-section le-reveal" aria-labelledby="life-faq-title">
          <div className="le-head">
            <div>
              <p className="ip-label">Questions</p>
              <h2 id="life-faq-title" className="svc-section-title">Careers FAQ</h2>
            </div>
          </div>
          <PageFaq items={CAREERS_FAQ} />
        </section>

        <CtaBand
          id="life-cta-title"
          className="life-cta-band"
          eyebrow="Join the team"
          title="Ready to build your next chapter with Velora Global?"
          text="Explore our current openings or share your resume to be considered for upcoming roles in engineering, growth and mentorship."
          actions={
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              <button type="button" className="svc-btn svc-btn--primary" onClick={scrollToCareers}>
                View Open Roles
              </button>
              <button
                type="button"
                className="svc-btn"
                onClick={() => setSelectedPosition('General Application')}
              >
                Submit Your Resume
              </button>
            </div>
          }
        />
      </div>
      {selectedPosition && (
        <CareerApplicationModal
          position={selectedPosition}
          onClose={() => setSelectedPosition(null)}
        />
      )}
    </section>
  );
}
