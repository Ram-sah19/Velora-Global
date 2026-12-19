# Velora Global — Internship & Career Development Platform

> **Official Career Gateway delivering industry-aligned internship & training opportunities with purpose, precision, and verified credentials.** hm 


---

## Executive Summary

**Velora Global** is a modern MERN stack platform designed to empower students and early-career developers with practical project experience, executive mentorship, and official verified certifications across 10 specialized technology and design domains.

Founding Leadership:
- **Abhishek Sah** — Founder & CEO
- **Krishna Rouniyar** — Co-Founder & CTO
- **Rohit Sah** — Co-Founder & COO
- **Shivshankar Sah** — Contracts & Operations Director

- **Corporate Headquarters**: Balkumari, Ring Road, Kathmandu Valley, Bagmati Province, Nepal (44600)  
- **Helpline & WhatsApp**: +977 9714642988
- **Email Inquiries**: contact@velora-global.online | support@velora-global.online

---

## Dedicated Program Pages

### 1. Practical Internships Page (`/internships`)
- **Focus**: Real-world production project work, 5-criteria evaluation, and QR-verified certificate.
- **Duration Options**: 2 Weeks, 1 Month, 2 Months, 3 Months, 6 Months
- **Mentorship Levels** (one-time fee, enrolment confirmed once it is received): Basic NPR 500, Standard NPR 999, Advanced NPR 1,999

### 2. Training Programs Page (`/training`)
- **Focus**: Structured skill curriculum modules, hands-on lab projects, co-founder mentorship, and practical internship placement.
- **Duration Pricing Options**:
  - `1 Week`: **NPR 500**
  - `2 Weeks`: **NPR 700**
  - `3 Weeks`: **NPR 950**
  - `1 Month`: **NPR 1,200** *(Base)*
  - `2 Months`: **NPR 5,000**

---

## Modular Frontend Architecture (`frontend/src/`)

```text
src/
├── components/                  # Centralized shared UI components (barrel exported)
│   ├── Navbar.js                # Top Navigation Header with 1-on-1 Counseling CTA
│   ├── Footer.js                # Global Midnight Footer with Legal Modals
│   ├── VeloraLogo.js            # Monogram SVG Logo
│   ├── CertificateModal.js      # Public Verified Credential Modal
│   ├── UIStates.js              # ErrorBoundary, OfflineBanner, PageLoader
│   ├── Motion.js                # VeloraIntro Splash & PageTransition
│   └── index.js                 # Unified components barrel export
├── constants/                   # Centralized Application Constants
│   ├── links.js                 # Forms, Social, Support Links
│   ├── navigation.js            # Tab maps, per-page SEO titles & descriptions
│   └── index.js                 # Constants barrel export
├── pages/                       # Modular Feature Pages (index.js barrel per page)
│   ├── HomePage/                # Home Page Module
│   │   ├── HomePage.js          # Main Entry Component
│   │   ├── HeroSection.js       # Enterprise Positioning & Metrics
│   │   ├── ProductConceptsSection.js # Four concept builds in a plus grid
│   │   ├── GlobalFootprintSection.js # Interactive Hub Explorer
│   │   ├── FeaturesSection.js   # Engineering Standards & Production Rigor
│   │   ├── StudentJourneySection.js # 4-Step Student Path
│   │   ├── TestimonialsSection.js # Client & Intern Reviews
│   │   ├── FaqSection.js        # Frequently Asked Questions Accordion
│   │   ├── ContactSection.js    # Direct Consultation Inquiries
│   │   └── index.js
│   ├── ServicesPage/            # Enterprise IT Services Module
│   ├── TeamPage/                # Executive Leadership & Mentorship Module
│   ├── InternshipsPage/         # 10 Specialized Technology Tracks
│   ├── TrainingPage/            # Guided Skill Bootcamps & Live Capstones
│   ├── ClientWorkspacePage/     # Corporate Client Deliverables Portal
│   ├── AdminDashboardPage/      # Executive Administration Dashboard
│   └── index.js                 # Master pages barrel export
├── services/
│   └── api.js                   # Axios/Fetch API Client Service
├── App.js                       # Root Application Router & Session State
└── index.css                    # Design Tokens & Global Responsive Styles
```

---

## Technology Stack

| Layer | Technology Used |
| :--- | :--- |
| **Frontend** | React 19, Modular Pages Architecture, Vanilla CSS3 |
| **Backend** | Node.js, Express.js, MVC Pattern, CORS, Dotenv |
| **Database** | MongoDB Atlas (`velora_global` database), Mongoose ODM |
| **Branding** | Custom Velora SVG Monogram, Unsplash/Local Leadership Assets |

---

## Quick Start & Setup Guide

### 1. Install Dependencies
```bash
# Backend dependencies
cd backend && npm ci

# Frontend dependencies
cd ../frontend && npm ci
```

### 2. Configure Environment Variables
Verify your connection string in `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<YOUR_DB_USER>:<YOUR_DB_PASSWORD>@cluster0.7iotdng.mongodb.net/velora_global?retryWrites=true&w=majority
```

### 3. Seed MongoDB Atlas Database
```bash
cd backend
npm run seed
```

### 4. Start Backend Server
```bash
cd backend
npm run dev   # Development mode with auto-reload
# or npm start for production
```
*Backend server runs on `http://localhost:5000`.*

### 5. Start Frontend React Application
In a new terminal window:
```bash
cd frontend
npm start
```
*Frontend application launches at `http://localhost:3000`.*

## Releases and Production CI/CD

The application starts at version `1.0.0`. Every push to `main` runs the production
validation pipeline. After tests and the frontend build pass, GitHub Actions creates
the next patch version (`1.0.1`, `1.0.2`, and so on), commits it, creates a matching
Git tag, and calls the configured production deployment hook.

Create a repository environment named `production` and add the
`PRODUCTION_DEPLOY_HOOK_URL` secret. The hook should accept a `POST` request with
the release `version`, source `commit`, and `artifact` (`production-bundle.tar.gz`).
The artifact contains the built frontend and backend source for that release.

---

## License & Ownership

© 2026 **Velora Global**. All rights reserved.  
Founded by **Abhishek Sah** (Founder & CEO) • Co-Founded by **Krishna Rouniyar** (Co-Founder & CTO) & **Rohit Sah** (Co-Founder & COO).
