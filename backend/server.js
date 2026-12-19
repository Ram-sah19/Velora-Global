require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const fs = require('fs');
const path = require('path');
const { connectDB } = require('./db');

const userRoutes = require('./routes/userRoutes');
const programRoutes = require('./routes/programRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const taskRoutes = require('./routes/taskRoutes');
const evaluationRoutes = require('./routes/evaluationRoutes');
const certificateRoutes = require('./routes/certificateRoutes');
const statsRoutes = require('./routes/statsRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const navigationRoutes = require('./routes/navigationRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Render terminates the public connection and forwards requests with
// X-Forwarded-For. Trust its single proxy so rate limiting can identify clients.
app.set('trust proxy', 1);

// Ensure static public asset directories exist
const publicMediaDir = path.join(__dirname, '..', 'frontend', 'public', 'media');
if (!fs.existsSync(publicMediaDir)) {
  fs.mkdirSync(publicMediaDir, { recursive: true });
}




// ─── 1. SECURITY HTTP HEADERS (Helmet) ────────────────────────────────────────
// Removes X-Powered-By, sets X-Frame-Options, X-Content-Type-Options, HSTS, etc.
app.use(helmet({
  crossOriginEmbedderPolicy: false, // Allow avatar image embeds from dicebear
  contentSecurityPolicy: false      // CSP handled by Cloudflare on frontend
}));

// ─── 2. CORS — Dynamic & Production Domain Matching ─────────────────────────
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // Allow server-to-server and curl in dev

    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5000',
      'http://127.0.0.1:3000',
      'https://velora-global.online',
      'https://www.velora-global.online'
    ];

    const isAllowed =
      allowedOrigins.includes(origin) ||
      // Branch previews live at velora-global-<branch>.pages.dev. A bare
      // endsWith('.pages.dev') here would have let any Cloudflare project on any
      // account read credentialed responses, because credentials are enabled below.
      /^https:\/\/(velora-global(-[a-z0-9-]+)?|[a-z0-9-]+\.velora-global)\.pages\.dev$/.test(origin) ||
      (process.env.CLIENT_ORIGIN && origin === process.env.CLIENT_ORIGIN);

    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked: ${origin}`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie', 'X-Requested-With']
};
app.use(cors(corsOptions));

// ─── 2.1 AI AGENT DISCOVERY & MARKDOWN NEGOTIATION ────────────────────────────
const SITE_MARKDOWN = `# Velora Global — Tech Training, Internships & Software Development in Nepal

> Technology company based in Kathmandu, Nepal. We build custom web, mobile and AI software for clients, and run project-driven internships and instructor-led training programs. Founded 2026.

---

## Headquarters & Contact
- **Location**: Balkumari, Ring Road, Kathmandu Valley, Bagmati Province, Nepal (44600)
- **Email**: info@velora-global.online
- **Phone / WhatsApp**: +977 9714642988
- **Time zone**: Kathmandu, UTC+5:45

## Team
- **Abhishek Sah** — Founder & CEO
- **Krishna Rouniyar** — Co-Founder & CTO
- **Rohit Sah** — Co-Founder & COO
- **Shivshankar Sah** — Contracts & Operations Director
- **Ram Sah** — Website & Engineering

---

## Client Services
1. Web application development (MERN stack, REST and GraphQL APIs)
2. Cross-platform mobile apps on one React Native or Flutter codebase
3. AI chatbots and workflow automation (Python, LangChain, OpenAI and Gemini APIs)

Engagements run in four published steps: discovery meeting, written scope blueprint, agile sprints with live staging demos, then launch with full source code transfer and 30 days of post-launch support. Client work is quoted per project after the scoping meeting; there is no fixed rate card.

## Internship Tracks (13 domains)
Frontend Development, Backend Development, Full Stack Development, Mobile App Development, Artificial Intelligence & Machine Learning, Data Science, Cybersecurity, UI/UX Design, Cloud & DevOps, Software Testing, JavaScript, Java, Python

Five durations to choose from: 2 Weeks | 1 Month | 2 Months | 3 Months | 6 Months. Interns are assigned a real-world project brief and graded against five published criteria.

Three mentorship levels, each a one-time fee with different deliverables: Basic NPR 500 (resume review, introductory career guidance, group mentorship) | Standard NPR 999 (resume, LinkedIn, GitHub, and a defined one-to-one mentorship session) | Advanced NPR 1,999 (more extensive one-to-one mentorship, portfolio feedback, mock interview practice, and a personalized career action plan). The level sets the fee, not the duration. Enrolment is confirmed once the fee is received; the amount and payment instructions are sent after applying.

## Training Programs (14 programs, NPR 1,999 to NPR 11,999)
Frontend with React.js, Backend with Node.js, Full Stack with AI Integration, AI & Machine Learning Engineering, Deep Learning & Neural Networks, AI Tools & Prompt Engineering, JavaScript ES6+, Java with Spring Boot & Microservices, Python Automation & Scripting, MERN Stack, PERN Stack, UI/UX Product Design in Figma, Software Testing & QA Automation, Mobile App Engineering

Instructor-led: live sessions, step-by-step builds and a full codebase walkthrough, ending in a certificate with a verifiable ID.

## Applications
Applications are collected through Google Forms and reviewed by the leadership team.
- Internship: https://forms.gle/MEfqFcLcFaybJ2Dq5
- Training: https://forms.gle/a4zqUUQ3eCP6141a8
- 1-on-1 career counselling: https://forms.gle/WQtcGspuwXZtbUu5A

---

## AI Agent Endpoints
- **AI Catalog**: https://velora-global.online/.well-known/ai-catalog.json
- **Agent Skills Index**: https://velora-global.online/.well-known/agent-skills/index.json
- **API Catalog (RFC 9727)**: https://velora-global.online/.well-known/api-catalog
- **OpenAPI 3.0 Specification**: https://velora-global.online/openapi.json
- **Certificate Verification**: GET https://velora-global.online/api/certificates/verify/{certificateId} — returns the certificate ID, recipient name, certificate type, program, issue date, duration and issuing office on record.
`;

app.use((req, res, next) => {
  // Inject RFC 8288 / RFC 9727 Link headers on all responses
  res.setHeader(
    'Link',
    '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="ai-catalog", </.well-known/agent-skills/index.json>; rel="agent-skills", </openapi.json>; rel="service-desc"; type="application/openapi+json", </sitemap.xml>; rel="alternate"; type="application/xml"'
  );

  const accept = req.headers['accept'] || '';
  if (
    (accept.includes('text/markdown') || accept.includes('text/x-markdown')) &&
    !req.path.startsWith('/api') &&
    !req.path.includes('.well-known') &&
    !req.path.endsWith('.json') &&
    !req.path.endsWith('.md')
  ) {
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('x-markdown-tokens', '480');
    return res.send(SITE_MARKDOWN);
  }
  next();
});

// Serve public static agent discovery files from frontend/public if requested on backend
const publicDir = path.join(__dirname, '../frontend/public');
if (fs.existsSync(publicDir)) {
  app.use('/.well-known', express.static(path.join(publicDir, '.well-known')));
  app.use('/openapi.json', (req, res) => {
    res.setHeader('Content-Type', 'application/openapi+json; charset=utf-8');
    res.sendFile(path.join(publicDir, 'openapi.json'));
  });
}

// ─── 3. BODY SIZE LIMIT — Prevent large payload DoS ──────────────────────────
app.use(express.json({ limit: '10kb' }));

// ─── 4. NoSQL INJECTION SANITIZATION ─────────────────────────────────────────
// Strips $ and . from req.body, req.params, req.query to block MongoDB operator injection
app.use(mongoSanitize());

// ─── 5. RATE LIMITING — Login endpoint brute-force protection ─────────────────
const isDev = process.env.NODE_ENV !== 'production';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: isDev ? 500 : 20,     // 500 in dev, 20 in prod
  message: { error: 'Too many login attempts. Please wait 15 minutes and try again.' },
  standardHeaders: true,
  legacyHeaders: false
});

const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: isDev ? 100 : 5,       // 5 registrations per 15 min per IP in production
  message: { error: 'Too many registration attempts. Please wait 15 minutes and try again.' },
  standardHeaders: true,
  legacyHeaders: false
});

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: isDev ? 100 : 10,     // 10 inquiries per 15 min per IP in prod
  message: { error: 'Too many inquiry submissions. Please wait 15 minutes and try again.' },
  standardHeaders: true,
  legacyHeaders: false
});

// Apply rate limiters
app.use('/api/users/login', loginLimiter);
app.use('/api/users/register', registerLimiter);
app.use('/api/users/register-student', registerLimiter);
app.use('/api/users/register-client', registerLimiter);
app.use('/api/users/register-admin', loginLimiter);
app.use('/api/client-inquiries', inquiryLimiter);

// ─── 6. DATABASE CONNECTION ───────────────────────────────────────────────────
connectDB();

// ─── 7. HEALTH CHECK ─────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Velora Global Enterprise Server', timestamp: new Date() });
});

// ─── 7.1 HERO BACKGROUND ASSET SERVE ────────────────────────────────────────
app.get('/api/media/hero-bg', (req, res) => {
  const assetPath = path.join(__dirname, '../frontend/public/media/hero_mountain.png');
  if (fs.existsSync(assetPath)) {
    return res.sendFile(assetPath);
  }
  res.status(404).json({ error: 'Hero background asset not found' });
});

// ─── 8. ROUTES ────────────────────────────────────────────────────────────────
app.use('/api/users', userRoutes);
app.use('/api/programs', programRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/evaluations', evaluationRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/client-inquiries', inquiryRoutes);
app.use('/api/navigation', navigationRoutes);

// ─── 8.1 SERVE REACT FRONTEND PRODUCTION BUILD ──────────────────────────────
const frontendBuildPath = path.join(__dirname, '../frontend/build');
if (fs.existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendBuildPath, 'index.html'));
  });
}

// ─── 9. GLOBAL ERROR HANDLER ──────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Global Error:', err.message);
  if (err.message && err.message.startsWith('CORS blocked')) {
    return res.status(403).json({ error: 'CORS: Origin not allowed.' });
  }
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`🌐 Velora Global Backend Server running on port ${PORT}`);
  console.log(`🔒 Security: Helmet ✓ | Rate Limiting ✓ | NoSQL Sanitize ✓ | CORS Strict ✓`);
  // Presence only, never the values: this is the first line to read when a mail send fails.
  console.log(`📧 Mail: RESEND_API_KEY ${process.env.RESEND_API_KEY ? '✓' : '✗ MISSING'} | MAIL_FROM ${process.env.MAIL_FROM ? '✓' : '✗ MISSING'}`);

  // ─── 10. CRON HEARTBEAT — Self Keep-Alive Ping Every 14 Minutes ─────────────
  const https = require('https');
  const PING_INTERVAL = 14 * 60 * 1000; // 14 minutes in milliseconds
  setInterval(() => {
    https.get('https://velora-global.onrender.com/api/health', (res) => {
      console.log(`[CRON HEARTBEAT] Keep-alive ping sent to Render backend (Status: ${res.statusCode})`);
    }).on('error', (err) => {
      console.error('[CRON HEARTBEAT] Ping error:', err.message);
    });
  }, PING_INTERVAL);
});
