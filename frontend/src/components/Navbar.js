import React, { useState, useEffect, useRef } from 'react';
import VeloraLogo from './VeloraLogo';
import { tabToPathMap } from '../constants';
import { api } from '../services/api';

const DEFAULT_NAV_ITEMS = [
  { id: 'home', label: 'Home', enabled: true, order: 1 },
  { id: 'services', label: 'Services', enabled: true, order: 2 },
  { id: 'company', label: 'Company', enabled: true, order: 3 },
  { id: 'internships', label: 'Explore Internships', enabled: true, order: 4 },
  { id: 'life', label: 'Life at Velora Global', enabled: true, order: 5 }
];

// Modifier clicks must keep the browser's native behaviour (new tab / new window / copy link).
const isPlainLeftClick = (event) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

function NavTab({ href, isActive, onActivate, hasPopup, expanded, style, children }) {
  return (
    <a
      href={href}
      className="nav-tab"
      style={style}
      aria-current={isActive ? 'page' : undefined}
      aria-haspopup={hasPopup ? 'true' : undefined}
      aria-expanded={hasPopup ? expanded : undefined}
      onClick={(event) => {
        if (isPlainLeftClick(event)) {
          event.preventDefault();
          onActivate();
        }
      }}
    >
      {children}
    </a>
  );
}

const ArrowIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <line x1="4" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

const ChevronIcon = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    style={{ transition: 'transform 0.2s ease', transform: open ? 'rotate(180deg)' : 'none' }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ServiceIcon = ({ category }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c58a16" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {category === 'web' && (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
      </>
    )}
    {category === 'marketing' && (
      <>
        <path d="M4 20V12M10 20V7M16 20V4M22 20H2" />
        <path d="m4 8 6-4 6 1 5-3" />
      </>
    )}
    {category === 'support' && (
      <>
        <path d="m14.7 6.3 3-3 3 3-3 3" />
        <path d="m17.7 3.3-7.9 7.9M5 14l-2 2 5 5 2-2M9 10l5 5" />
      </>
    )}
  </svg>
);

const MenuArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c58a16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const ExploreIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="#c58a16" aria-hidden="true" focusable="false">
    <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 14 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
    <line x1="3" y1="7" x2="21" y2="7" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="17" x2="21" y2="17" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
    <line x1="5" y1="5" x2="19" y2="19" />
    <line x1="19" y1="5" x2="5" y2="19" />
  </svg>
);

// Every column heading and every Explore link points at a matching /services filter,
// so the menu and the page advertise the same six offerings.
const SERVICE_MENU_COLUMNS = [
  {
    heading: 'Software Solutions',
    category: 'web',
    items: [
      'Business & Corporate Sites',
      'E-commerce Development',
      'School & College Portals',
      'Custom Web Applications',
      'Landing Pages',
      'Redesign & UI/UX'
    ]
  },
  {
    heading: 'Digital Marketing',
    category: 'marketing',
    items: [
      'Social Media Management',
      'SEO & Google Business Profile',
      'Google Ads & Meta Ads',
      'Branding & Content Creation',
      'Lead Generation',
      'Conversion Optimization'
    ]
  },
  {
    heading: 'Maintenance & Support',
    category: 'support',
    items: [
      'Content & Feature Updates',
      'Bug Fixing',
      'Security & Monitoring',
      'Backup & Recovery',
      'Hosting & Domain Support',
      'Website Migration'
    ]
  }
];

const SERVICE_MENU_LINKS = [
  { label: 'All Services Overview', category: 'all' },
  { label: 'Mobile App Development', category: 'mobile' },
  { label: 'AI Chatbots & Intelligent Agents', category: 'ai' },
  { label: 'SEO & Digital Growth', category: 'seo' }
];

function DrawerLink({ href, isActive, onActivate, activeBg = '#2563eb', activeSoft = '#eff6ff', style, children }) {
  return (
    <a
      href={href}
      aria-current={isActive ? 'page' : undefined}
      onClick={(event) => {
        if (isPlainLeftClick(event)) {
          event.preventDefault();
          onActivate();
        }
      }}
      style={{
        ...style,
        padding: '0.75rem 1rem',
        borderRadius: '10px',
        textAlign: 'left',
        fontSize: '0.78rem',
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: '0.13em',
        background: isActive ? activeSoft : '#f8fafc',
        color: isActive ? activeBg : '#0b0f19',
        textDecoration: 'none',
        cursor: 'pointer'
      }}
    >
      {children}
    </a>
  );
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  onSelectServiceCategory, 
  onConsultationClick 
}) {
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDrawerClosing, setIsDrawerClosing] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navItems, setNavItems] = useState(DEFAULT_NAV_ITEMS);
  const [pageVisibility, setPageVisibility] = useState({});

  const dropdownRef = useRef(null);
  const companyDropdownRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const companyLeaveTimerRef = useRef(null);
  const drawerCloseTimerRef = useRef(null);

  useEffect(() => {
    api.getNavigation()
      .then(({ items, pages }) => {
        if (Array.isArray(items) && items.length) {
          setNavItems([...items].sort((a, b) => a.order - b.order));
        }
        if (Array.isArray(pages)) {
          setPageVisibility(Object.fromEntries(pages.map(page => [page.id, page.enabled])));
        }
      })
      .catch(() => {});
  }, []);

  // Dynamic scroll listener for transparent navbar effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowServicesDropdown(false);
      }
      if (companyDropdownRef.current && !companyDropdownRef.current.contains(event.target)) {
        setShowCompanyDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      if (companyLeaveTimerRef.current) clearTimeout(companyLeaveTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    if (companyLeaveTimerRef.current) clearTimeout(companyLeaveTimerRef.current);
    setShowCompanyDropdown(false);
    setShowServicesDropdown(true);
  };

  const handleMouseLeave = () => {
    leaveTimerRef.current = setTimeout(() => {
      setShowServicesDropdown(false);
    }, 150);
  };

  const handleServiceSelect = (categoryKey = 'all') => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    if (onSelectServiceCategory) onSelectServiceCategory(categoryKey);
    setActiveTab('services');
    setShowServicesDropdown(false);
  };

  const handleLogoClick = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  // Animated drawer close: play out-transition before unmounting
  const closeMobileMenu = () => {
    if (!isMobileMenuOpen) return;
    setIsDrawerClosing(true);
    drawerCloseTimerRef.current = setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsDrawerClosing(false);
    }, 200);
  };

  useEffect(() => () => {
    if (drawerCloseTimerRef.current) clearTimeout(drawerCloseTimerRef.current);
  }, []);

  // An overlay that only dismisses on a pointer click traps keyboard users.
  useEffect(() => {
    if (!isMobileMenuOpen && !showServicesDropdown && !showCompanyDropdown) return undefined;
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (isMobileMenuOpen) {
        closeMobileMenu();
      } else {
        setShowServicesDropdown(false);
        setShowCompanyDropdown(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobileMenuOpen, showServicesDropdown, showCompanyDropdown]);

  const isTransparent = activeTab === 'home' && !isScrolled;
  const navItem = (id) => navItems.find(item => item.id === id);
  const navEnabled = (id) => navItem(id)?.enabled !== false;
  const navOrder = (id) => navItem(id)?.order || 99;
  const pageEnabled = (id) => pageVisibility[id] !== false;
  const companyVisible = pageEnabled('about') || pageEnabled('projects') || pageEnabled('careers') || pageEnabled('training');

  return (
    <nav aria-label="Primary" className={isTransparent ? 'nav-over-hero' : undefined} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      width: '100%',
      zIndex: 500,
      background: isTransparent ? 'transparent' : 'rgba(255, 255, 255, 0.88)',
      backdropFilter: isTransparent ? 'none' : 'blur(16px)',
      WebkitBackdropFilter: isTransparent ? 'none' : 'blur(16px)',
      borderBottom: isTransparent ? 'none' : '1px solid rgba(226, 232, 240, 0.8)',
      boxShadow: isTransparent ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.05)',
      padding: '0.9rem 0',
      transition: 'background 0.3s ease, backdrop-filter 0.3s ease, border 0.3s ease, box-shadow 0.3s ease'
    }}>
      <div className="container navbar-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'nowrap', width: '100%', position: 'relative' }}>
        
        {/* Brand Logo Component — clicking returns to homepage & scrolls to Hero top */}
        <a
          href="/"
          aria-label="Velora Global — return to homepage"
          onClick={(event) => {
            if (isPlainLeftClick(event)) {
              event.preventDefault();
              handleLogoClick();
            }
          }}
          style={{ cursor: 'pointer', display: 'inline-flex' }}
        >
          <VeloraLogo width={44} height={44} textColor={isTransparent ? '#f4f8fb' : '#0b0f19'} />
        </a>

        {/* Standard Navigation Tabs (Desktop Only) */}
        <div className="desktop-nav">
          {navEnabled('home') && pageEnabled('home') && (
            <NavTab href="/" isActive={activeTab === 'home'} style={{ order: navOrder('home') }} onActivate={() => setActiveTab('home')}>
              Home
            </NavTab>
          )}

            {/* Services Tab - Global Enterprise Solutions */}
            {/* Static on purpose: the mega menu is a DOM child here, but resolves its box
                against .navbar-shell so it can span the full navbar width. */}
          {navEnabled('services') && pageEnabled('services') && (
            <div
              ref={dropdownRef}
              style={{ order: navOrder('services') }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <NavTab
                href={tabToPathMap.services}
                isActive={activeTab === 'services'}
                hasPopup
                expanded={showServicesDropdown}
                onActivate={() => {
                  setActiveTab('services');
                  setShowServicesDropdown(prev => !prev);
                }}
              >
                Services
                <ChevronIcon open={showServicesDropdown} />
              </NavTab>

              {/* Dropdown Menu */}
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                paddingTop: '0.4rem',
                zIndex: 600,
                opacity: showServicesDropdown ? 1 : 0,
                visibility: showServicesDropdown ? 'visible' : 'hidden',
                transform: showServicesDropdown ? 'translateY(0)' : 'translateY(-6px)',
                transition: 'opacity 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.2s',
                pointerEvents: showServicesDropdown ? 'auto' : 'none'
              }}>
                <div style={{
                  background: '#ffffff',
                  border: '1px solid #e4e8ef',
                  borderRadius: '10px',
                  padding: '1.15rem 1.25rem',
                  boxShadow: '0 16px 40px -18px rgba(11, 18, 32, 0.28)'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 0 }}>
                    {SERVICE_MENU_COLUMNS.map((column) => (
                      <div key={column.heading} style={{ padding: '0 1.25rem', borderRight: '1px solid #d9d2c5' }}>
                        <a
                          href={tabToPathMap.services}
                          onClick={(event) => {
                            if (isPlainLeftClick(event)) {
                              event.preventDefault();
                              handleServiceSelect(column.category);
                            }
                          }}
                          className="dropdown-menu-item"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.65rem',
                            fontWeight: '800',
                            color: '#171717',
                            padding: '0.1rem 0 0.75rem',
                            fontSize: '0.93rem'
                          }}
                        >
                          <ServiceIcon category={column.category} />
                          {column.heading}
                        </a>

                        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                          {column.items.map((item) => (
                            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.34rem 0', fontSize: '0.81rem', color: '#3f3f46', lineHeight: '1.35', whiteSpace: 'nowrap' }}>
                              <MenuArrow />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div style={{ padding: '1rem 1.25rem 1.1rem', marginLeft: '1rem' }}>
                      <span style={{ display: 'block', padding: '0 0 0.65rem', borderBottom: '2px solid #d9bd87', fontSize: '0.95rem', fontWeight: '800', color: '#171717' }}>
                        Explore More
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem', marginTop: '0.55rem' }}>
                        {SERVICE_MENU_LINKS.map((link) => (
                          <a
                            key={link.label}
                            href={tabToPathMap.services}
                            onClick={(event) => {
                              if (isPlainLeftClick(event)) {
                                event.preventDefault();
                                handleServiceSelect(link.category);
                              }
                            }}
                            className="dropdown-menu-item"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', padding: '0.35rem 0', color: '#3f3f46', fontSize: '0.81rem', whiteSpace: 'nowrap' }}
                          >
                            <ExploreIcon />
                            {link.label}
                            <span style={{ marginLeft: 'auto', color: '#c58a16', fontSize: '1rem' }}>→</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {navEnabled('company') && companyVisible && (
            <div
              ref={companyDropdownRef}
              style={{ position: 'relative', order: navOrder('company') }}
              onMouseEnter={() => {
                if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
                if (companyLeaveTimerRef.current) clearTimeout(companyLeaveTimerRef.current);
                setShowServicesDropdown(false);
                setShowCompanyDropdown(true);
              }}
              onMouseLeave={() => {
                companyLeaveTimerRef.current = setTimeout(() => {
                  setShowCompanyDropdown(false);
                }, 180);
              }}
              onFocusCapture={() => {
                if (companyLeaveTimerRef.current) clearTimeout(companyLeaveTimerRef.current);
                setShowCompanyDropdown(true);
              }}
            >
              <NavTab
                href={tabToPathMap.about}
                isActive={activeTab === 'about' || activeTab === 'careers'}
                hasPopup
                expanded={showCompanyDropdown}
                onActivate={() => setShowCompanyDropdown((previous) => !previous)}
              >
                Company
                <ChevronIcon open={showCompanyDropdown} />
              </NavTab>

              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '-0.75rem',
                  paddingTop: '0.4rem',
                  zIndex: 600,
                  opacity: showCompanyDropdown ? 1 : 0,
                  visibility: showCompanyDropdown ? 'visible' : 'hidden',
                  transform: showCompanyDropdown ? 'translateY(0)' : 'translateY(-6px)',
                  transition: 'opacity 0.2s ease, transform 0.2s ease, visibility 0.2s',
                  pointerEvents: showCompanyDropdown ? 'auto' : 'none'
                }}
              >
                <div
                  style={{
                    minWidth: '250px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    padding: '1rem 1.25rem 1.1rem',
                    background: '#ffffff',
                    border: '1px solid #e4e8ef',
                    borderRadius: '12px',
                    boxShadow: '0 16px 40px -18px rgba(11, 18, 32, 0.28)'
                  }}
                >
                  <span style={{
                    display: 'block',
                    padding: '0 0 0.65rem',
                    marginBottom: '0.25rem',
                    borderBottom: '2px solid #d9d2c5',
                    fontSize: '0.95rem',
                    fontWeight: '800',
                    color: '#171717'
                  }}>
                    Company
                  </span>
                  {pageEnabled('about') && (
                  <a
                    href={tabToPathMap.about}
                    className="dropdown-menu-item"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.4rem 0',
                      color: '#3f3f46',
                      fontSize: '0.84rem'
                    }}
                    onClick={(event) => {
                      if (isPlainLeftClick(event)) {
                        event.preventDefault();
                        setActiveTab('about');
                        setShowCompanyDropdown(false);
                      }
                    }}
                  >
                    <MenuArrow />
                    About Us
                  </a>
                  )}
                  {pageEnabled('projects') && (
                  <a
                    href={tabToPathMap.projects}
                    className="dropdown-menu-item"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.4rem 0',
                      color: '#3f3f46',
                      fontSize: '0.84rem'
                    }}
                    onClick={(event) => {
                      if (isPlainLeftClick(event)) {
                        event.preventDefault();
                        setActiveTab('projects');
                        setShowCompanyDropdown(false);
                      }
                    }}
                  >
                    <MenuArrow />
                    Projects
                  </a>
                  )}
                  {pageEnabled('careers') && (
                  <a
                    href={`${tabToPathMap.life}#careers`}
                    className="dropdown-menu-item"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.4rem 0',
                      color: '#3f3f46',
                      fontSize: '0.84rem'
                    }}
                    onClick={(event) => {
                      if (isPlainLeftClick(event)) {
                        event.preventDefault();
                        setActiveTab('life', false, '#careers');
                        setShowCompanyDropdown(false);
                      }
                    }}
                  >
                    <MenuArrow />
                    Careers
                  </a>
                  )}
                  {pageEnabled('training') && (
                  <a
                    href={tabToPathMap.training}
                    className="dropdown-menu-item"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.4rem 0',
                      color: '#3f3f46',
                      fontSize: '0.84rem'
                    }}
                    onClick={(event) => {
                      if (isPlainLeftClick(event)) {
                        event.preventDefault();
                        setActiveTab('training');
                        setShowCompanyDropdown(false);
                      }
                    }}
                  >
                    <MenuArrow />
                    Training Programs
                  </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {navEnabled('internships') && pageEnabled('internships') && (
            <NavTab
              href={tabToPathMap.internships}
              isActive={activeTab === 'internships'}
              style={{ order: navOrder('internships') }}
              onActivate={() => setActiveTab('internships')}
            >
              Explore Internships
            </NavTab>
          )}

          {navEnabled('life') && pageEnabled('life') && (
            <NavTab
              href={tabToPathMap.life}
              isActive={activeTab === 'life'}
              style={{ order: navOrder('life') }}
              onActivate={() => setActiveTab('life')}
            >
              Life at Velora Global
            </NavTab>
          )}

          </div>

        {/* Right Header Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {/* Direct Consultation / Discovery CTA Button (hidden on small phones) */}
          <button
            onClick={onConsultationClick}
            className="nav-cta"
            style={{
              background: 'linear-gradient(135deg, #ff5454 0%, #ff3b3b 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9999px',
              padding: '0.5rem clamp(0.7rem, 3.2vw, 1.35rem)',
              fontSize: 'clamp(0.72rem, 2.6vw, 0.88rem)',
              fontWeight: '800',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(255, 84, 84, 0.35)',
              transition: 'all 0.18s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 6px 18px rgba(255, 84, 84, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(255, 84, 84, 0.35)';
            }}
          >
            <span>1-on-1 Counseling</span>
            <ArrowIcon />
          </button>
          {/* Mobile & Tablet Hamburger Toggle Button (Shown on screens < 1024px) */}
          <button
            className="mobile-nav-toggle"
            onClick={() => {
              if (isMobileMenuOpen) {
                closeMobileMenu();
              } else {
                if (drawerCloseTimerRef.current) clearTimeout(drawerCloseTimerRef.current);
                setIsDrawerClosing(false);
                setIsMobileMenuOpen(true);
              }
            }}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '9999px',
              border: isTransparent ? '1px solid rgba(255, 255, 255, 0.24)' : '1px solid #cbd5e1',
              background: isTransparent ? 'rgba(255, 255, 255, 0.10)' : '#ffffff',
              color: isTransparent ? '#f4f8fb' : '#0b0f19',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile & Tablet Drop-Down Navigation Menu Drawer (anchored below the bar) */}
        {(isMobileMenuOpen || isDrawerClosing) && (
          <div
            id="mobile-nav-drawer"
            className="mobile-menu-drawer"
            style={{
              position: 'absolute',
              top: 'calc(100% + 1.7rem)',
              left: 0,
              right: 0,
              zIndex: 700,
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '1rem',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              maxHeight: 'calc(100vh - 110px)',
              overflowY: 'auto',
              animation: isDrawerClosing ? 'navbarDrawerOut 0.2s ease-in forwards' : 'navbarDrawerIn 0.24s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
          {navEnabled('home') && pageEnabled('home') && (
            <DrawerLink href="/" isActive={activeTab === 'home'} style={{ order: navOrder('home') }} onActivate={() => { setActiveTab('home'); closeMobileMenu(); }}>
              Home Overview
            </DrawerLink>
          )}

          {navEnabled('services') && pageEnabled('services') && (
            <DrawerLink href={tabToPathMap.services} isActive={activeTab === 'services'} style={{ order: navOrder('services') }} onActivate={() => { setActiveTab('services'); closeMobileMenu(); }}>
              Enterprise Services
            </DrawerLink>
          )}

          {navEnabled('company') && companyVisible && (
            <>
            <div style={{
              order: navOrder('company'),
              padding: '0.35rem 1rem 0.1rem',
              color: '#64748b',
              fontSize: '0.7rem',
              fontWeight: '700',
              letterSpacing: '0.13em',
              textTransform: 'uppercase'
            }}>
              Company
            </div>

            {pageEnabled('about') && (
            <DrawerLink
              href={tabToPathMap.about}
              isActive={activeTab === 'about'}
              onActivate={() => { setActiveTab('about'); closeMobileMenu(); }}
            >
              About Us
            </DrawerLink>
            )}

            {pageEnabled('projects') && (
            <DrawerLink
              href={tabToPathMap.projects}
              isActive={activeTab === 'projects'}
              onActivate={() => { setActiveTab('projects'); closeMobileMenu(); }}
            >
              Projects
            </DrawerLink>
            )}

            {pageEnabled('careers') && (
            <DrawerLink
              href={`${tabToPathMap.life}#careers`}
              isActive={activeTab === 'careers'}
              onActivate={() => { setActiveTab('life', false, '#careers'); closeMobileMenu(); }}
            >
              Careers
            </DrawerLink>
            )}

            {pageEnabled('training') && (
            <DrawerLink
              href={tabToPathMap.training}
              isActive={activeTab === 'training'}
              onActivate={() => { setActiveTab('training'); closeMobileMenu(); }}
            >
              Training Programs
            </DrawerLink>
            )}

            </>
          )}

          {navEnabled('internships') && pageEnabled('internships') && (
            <DrawerLink
              href={tabToPathMap.internships}
              isActive={activeTab === 'internships'}
              style={{ order: navOrder('internships') }}
              activeBg="#ff6b6b"
              activeSoft="#fff5f5"
              onActivate={() => { setActiveTab('internships'); closeMobileMenu(); }}
            >
              Explore Internships
            </DrawerLink>
          )}

          {navEnabled('life') && pageEnabled('life') && (
            <DrawerLink
              href={tabToPathMap.life}
              isActive={activeTab === 'life'}
              style={{ order: navOrder('life') }}
              onActivate={() => { setActiveTab('life'); closeMobileMenu(); }}
            >
              Life at Velora Global
            </DrawerLink>
          )}


            <button
              onClick={() => {
                closeMobileMenu();
                if (onConsultationClick) onConsultationClick();
              }}
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                textAlign: 'center',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #ff5454 0%, #ff3b3b 100%)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                marginTop: '0.5rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                boxShadow: '0 4px 14px rgba(255, 84, 84, 0.35)'
              }}
            >
              Book 1-on-1 Counseling
              <ArrowIcon size={14} />
            </button>
          </div>
        )}

      </div>
    </nav>
  );
}
