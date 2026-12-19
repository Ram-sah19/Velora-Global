/**
 * The project register both the home concepts band and /projects render.
 * `kind` separates delivered client work from a concept build so the two are
 * never grouped or described the same way by accident.
 */
export const PROJECTS = [
  {
    id: 1,
    kind: 'client',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=88',
    sector: 'Tourism & Travel',
    title: 'Chitwan National Park Tour Website',
    region: 'Chitwan, Nepal',
    tagline: 'A tour website for Chitwan National Park packages: trip pages with what is included, an itinerary breakdown, and an enquiry form that reaches the operator with the trip details attached.',
    metric: 'Package pages, itinerary content and enquiry capture',
    deliverables: [
      'Tour package pages carrying duration, inclusions and season guidance',
      'Itinerary breakdown per package: activities, transfers and stay',
      'Enquiry form that emails the operator with the dates and party size attached',
      'Photo gallery and park information pages written for first-time visitors',
      'Mobile-first build with lazy-loaded imagery and page-speed work'
    ]
  },
  {
    id: 2,
    kind: 'client',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=88',
    sector: 'Healthcare & Clinics',
    title: 'Smile Garden Clinic Website',
    region: 'Nepal',
    tagline: 'A clinic website built around the appointment: treatments explained in patient language, clinic hours and directions on every page, and an appointment request form the front desk monitors.',
    metric: 'Patient-facing service pages and appointment requests',
    deliverables: [
      'Treatment pages written for patients rather than clinical shorthand',
      'Appointment request form routed to the clinic inbox',
      'Clinic hours, directions and contact details repeated on every page',
      'Practitioner profiles and a clinic gallery',
      'Mobile-first build with page-speed work and clear contact calls to action'
    ]
  },
  {
    id: 3,
    kind: 'client',
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=88',
    sector: 'Education & Schools',
    title: 'Pioneer School Website',
    region: 'Nepal',
    tagline: 'A school website the school itself keeps current: admission enquiries, a notice board, class and faculty pages, and an admin area staff use without a developer.',
    metric: 'Admission enquiries and staff-updated notices',
    deliverables: [
      'Admission enquiry form that captures the grade and session applied for',
      'Notice board and event announcements staff publish themselves',
      'Class, curriculum and faculty profile pages',
      'Photo gallery of school activities and events',
      'Staff admin area for publishing updates without a developer'
    ]
  },
  {
    id: 4,
    kind: 'concept',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=88',
    sector: 'Enterprise Security & Cryptography',
    title: 'Velora Circle — End-to-End Encrypted Collaboration Suite',
    region: 'Enterprise & high-security deployments',
    tagline: 'End-to-end encrypted messaging, HD video conferencing, an encrypted file vault, and isolated enterprise workspaces, designed so content is unreadable in transit and at rest.',
    metric: 'End-to-end encryption, signaling and key management',
    deliverables: [
      'End-to-end cryptographic messaging with ephemeral chat destruction',
      'Encrypted multi-party HD video & audio conferencing with screen share',
      'Encrypted file transmission and credential vault',
      'Isolated enterprise team workspaces & role-partitioned channels',
      'Client-side key derivation with message content unreadable on the server'
    ],
    stack: ['WebRTC', 'AES-256 / RSA-4096', 'Node.js', 'React.js', 'Socket.io', 'PostgreSQL']
  },
  {
    id: 5,
    kind: 'concept',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=88',
    sector: 'Education & Global Consultancy',
    title: 'Overseas Education & Visa Advisory Platform',
    region: 'Australia, USA & Nepal',
    tagline: 'Multi-country consultancy portal connecting prospective students to university admissions across Australia, the USA, Canada and the UK, with a lead pipeline wired to the enquiry form.',
    metric: 'Eligibility screening, course directory and CRM hand-off',
    deliverables: [
      'Interactive multi-country visa eligibility assessment form',
      'Global university course directory with entry requirements filter',
      'Direct WhatsApp lead capture & instant CRM pipeline dispatch',
      'Mobile-first architecture with Core Web Vitals and SEO work',
      'Search engine optimisation and structured data for admissions pages'
    ],
    stack: ['React.js', 'Node.js', 'REST API', 'WhatsApp CRM', 'Cloudflare']
  },
  {
    id: 6,
    kind: 'concept',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=88',
    sector: 'Hospitality & Food Tech',
    title: 'Restaurant Digital QR Menu & Table Ordering System',
    region: 'Kathmandu Valley & Pokhara',
    tagline: 'Contactless zero-install digital menu allowing restaurant guests to scan table QR codes, browse live food & drink catalogs, and order in real-time.',
    metric: 'Table-scoped QR menus and live catalogue sync',
    deliverables: [
      'QR code per table that opens the menu in the browser, no app install',
      'Dynamic food & drink catalog with instant full-text search',
      'Dietary identification tags: Veg / Non-Veg / Vegan / Spiciness',
      'Merchant admin portal for real-time menu and pricing adjustments',
      'Offline-tolerant image caching for high-reliability peak traffic'
    ],
    stack: ['React 19', 'Node.js', 'Cloud Storage', 'QR Engine', 'Admin Console']
  },
  {
    id: 7,
    kind: 'concept',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=88',
    sector: 'Retail & E-Commerce',
    title: 'E-Commerce Brand Store & Direct Order System',
    region: 'Nepal nationwide delivery',
    tagline: 'High-speed modern online storefront replacing manual social media direct messages with an automated catalog, digital checkout, and live inventory sync.',
    metric: 'Catalogue, checkout and inventory sync',
    deliverables: [
      'Interactive visual product storefront with responsive media gallery',
      'One-click shopping cart & automated WhatsApp order dispatch routing',
      'Local digital payment integration (eSewa / Khalti / Cash on Delivery)',
      'Real-time inventory toggle and customer verification system',
      'Merchant order fulfillment and shipment dispatch dashboard'
    ],
    stack: ['MERN Stack', 'React.js', 'eSewa', 'Khalti', 'MongoDB Atlas']
  }
];

export const CONCEPTS = PROJECTS.filter((project) => project.kind === 'concept');
