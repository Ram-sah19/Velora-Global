import React, { useState, useEffect, useRef } from 'react';
import HeroCloseV2 from './HeroCloseV2';

// Each line traces to a deliverable already described on /services: e-commerce and business
// sites, customer portals, booking platforms, dashboards and business management systems.
const TICKER_ITEMS = [
  'Clothing & Apparel Brands',
  'Small Business Websites',
  'E-commerce Stores',
  'Restaurant & Café Booking',
  'School & College Portals',
  'Customer Portals',
  'Business Dashboards',
  'Inventory & Sales Systems',
  'Internal Automation',
  'AI Support Assistants',
  'Portfolio & Landing Pages',
  'Corporate Company Sites'
];

// Condensed from the four engagement steps published on /services.
const CAPABILITIES = [
  { title: 'Written Blueprint', text: 'Architecture, wireframes, budget milestones and a delivery schedule agreed before work starts.' },
  { title: 'Sprint Demos', text: 'Live staging previews and progress updates while your system is being built.' },
  { title: 'Source Ownership', text: 'Full source code transfer and training for your team at handover.' },
  { title: '30-Day Support', text: 'Dedicated post-launch support once we deploy to your servers.' }
];

export default function HeroSection({ onExploreClick, onTrainingClick, onServicesClick }) {
  const heroCloseV2 = new URLSearchParams(window.location.search).get('heroclose') === 'v2';
  // Premium entrance animation — triggers once on mount
  const [heroReady, setHeroReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Staggered reveal helper: returns inline transition styles per element
  const reveal = (delay = 0) => ({
    opacity: heroReady ? 1 : 0,
    transform: heroReady ? 'translateY(0px)' : 'translateY(22px)',
    transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    willChange: 'opacity, transform',
  });

  // Story Mode: Step-by-Step Controlled Reveal (0: Hero, 1: Line 1, 2: Line 2, 3: Line 3, 4: Unfrozen)
  const [isFrozen, setIsFrozen] = useState(() => {
    return sessionStorage.getItem('velora_hero_unlocked') !== 'true';
  });
  const [storyStep, setStoryStep] = useState(() => {
    return sessionStorage.getItem('velora_hero_unlocked') === 'true' ? 4 : 0;
  });
  const isTransitioningRef = useRef(false);
  const isUnfreezingRef = useRef(false);

  // Manage body overflow locking only when frozen at the top
  useEffect(() => {
    if (isFrozen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFrozen]);

  useEffect(() => {
    let touchStartY = 0;

    const handleWheel = (e) => {
      // If unfreezing transition is in progress, swallow residual scroll momentum so page doesn't fling fast
      if (isUnfreezingRef.current) {
        e.preventDefault();
        return;
      }

      const isAtTop = window.scrollY <= 10;

      // If we are at the top and the user scrolls UP while unfrozen (step 4), re-freeze and reverse!
      if (isAtTop && !isFrozen && e.deltaY < -15) {
        e.preventDefault();
        if (isTransitioningRef.current) return;
        isTransitioningRef.current = true;
        setIsFrozen(true);
        setStoryStep(3);
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 380);
        return;
      }

      // If we are frozen at the top
      if (isFrozen && isAtTop) {
        if (Math.abs(e.deltaY) < 14) return;
        e.preventDefault();

        if (isTransitioningRef.current) return;
        isTransitioningRef.current = true;

        if (e.deltaY > 0) {
          // Scrolling down: 0 -> 1 -> 2 -> 3 -> 4 (unfreeze with momentum buffer)
          setStoryStep((prev) => {
            if (prev < 3) {
              return prev + 1;
            } else {
              setIsFrozen(false);
              sessionStorage.setItem('velora_hero_unlocked', 'true');
              isUnfreezingRef.current = true;
              setTimeout(() => {
                isUnfreezingRef.current = false;
              }, 420);
              return 4;
            }
          });
        } else {
          // Scrolling up in reverse: 3 -> 2 -> 1 -> 0
          setStoryStep((prev) => Math.max(0, prev - 1));
        }

        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 380);
      }
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (isUnfreezingRef.current) {
        e.preventDefault();
        return;
      }

      const isAtTop = window.scrollY <= 10;
      const touchEndY = e.touches[0].clientY;
      const diff = touchStartY - touchEndY; // > 0 is scroll down, < 0 is scroll up

      if (isAtTop && !isFrozen && diff < -30) {
        e.preventDefault();
        if (isTransitioningRef.current) return;
        isTransitioningRef.current = true;
        setIsFrozen(true);
        setStoryStep(3);
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 380);
        return;
      }

      if (isFrozen && isAtTop) {
        if (Math.abs(diff) < 22) return;
        e.preventDefault();

        if (isTransitioningRef.current) return;
        isTransitioningRef.current = true;

        if (diff > 0) {
          setStoryStep((prev) => {
            if (prev < 3) return prev + 1;
            setIsFrozen(false);
            sessionStorage.setItem('velora_hero_unlocked', 'true');
            isUnfreezingRef.current = true;
            setTimeout(() => {
              isUnfreezingRef.current = false;
            }, 420);
            return 4;
          });
        } else {
          setStoryStep((prev) => Math.max(0, prev - 1));
        }

        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 380);
      }
    };

    const handleKeyDown = (e) => {
      const isAtTop = window.scrollY <= 10;
      if (isFrozen && isAtTop) {
        if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
          e.preventDefault();
          if (isTransitioningRef.current) return;
          isTransitioningRef.current = true;
          setStoryStep((prev) => {
            if (prev < 3) return prev + 1;
            setIsFrozen(false);
            sessionStorage.setItem('velora_hero_unlocked', 'true');
            isUnfreezingRef.current = true;
            setTimeout(() => {
              isUnfreezingRef.current = false;
            }, 420);
            return 4;
          });
          setTimeout(() => {
            isTransitioningRef.current = false;
          }, 380);
        } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
          e.preventDefault();
          if (isTransitioningRef.current) return;
          isTransitioningRef.current = true;
          setStoryStep((prev) => Math.max(0, prev - 1));
          setTimeout(() => {
            isTransitioningRef.current = false;
          }, 380);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFrozen]);

  const unlockAndExplore = (callback) => {
    setIsFrozen(false);
    setStoryStep(4);
    sessionStorage.setItem('velora_hero_unlocked', 'true');
    document.body.style.overflow = 'unset';
    if (callback) callback();
  };

  return (
    <section style={{
      position: 'relative',
      background: 'var(--hero-surface)',
      padding: 0
    }}>

      {/* ── HERO VIEWPORT STAGE (Exact 100vh so next section cannot bleed in) ── */}
      <div style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0
      }}>

        {/* ── Gold Silk Backdrop, scrimmed so the light hero copy stays readable ─────── */}
        <div 
          aria-hidden="true" 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0,
            backgroundImage: `
              linear-gradient(180deg, rgba(4, 10, 16, 0.36) 0%, rgba(4, 10, 16, 0.54) 22%, rgba(3, 8, 13, 0.59) 45%, rgba(3, 8, 13, 0.59) 62%, rgba(4, 10, 16, 0.52) 80%, rgba(4, 10, 16, 0.34) 100%),
              url('/media/hero-silk.webp')
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center 22%',
            backgroundRepeat: 'no-repeat',
            pointerEvents: 'none'
          }}
        />

        {/* Glowing Ambient Orbs */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-5%', left: '-5%', zIndex: 0, pointerEvents: 'none',
          width: 550, height: 550, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,193,78,0.16) 0%, rgba(245,193,78,0.05) 45%, transparent 70%)',
          filter: 'blur(28px)',
          animation: 'vgOrb1 14s ease-in-out infinite alternate',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-10%', right: '-8%', zIndex: 0, pointerEvents: 'none',
          width: 520, height: 520, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,196,120,0.15) 0%, rgba(255,196,120,0.04) 48%, transparent 70%)',
          filter: 'blur(30px)',
          animation: 'vgOrb2 17s ease-in-out infinite alternate',
        }} />

        {/* Orb keyframes */}
        <style>{`
          @keyframes vgOrb1 {
            0%   { transform: translate(0px,   0px)   scale(1); }
            50%  { transform: translate(40px,  30px)  scale(1.08); }
            100% { transform: translate(-20px, 50px)  scale(0.95); }
          }
          @keyframes vgOrb2 {
            0%   { transform: translate(0px,   0px)   scale(1); }
            50%  { transform: translate(-35px, 45px)  scale(1.06); }
            100% { transform: translate(25px, -30px)  scale(0.97); }
          }
        `}</style>

        {/* ═════════════════════════════════════════════════════════════ */}
        {/* STEP 0: MAIN HERO SPLIT                                       */}
        {/* ═════════════════════════════════════════════════════════════ */}
        <div style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: storyStep === 0 ? 1 : 0,
          transform: storyStep === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(0, -30px, 0)',
          pointerEvents: storyStep === 0 ? 'auto' : 'none',
          transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: storyStep === 0 ? 5 : 1
        }}>
          <div className="container" style={{ width: '100%' }}>
            <div style={{
              display: 'grid',
              /* 568px is the width this column had beside the removed founder spotlight. */
              gridTemplateColumns: 'minmax(0, 568px)',
              alignItems: 'center'
            }}>
              
              {/* Left Hero Text Column */}
              <div>
                {/* Badge — delay 0ms */}
                <div style={{ marginBottom: '0.85rem', ...reveal(0) }}>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--hero-ink)',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    background: 'var(--hero-gold-soft)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    padding: '0.3rem 0.95rem',
                    borderRadius: '9999px',
                    border: '1px solid var(--hero-gold-hair)',
                    display: 'inline-block'
                  }}>
                    GLOBAL ENTERPRISE IT & AI SOLUTIONS
                  </span>
                </div>

                {/* H1 — delay 100ms */}
                <h1 style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                  lineHeight: '1.2',
                  fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
                  fontWeight: '500',
                  color: 'var(--hero-ink)',
                  marginBottom: '1rem',
                  letterSpacing: '-0.01em',
                  textShadow: '0 1px 14px rgba(0, 0, 0, 0.55)',
                  ...reveal(100)
                }}>
                  Enterprise Software & AI. <br />
                  <span className="text-coral">Built for Global Scale.</span>
                </h1>

                {/* Subtitle — delay 200ms */}
                <p style={{
                  fontSize: '0.98rem',
                  color: 'var(--hero-body)',
                  fontWeight: '500',
                  marginBottom: '1.75rem',
                  maxWidth: '560px',
                  lineHeight: '1.6',
                  textShadow: '0 1px 10px rgba(0, 0, 0, 0.5)',
                  ...reveal(200)
                }}>
                  Delivering production-grade web applications, cross-platform mobile platforms, and AI automation for corporate clients across the <strong>USA, Nepal, and international markets</strong> — powered by an elite engineering talent academy.
                </p>

                {/* CTA Buttons — delay 320ms */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start', ...reveal(320) }}>
                  {/* Row 1: Explore Internships & Tech Training */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button 
                      onClick={() => unlockAndExplore(onExploreClick)} 
                      style={{
                        padding: '0.75rem 1.6rem',
                        fontSize: '0.92rem',
                        fontWeight: '800',
                        color: '#ffffff',
                        background: '#ff5454',
                        border: 'none',
                        borderRadius: '9999px',
                        boxShadow: '0 4px 18px rgba(255, 84, 84, 0.4)',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 22px rgba(255, 84, 84, 0.55)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(255, 84, 84, 0.4)'; }}
                    >
                      Explore Internships
                    </button>

                    <button 
                      onClick={() => unlockAndExplore(onTrainingClick)} 
                      style={{
                        padding: '0.75rem 1.6rem',
                        fontSize: '0.92rem',
                        fontWeight: '800',
                        color: '#ffffff',
                        background: '#1d68ff',
                        border: 'none',
                        borderRadius: '9999px',
                        boxShadow: '0 4px 18px rgba(29, 104, 255, 0.4)',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 22px rgba(29, 104, 255, 0.55)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(29, 104, 255, 0.4)'; }}
                    >
                      Tech Training
                    </button>
                  </div>

                  {/* Row 2: Enterprise Solutions ➔ */}
                  <div>
                    <button 
                      onClick={() => unlockAndExplore(onServicesClick)} 
                      style={{
                        padding: '0.75rem 1.75rem',
                        fontSize: '0.92rem',
                        fontWeight: '800',
                        color: 'var(--hero-ink)',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid var(--hero-gold-hair)',
                        borderRadius: '9999px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
                        transition: 'all 0.18s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.16)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0, 0, 0, 0.45)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.35)'; }}
                    >
                      Enterprise Solutions ➔
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════ */}
        {/* STEP 1: LINE 1 (Enterprise Software Solutions)               */}
        {/* ═════════════════════════════════════════════════════════════ */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem 2rem',
          opacity: storyStep === 1 ? 1 : 0,
          transform: storyStep === 1 ? 'translate3d(0, 0, 0)' : storyStep < 1 ? 'translate3d(0, 30px, 0)' : 'translate3d(0, -30px, 0)',
          pointerEvents: storyStep === 1 ? 'auto' : 'none',
          transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: storyStep === 1 ? 5 : 1
        }}>
          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <div style={{ marginBottom: '0.85rem' }}>
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--hero-ink)',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                background: 'var(--hero-gold-soft)',
                backdropFilter: 'blur(12px)',
                padding: '0.3rem 0.95rem',
                borderRadius: '9999px',
                border: '1px solid var(--hero-gold-hair)',
                display: 'inline-block'
              }}>
                ENTERPRISE SOFTWARE SOLUTIONS
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(1.55rem, 3.2vw, 2.35rem)',
              fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
              fontWeight: '500',
              color: 'var(--hero-ink)',
              lineHeight: '1.25',
              letterSpacing: '-0.01em',
              marginBottom: '0.85rem',
              textShadow: '0 2px 22px rgba(0, 0, 0, 0.7), 0 1px 6px rgba(0, 0, 0, 0.55)'
            }}>
              Tailored Web, Mobile & AI Solutions for <br />
              <span style={{ color: 'var(--hero-gold)', textShadow: '0 0 26px rgba(245, 193, 78, 0.32)' }}>
                Modern Global Businesses.
              </span>
            </h2>

            <p style={{
              fontSize: 'clamp(0.95rem, 1.4vw, 1.12rem)',
              color: 'var(--hero-body)',
              fontWeight: '600',
              lineHeight: '1.55',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.55)'
            }}>
              We engineer custom SaaS architectures, high-concurrency cloud systems, and native mobile apps with enterprise precision.
            </p>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════ */}
        {/* STEP 2: LINE 2 (Global Client Deliveries)                    */}
        {/* ═════════════════════════════════════════════════════════════ */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem 2rem',
          opacity: storyStep === 2 ? 1 : 0,
          transform: storyStep === 2 ? 'translate3d(0, 0, 0)' : storyStep < 2 ? 'translate3d(0, 30px, 0)' : 'translate3d(0, -30px, 0)',
          pointerEvents: storyStep === 2 ? 'auto' : 'none',
          transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: storyStep === 2 ? 5 : 1
        }}>
          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <div style={{ marginBottom: '0.85rem' }}>
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--hero-ink)',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                background: 'var(--hero-gold-soft)',
                backdropFilter: 'blur(12px)',
                padding: '0.3rem 0.95rem',
                borderRadius: '9999px',
                border: '1px solid var(--hero-gold-hair)',
                display: 'inline-block'
              }}>
                GLOBAL CLIENT DELIVERIES
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(1.55rem, 3.2vw, 2.35rem)',
              fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
              fontWeight: '500',
              color: 'var(--hero-ink)',
              lineHeight: '1.25',
              letterSpacing: '-0.01em',
              marginBottom: '0.85rem',
              textShadow: '0 2px 22px rgba(0, 0, 0, 0.7), 0 1px 6px rgba(0, 0, 0, 0.55)'
            }}>
              Shipping production software for corporate clients in the <span style={{ color: 'var(--hero-gold)', textShadow: '0 0 26px rgba(245, 193, 78, 0.32)' }}>USA, Nepal & International Markets</span>.
            </h2>

            <p style={{
              fontSize: 'clamp(0.95rem, 1.4vw, 1.12rem)',
              color: 'var(--hero-body)',
              fontWeight: '600',
              lineHeight: '1.55',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.55)'
            }}>
              From scalable cloud platforms to custom LLM chatbots and enterprise business automation.
            </p>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════ */}
        {/* STEP 3: LINE 3 (Talent Engine & Scale)                       */}
        {/* ═════════════════════════════════════════════════════════════ */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem 2rem',
          opacity: storyStep >= 3 ? 1 : 0,
          transform: storyStep >= 3 ? 'translate3d(0, 0, 0)' : storyStep < 3 ? 'translate3d(0, 30px, 0)' : 'translate3d(0, -30px, 0)',
          pointerEvents: storyStep >= 3 ? 'auto' : 'none',
          transition: 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: storyStep >= 3 ? 5 : 1
        }}>
          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <div style={{ marginBottom: '0.85rem' }}>
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--hero-ink)',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                background: 'var(--hero-gold-soft)',
                backdropFilter: 'blur(12px)',
                padding: '0.3rem 0.95rem',
                borderRadius: '9999px',
                border: '1px solid var(--hero-gold-hair)',
                display: 'inline-block'
              }}>
                HIGH-CALIBER TALENT ECOSYSTEM
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(1.55rem, 3.2vw, 2.35rem)',
              fontFamily: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
              fontWeight: '500',
              color: 'var(--hero-ink)',
              lineHeight: '1.25',
              letterSpacing: '-0.01em',
              marginBottom: '0.85rem',
              textShadow: '0 2px 22px rgba(0, 0, 0, 0.7), 0 1px 6px rgba(0, 0, 0, 0.55)'
            }}>
              <span style={{ color: 'var(--hero-gold)', textShadow: '0 0 26px rgba(245, 193, 78, 0.32)' }}>USA & Global Delivery</span> • 
              <span style={{ color: 'var(--hero-ink)' }}> 50+ Active Engineers</span> • 
              <span style={{ color: 'var(--hero-gold)', textShadow: '0 0 26px rgba(245, 193, 78, 0.32)' }}> 100+ Trained & Placed Developers.</span>
            </h2>

            <p style={{
              fontSize: 'clamp(0.95rem, 1.4vw, 1.12rem)',
              color: 'var(--hero-body)',
              fontWeight: '600',
              lineHeight: '1.55',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.55)'
            }}>
              Combining founder-led engineering excellence with an agile global talent pipeline.
            </p>
          </div>
        </div>

        {/* Step Indicator Bullets (Visible during frozen story steps) */}
        {isFrozen && storyStep < 4 && (
          <div style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(6, 12, 20, 0.55)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            padding: '0.4rem 0.95rem',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 4px 18px rgba(0, 0, 0, 0.4)'
          }}>
            {[0, 1, 2, 3].map((step) => (
              <button
                key={step}
                onClick={() => setStoryStep(step)}
                aria-label={`Show slide ${step + 1}`}
                style={{
                  width: (storyStep === step || (storyStep >= 3 && step === 3)) ? '20px' : '7px',
                  height: '7px',
                  borderRadius: '9999px',
                  background: (storyStep === step || (storyStep >= 3 && step === 3)) ? 'var(--hero-gold)' : 'rgba(255, 255, 255, 0.38)',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              />
            ))}
          </div>
        )}

      </div>

      {/* ── TICKER: the kinds of systems built here, running left to right ── */}
      {!heroCloseV2 && (
      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker__track">
          {[0, 1].map((copy) => (
            <div className="hero-ticker__group" key={copy}>
              {TICKER_ITEMS.map((item) => (
                <span className="hero-ticker__item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      )}

      {/* ── ENGAGEMENT TERMS: what buying from us looks like, no counts ── */}
      {heroCloseV2 ? <HeroCloseV2 /> : (
      <div className="container hero-capabilities" style={{ position: 'relative', zIndex: 1 }}>
        {CAPABILITIES.map((item) => (
          <div className="hero-capability" key={item.title}>
            <span className="hero-capability__value">{item.title}</span>
            <p className="hero-capability__text">{item.text}</p>
          </div>
        ))}
      </div>
      )}

    </section>
  );
}
