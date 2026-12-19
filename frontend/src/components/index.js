/**
 * Centralized components barrel export.
 * Provides unified access to layout, modal, feedback, and motion components.
 */

// Layout Components
export { default as Navbar } from './Navbar';
export { default as Footer } from './Footer';
export { default as VeloraLogo } from './VeloraLogo';

// Modals
export { default as CertificateModal } from './CertificateModal';
export { default as ClientInquiryModal } from './ClientInquiryModal';
export { default as CareerApplicationModal } from './CareerApplicationModal';
export { default as CollegeCollabPopup } from './CollegeCollabPopup';

// Feedback & Common UI
export { default as CookieBanner } from './CookieBanner';
export { default as NotificationToast } from './NotificationToast';
export { default as AnswerSection } from './AnswerSection';
export { default as SectionHead } from './SectionHead';
export { default as CtaBand } from './CtaBand';
export { default as PageFaq } from './PageFaq';
export { default as LegalSections } from './LegalSections';
export * from './UIStates';
export * from './Motion';
