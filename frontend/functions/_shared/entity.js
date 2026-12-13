/**
 * Canonical organization identity, used to build the JSON-LD graph that the
 * edge injects into the served HTML of every route.
 *
 * CRA cannot import files that live outside src/, so the client copy of these
 * facts is src/constants/links.js + src/content/siteFacts.js. scripts/verify-
 * route-seo.mjs compares the two, because a schema property that no visitor
 * can see is a fabricated claim, not metadata.
 *
 * Only properties that match text actually rendered on the site are declared.
 * There is deliberately no postal address, geo coordinate, opening hours,
 * priceRange or paymentAccepted: none of them can be verified, and LocalBusiness
 * NAP data is read as a trust signal by search engines.
 */

const SITE = "https://velora-global.online";

export const ORG_ID = `${SITE}/#organization`;
export const WEB_ID = `${SITE}/#website`;

export const ORG = {
  name: "Velora Global",
  url: SITE,
  logo: `${SITE}/logo.png`,
  image: `${SITE}/og-image.png`,
  description:
    "Technology company headquartered in Bengaluru, India, with an engineering office in Kathmandu, Nepal, building software solutions for businesses and running project-based internships and practical tech training for students and working professionals.",
  email: "info@velora-global.online",
  telephone: "+977-9714642988",
  founded: "2026",
  sameAs: [
    "https://www.linkedin.com/company/veloraglo-bal/",
    "https://www.instagram.com/veloraglobal_/",
    "https://www.facebook.com/veloraglobal02"
  ]
};

/**
 * People the site publishes. Roles are copied from the /team page; the website
 * maintainer is credited on /about. Nobody here carries a title the site does
 * not show, and no profile URLs are asserted because none could be verified.
 */
export const PEOPLE = [
  { slug: "rambilas-sah", name: "Rambilas Sah", jobTitle: "Founder & CEO", listedOn: "/team" },
  { slug: "krishna-sah", name: "Krishna Sah", jobTitle: "Co-Founder & CTO", listedOn: "/team" },
  { slug: "rohit-sah", name: "Rohit Sah", jobTitle: "Co-Founder & COO", listedOn: "/team" },
  {
    slug: "shivshankar-sah",
    name: "Shivshankar Sah",
    jobTitle: "Contracts & Operations Director",
    listedOn: "/team"
  },
  {
    slug: "aayush-shrestha",
    name: "Aayush Shrestha",
    jobTitle: "Technical Programs Lead",
    listedOn: "/team"
  },
  {
    slug: "sunita-thapa",
    name: "Sunita Thapa",
    jobTitle: "University Relations & Placement Lead",
    listedOn: "/team"
  },
  { slug: "ram-sah", name: "Ram Sah", jobTitle: "Website & Engineering", listedOn: "/about" }
];

export function personId(slug) {
  return `${SITE}/#${slug}`;
}

/** The five criteria the evaluation endpoint stores — mirror of backend/models/Evaluation.js. */
export const GRADING_CRITERIA = [
  "Quality of Work",
  "Technical Skills",
  "Creativity",
  "Completion of Requirements",
  "Professional Approach"
];

/** FAQ answers rendered by the client, mirrored here for the schema layer. */
export const FAQS = {
  home: [
    {
      question: "What does Velora Global do?",
      answer:
        "Velora Global is a technology company headquartered in Bengaluru, India, with an engineering office in Kathmandu, Nepal. It builds custom web applications, cross-platform iOS and Android mobile apps and AI chatbot systems for business clients, and runs project-driven internships and guided training programs for students and working professionals."
    },
    {
      question: "Are Velora Global internship certificates verifiable?",
      answer:
        "Yes. Every certificate we issue carries a unique verification ID such as VG-2026-88491. Anyone, including an employer or a university, can check it on our public verification page at https://velora-global.online/verify/{certificateId} — the QR code printed on the certificate opens that page — which shows the recipient, type, program, issue date, duration and issuing office on record."
    },
    {
      question: "Who evaluates student project submissions?",
      answer:
        "Project deliverables and code repositories are reviewed by our founding team: Rambilas Sah (Founder & CEO), Krishna Sah (Co-Founder & CTO) and Rohit Sah (Co-Founder & COO). Each submission is scored against five published criteria and returned with written remarks."
    },
    {
      question: "What is the difference between the Internship and Training programs?",
      answer:
        "The Internship program is project-driven and task-oriented: you work on deliverables with mentor feedback and milestone reviews. The Guided Training program is lecture-led, with step-by-step development, full codebase walkthroughs and an option to continue into an internship track."
    },
    {
      question: "What are the 5 criteria used for project grading?",
      answer:
        `Evaluations assess ${GRADING_CRITERIA.join(', ')}. Candidates receive written feedback along with their final certificate record.`
    },
    {
      question: "Can I participate in the internship remotely?",
      answer:
        "Yes. Every internship and training track supports remote participation, with schedules designed for university students and working professionals."
    }
  ],
  services: [
    {
      question: "How does Velora Global price a custom software project?",
      answer:
        "Each service line on this page publishes an indicative NPR fee band for its usual scope. Anything beyond that — a larger enterprise platform, a complex native app, heavy AI usage — is quoted after a scoping meeting, when we put the plan in writing: system design, screen-by-screen wireframes, budget milestones and a delivery schedule, before any work begins."
    },
    {
      question: "What do software and marketing services cost in Nepal?",
      answer:
        "Every service line on this page publishes an indicative NPR band: custom web applications NPR 50,000–300,000+, mobile apps NPR 80,000–500,000+, AI chatbots and agents NPR 25,000–150,000+, SEO and website maintenance NPR 10,000–15,000 each, and digital marketing packages from NPR 8,000 a month. Work outside that usual scope is quoted after a scoping meeting, and ad spend is billed separately by Google or Meta."
    },
    {
      question: "Do we keep ownership of the source code?",
      answer:
        "Yes. At launch we deploy your system to your cloud servers, transfer full source code ownership, train your internal staff, and provide 30 days of dedicated post-launch support."
    },
    {
      question: "Can we meet the team in person?",
      answer:
        "Yes. Discovery meetings are held at our head office in Bengaluru or at our office in Balkumari, Kathmandu, or remotely over Google Meet or Zoom, with Founder Rambilas Sah and the delivery team."
    },
    {
      question: "Do we need to choose the technology or platforms?",
      answer:
        "No. You decide the outcomes — what the system must do, who will use it, and what it can cost — and we recommend how to build it, explaining the trade-offs in business terms: upfront cost, how easily the system can grow later, and how well it runs on the devices your customers already use."
    },
    {
      question: "Do you run marketing as well as building the site?",
      answer:
        "Yes. The Digital Marketing line covers social media management, SEO and Google Business Profile work, Google Ads and Meta Ads, branding and content, lead generation, and conversion optimization on the pages your traffic lands on. The monthly packages published on this page are indicative and the exact scope is agreed in writing before work begins. Ad budget is spent from your own Google or Meta account and billed by them, separately from our service fee; no ranking or sales result is guaranteed."
    }
  ],
  internships: [
    {
      question: "How long does a Velora Global internship run?",
      answer:
        "You choose the length: 2 weeks, 1 month, 2 months, 3 months or 6 months. Every track runs remotely with 1-to-1 mentorship."
    },
    {
      question: "What does Velora Global mentorship cost?",
      answer:
        "Three one-time fee levels: Basic NPR 500 (resume review, introductory career guidance and group mentorship), Standard NPR 999 (resume, LinkedIn, GitHub and a defined one-to-one mentorship session), and Advanced NPR 1,999 (more extensive one-to-one mentorship, portfolio feedback, mock interview practice and a personalized career action plan). Enrolment is confirmed once the fee is received; the amount and payment instructions are sent after you apply."
    },
    {
      question: "What is the internship fee for?",
      answer:
        "It covers the mentorship and assessment side of the program: 1-to-1 code reviews, milestone grading against the five published criteria, workspace access, evaluation time and infrastructure, and the certificate record issued once your deliverable passes review. It is not payment for a job, and no fee guarantees placement."
    },
    {
      question: "Who can apply for a technology internship?",
      answer:
        "Frontend, mobile, cybersecurity, UI/UX and software testing tracks are open to all levels. Backend, full stack, data science and cloud DevOps tracks expect intermediate knowledge, and the AI/ML track expects intermediate to advanced experience."
    },
    {
      question: "What do interns actually work on?",
      answer:
        "Interns are assigned to a real-world client project brief in their track and build deliverables rather than watch lectures: responsive interface components, RESTful endpoints with authentication, deployed full stack or cross-platform applications, trained models behind an inference API, vulnerability audits, or automated test suites, depending on the project."
    },
    {
      question: "Is the completion certificate real?",
      answer:
        "Yes. Each certificate carries a unique verification ID and opens a public verification page at https://velora-global.online/verify/{certificateId} showing the recipient, type, program, issue date, duration and issuing office on record."
    }
  ],
  training: [
    {
      question: "What do Velora Global training programs cost?",
      answer:
        "Program fees are printed on each program card and range from NPR 1,999 for the AI tools program up to NPR 11,999 for AI and machine learning engineering, with most single-stack programs such as JavaScript, Python, Java, frontend, deep learning, UI/UX and testing at NPR 2,999."
    },
    {
      question: "Which subjects can I be trained in?",
      answer:
        "Frontend with React, backend with Node.js, full stack with AI integration, artificial intelligence and machine learning, deep learning, AI tools and prompt engineering, JavaScript, Java with Spring Boot, Python, MERN, PERN, UI/UX design in Figma, mobile app engineering and software testing."
    },
    {
      question: "How do I join a training program?",
      answer:
        "Open the program card, review the technologies it covers, then select Apply. Applications are collected through one Google Form and our team follows up with the next steps from there."
    }
  ],
  about: [
    {
      question: "What kind of organization is Velora Global?",
      answer:
        "Velora Global is a technology company with its head office in Bengaluru, India and an engineering office in Kathmandu, Nepal. It has two sides: a software team that builds web, mobile and AI systems for business clients, and a training arm that runs project-driven internships and guided programs for students and working professionals."
    },
    {
      question: "Who runs Velora Global?",
      answer:
        "Rambilas Sah is the Founder and CEO. Krishna Sah is Co-Founder and CTO, Rohit Sah is Co-Founder and COO, and Shivshankar Sah leads contracts and operations. Program delivery is coordinated by the Technical Programs Lead and the University Relations Lead."
    },
    {
      question: "How do I contact Velora Global?",
      answer:
        "Email info@velora-global.online for general enquiries, call or message the number published in the site footer, or submit the project enquiry form on the services page. We work remotely and can also meet in person in Bengaluru or Kathmandu."
    }
  ]
};

/** Duration tiers shown in the internship details modal and the page header. */
export const INTERNSHIP_TIERS = [
  { duration: "2 Weeks" },
  { duration: "1 Month" },
  { duration: "2 Months" },
  { duration: "3 Months" },
  { duration: "6 Months" }
];

/** The three paid mentorship levels published on https://velora-global.online/internships. */
export const MENTORSHIP_LEVELS = [
  {
    name: "Basic",
    fee: "NPR 500",
    deliverables: "Resume review, introductory career guidance, and group mentorship."
  },
  {
    name: "Standard",
    fee: "NPR 999",
    deliverables: "Resume, LinkedIn, GitHub, and a defined one-to-one mentorship session.",
    popular: true
  },
  {
    name: "Advanced",
    fee: "NPR 1,999",
    deliverables:
      "More extensive one-to-one mentorship, portfolio feedback, mock interview practice, and a personalized career action plan."
  }
];

export const SERVICES_CATALOG = [
  {
    name: "Custom Web Application Development",
    serviceType: "Web Application Development",
    description:
      "Customer portals, booking platforms and business management systems built around your processes, with secure user accounts and easy-to-use dashboards."
  },
  {
    name: "Mobile App Development",
    serviceType: "Mobile Application Development",
    description:
      "Intuitive iOS and Android applications for customer-facing services and internal business tools, focused on usability and consistent performance."
  },
  {
    name: "AI Chatbots & Intelligent Agents",
    serviceType: "AI Chatbot Development",
    description:
      "Digital assistants that answer customer questions around the clock from your own documents, capture website enquiries, and take over repetitive internal tasks."
  },
  {
    name: "SEO & Digital Growth",
    serviceType: "SEO & Digital Marketing",
    description:
      "Search visibility work that starts with a written audit: page content and structure, keyword and competitor research, local search and Google Business Profile setup, page speed, and a closing report."
  },
  {
    name: "Digital Marketing",
    serviceType: "Digital Marketing",
    description:
      "Search, social and paid campaigns run together: social media management, Google Ads and Meta Ads, branding and content, lead generation, and conversion work on the pages your traffic lands on."
  },
  {
    name: "Website Maintenance & Support",
    serviceType: "Website Maintenance & Support",
    description:
      "Content and feature updates, bug fixing, security and uptime monitoring, backups, and hosting or migration support for systems already in production."
  }
];

/** Fee bands published on /services, keyed by the matching SERVICES_CATALOG name. */
export const SERVICE_PACKAGES = {
  "Custom Web Application Development": {
    label: "Project scope",
    feeLabel: "Indicative project fee",
    rows: [
      {
        name: "Business dashboards, customer portals, booking platforms, and management systems",
        fee: "NPR 50,000–300,000+"
      }
    ],
    note: "Larger enterprise platforms: custom quotation."
  },
  "Mobile App Development": {
    label: "Project scope",
    feeLabel: "Indicative project fee",
    rows: [
      {
        name: "Customer apps, ordering, bookings, profiles, and mobile business tools",
        fee: "NPR 80,000–500,000+"
      }
    ],
    note: "Complex apps and separate native iOS/Android builds: custom quotation."
  },
  "AI Chatbots & Intelligent Agents": {
    label: "Project scope",
    feeLabel: "Indicative project fee",
    rows: [
      {
        name: "Website chatbots, document-based answers, lead capture, and business automation",
        fee: "NPR 25,000–150,000+"
      }
    ],
    note: "AI usage, third-party integrations, and ongoing hosting may cost extra."
  },
  "SEO & Digital Growth": {
    label: "Search & Growth",
    feeLabel: "Indicative fee",
    rows: [{ fee: "NPR 10,000–15,000" }]
  },
  "Website Maintenance & Support": {
    label: "Ongoing support",
    feeLabel: "Indicative fee",
    rows: [{ fee: "NPR 10,000–15,000" }]
  },
  "Digital Marketing": {
    label: "Monthly packages",
    feeLabel: "Illustrative monthly fee",
    rows: [
      { name: "Social media management", fee: "NPR 8,000–15,000" },
      { name: "SEO services", fee: "NPR 10,000–20,000" },
      { name: "Social media + creative content", fee: "NPR 12,000–25,000" },
      { name: "Digital advertising management", fee: "NPR 8,000–20,000" },
      { name: "Website + digital marketing", fee: "NPR 25,000–60,000+" }
    ],
    note: "The final scope and monthly amount are agreed in writing before work begins."
  }
};

/** Track names shown on the internship program cards. */
export const INTERNSHIP_TRACKS = [
  "Frontend Development Internship",
  "Backend Development Internship",
  "Full Stack Development Internship",
  "Mobile App Development Internship",
  "Artificial Intelligence & Machine Learning Internship",
  "Data Science Internship",
  "Cybersecurity Internship",
  "UI/UX Design Internship",
  "Cloud & DevOps Internship",
  "Software Testing Internship",
  "JavaScript & Modern ES6+ Full Stack Internship",
  "Java Core, Spring Boot & Microservices Internship",
  "Python Programming, Scripting & Automation Internship"
];

/** The four engagement steps shown on https://velora-global.online/services. */
export const ENGAGEMENT_STEPS = [
  {
    name: "1-on-1 Discovery Meeting",
    text:
      "We meet in person at our Balkumari office or over Google Meet / Zoom to understand your business model, target audience and feature goals."
  },
  {
    name: "Tailored Scope Blueprint",
    text:
      "Our leadership team drafts the technical architecture, UI wireframe roadmap, budget milestones and delivery schedule."
  },
  {
    name: "Agile Sprints & Live Demos",
    text:
      "You get live staging previews and sprint updates with our engineering team, so your feedback shapes the product iteratively."
  },
  {
    name: "Launch, Training & Warranty",
    text:
      "We deploy your system to cloud servers, transfer full source code ownership, train your internal staff and provide 30 days of dedicated post-launch support."
  }
];

/** Program titles and fees shown on https://velora-global.online/training. */
export const TRAINING_PROGRAMS = [
  { title: "Frontend Development & Modern React.js Training", fee: "NPR 2,999" },
  { title: "Backend Development & Node.js API Training", fee: "NPR 3,999" },
  { title: "Full Stack Development with AI Integration Training", fee: "NPR 9,999" },
  { title: "AI & Machine Learning Engineering Training", fee: "NPR 11,999" },
  { title: "Deep Learning & Neural Networks Training", fee: "NPR 2,999" },
  { title: "AI Tools & Prompt Engineering Training", fee: "NPR 1,999" },
  { title: "JavaScript & Modern ES6+ Training", fee: "NPR 2,999" },
  { title: "Java Core, Spring Boot & Microservices Training", fee: "NPR 2,999" },
  { title: "Python Programming, Automation & Scripting Training", fee: "NPR 2,999" },
  { title: "MERN Stack Development Training", fee: "NPR 9,999" },
  { title: "PERN Stack Development Training", fee: "NPR 9,999" },
  { title: "UI/UX Product Design & Figma Training", fee: "NPR 2,999" },
  { title: "Software Testing & QA Automation Training", fee: "NPR 2,999" },
  { title: "Mobile App Engineering Training", fee: "NPR 3,999" }
];

function personNodes() {
  return PEOPLE.map((person) => ({
    "@type": "Person",
    "@id": personId(person.slug),
    "name": person.name,
    "jobTitle": person.jobTitle,
    "worksFor": { "@id": ORG_ID }
  }));
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    "name": ORG.name,
    "url": ORG.url,
    "logo": {
      "@type": "ImageObject",
      "@id": `${ORG_ID}-logo`,
      "url": ORG.logo,
      "width": 500,
      "height": 500
    },
    "image": ORG.image,
    "description": ORG.description,
    "email": ORG.email,
    "telephone": ORG.telephone,
    "foundingDate": ORG.founded,
    "sameAs": ORG.sameAs,
    "founder": [{ "@id": personId("rambilas-sah") }],
    "employee": personNodes().map((person) => ({ "@id": person["@id"] }))
  };
}

function webSiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEB_ID,
    "url": SITE,
    "name": ORG.name,
    "inLanguage": "en",
    "publisher": { "@id": ORG_ID }
  };
}

/*
 * WebSite carries no SearchAction: the internship search box filters the list
 * in the browser and never issues a GET request with a query term, so a search
 * target here would describe a URL that does not exist.
 */

function faqNode(canonical, key) {
  const faqs = FAQS[key];
  if (!faqs || !faqs.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

function webPageNode(seo) {
  const canonical = seo.canonical;
  return {
    "@type": seo.graph === "about" ? "AboutPage" : "WebPage",
    "@id": `${canonical}#webpage`,
    "url": canonical,
    "name": seo.title,
    "description": seo.description,
    "inLanguage": "en",
    "isPartOf": { "@id": WEB_ID },
    "about": { "@id": ORG_ID }
  };
}

function serviceNode(seo) {
  const canonical = seo.canonical;
  return {
    "@type": "Service",
    "@id": `${canonical}#service`,
    "name": "Enterprise Software Development Services",
    "serviceType": [
      "Web Application Development",
      "Mobile Application Development",
      "AI Chatbot Development",
      "SEO & Digital Marketing",
      "Website Maintenance & Support"
    ],
    "description":
      "Custom web applications, cross-platform mobile applications, AI chatbot systems, SEO and ongoing website maintenance, delivered through a four-step engagement: discovery meeting, scope blueprint, agile sprints with live demos, then launch with source code transfer and 30 days of post-launch support.",
    "provider": { "@id": ORG_ID },
    "url": canonical,
    "areaServed": "Remote and in-person from our head office in Bengaluru, India and our engineering office in Kathmandu, Nepal",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Software Development Services",
      "itemListElement": SERVICES_CATALOG.map((service, index) => ({
        "@type": "Offer",
        "position": index + 1,
        "itemOffered": {
          "@type": "Service",
          "@id": `${canonical}#service-${index + 1}`,
          "name": service.name,
          "serviceType": service.serviceType,
          "description": service.description,
          "provider": { "@id": ORG_ID }
        }
      }))
    }
  };
}

function internshipProgramNode(seo) {
  const canonical = seo.canonical;
  return {
    "@type": "EducationalOccupationalProgram",
    "@id": `${canonical}#program`,
    "name": "Practical Technology Internship",
    "programType": "Internship",
    "description":
      "Project-driven internship in which the intern builds real deliverables with mentor feedback, milestone reviews and grading against five published criteria, followed by a certificate with a unique verification ID.",
    "provider": { "@id": ORG_ID },
    "url": canonical,
    "educationalCredentialAwarded":
      "Velora Global internship completion certificate with a unique verification ID",
    "offers": MENTORSHIP_LEVELS.map((level) => ({
      "@type": "Offer",
      "name": `${level.name} mentorship`,
      "price": level.fee.replace(/[^0-9]/g, ""),
      "priceCurrency": "NPR",
      "description": `${level.fee}, one-time fee. ${level.deliverables}`
    })),
    "coursePrerequisites":
      "Varies by track: frontend, mobile, cybersecurity, UI/UX and testing accept all levels; backend, full stack, data science and cloud DevOps expect intermediate knowledge; AI/ML expects intermediate to advanced experience.",
    "teaches": INTERNSHIP_TRACKS.map((track) => ({
      "@type": "DefinedTerm",
      "name": track
    }))
  };
}

function trainingCourseNode(seo) {
  const canonical = seo.canonical;
  const fees = TRAINING_PROGRAMS.map((program) => Number(String(program.fee).replace(/[^0-9]/g, "")));
  return {
    "@type": "Course",
    "@id": `${canonical}#course`,
    "name": "Guided Technology Training",
    "description":
      "Hands-on training programs covering frontend, backend, full stack with AI, machine learning, deep learning, AI tools and prompt engineering, JavaScript, Java, Python, MERN, PERN, UI/UX, mobile and software testing.",
    "provider": { "@id": ORG_ID },
    "url": canonical,
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "Remote",
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": String(Math.min(...fees)),
        "highPrice": String(Math.max(...fees)),
        "priceCurrency": "NPR",
        "description":
          "Program fee is printed on each program card, from NPR 1,999 for the AI tools program to NPR 11,999 for AI and machine learning engineering."
      }
    }
  };
}

/**
 * Build the complete @graph for one route. `seo.graph` selects the page-specific
 * main entity, `seo.faq` selects the answers published as FAQPage.
 */
export function buildRouteGraph(seo) {
  if (!seo) return null;
  const canonical = seo.canonical;
  const graph = [organizationNode(), webSiteNode(), webPageNode(seo)];

  if (seo.graph === "service") graph.push(serviceNode(seo));
  if (seo.graph === "program") graph.push(internshipProgramNode(seo));
  if (seo.graph === "course") graph.push(trainingCourseNode(seo));

  if (seo.graph === "team" || seo.graph === "about") {
    graph.push(...personNodes());
  }

  const faq = faqNode(canonical, seo.faq);
  if (faq) graph.push(faq);

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Serialize a graph for safe embedding inside an inline <script> element. */
export function serializeGraph(graph) {
  return JSON.stringify(graph, null, 2).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, "");
}
