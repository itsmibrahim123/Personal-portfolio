/**
 * Portfolio Data & Controller
 * Sheikh Muhammad Ibrahim (itsmibrahim)
 * Co-Founder, Full-Stack Systems Architect & Strategic Engineer
 */

const venturesData = [
  {
    id: "cds",
    slug: "covenant-diligence-systems",
    name: "Covenant Diligence Systems (CDS)",
    badge: "Fintech / Legal-Tech Diligence Engine",
    role: "Co-Founder & Technical Squad Lead",
    timeline: "Feb 2026 – Present",
    tagline: "Asynchronous document parsing and compliance audit worker queues slashing diligence turnaround.",
    metrics: [
      { label: "Cycle Reduction", value: "-60%", detail: "Slashed diligence cycles from 14 days to <5.5 days" },
      { label: "Engineering Squad", value: "3 Devs", detail: "Managing technical sprint execution in a 5-person team" },
      { label: "Queue Throughput", value: "1.8k ops/s", detail: "Worker pool handling multi-page regulatory legal docs" },
      { label: "System Uptime", value: "99.95%", detail: "High-reliability decoupled ingest on AWS EC2/S3" }
    ],
    stack: ["Node.js", "Express", "React", "MongoDB", "AWS EC2", "AWS S3", "Redis Queue", "Docker"],
    architecturePipeline: [
      {
        step: 1,
        title: "Ingestion & Quarantine Buffer",
        description: "Encrypted multi-part legal doc upload streaming into AWS S3 bucket with instant cryptographic checksum verification (SHA-256) and malware pre-scan."
      },
      {
        step: 2,
        title: "Decoupled Task Brokerage",
        description: "Express gateway publishes ingestion events to BullMQ/Redis worker queues, isolating document parsing from user-facing HTTP request cycles."
      },
      {
        step: 3,
        title: "Heuristic Token Extraction",
        description: "Node.js worker pool executes asynchronous document OCR, covenant clause segmentation, and entity relationship mapping with memory-capped threads."
      },
      {
        step: 4,
        title: "Audit Ledger & Realtime Push",
        description: "Validated compliance findings committed to MongoDB with transactional guarantees; WebSockets notify diligence officers with sub-second feedback."
      }
    ],
    messyMiddle: {
      challenge: "Uncontrolled memory bloat and V8 garbage collection pauses when concurrent users uploaded 200+ page scanned corporate filings.",
      pivot: "Discarded in-memory stream buffers in favor of ephemeral disk chunking on NVMe backed volumes with sliding-window worker pools.",
      tradeOff: "Accepted a 45ms cold-start disk write latency penalty to eliminate 100% of out-of-memory container crashes under peak load.",
      lessons: "Decoupled architecture is only as robust as its failure backpressure mechanism. Always cap concurrency per worker process."
    }
  },
  {
    id: "counselbase",
    slug: "counselbase",
    name: "counselBase",
    badge: "Legal Operations & Counsel Workspace",
    role: "Co-Founder & Lead Systems Architect",
    timeline: "Co-Founded 2026",
    tagline: "Sub-120ms clause indexing, encrypted multi-tenant client rooms, and direct audit pipelines to CDS.",
    metrics: [
      { label: "Indexing Latency", value: "<120ms", detail: "Sub-120ms full-text and semantic clause retrieval" },
      { label: "Client Isolation", value: "100%", detail: "Row-level tenant security & zero cross-leakage" },
      { label: "Socket Sync", value: "<25ms", detail: "Real-time collaborative redlining via WebSockets" },
      { label: "Data Pipeline", value: "Zero Loss", detail: "Direct automated audit handoff into CDS ledger" }
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "WebSockets", "Prisma", "Tailwind CSS"],
    architecturePipeline: [
      {
        step: 1,
        title: "Multi-Tenant Room Gateway",
        description: "Next.js dynamic routing with cryptographically signed session tokens and tenant-keyed database schema routing via PostgreSQL RLS."
      },
      {
        step: 2,
        title: "Sub-120ms Semantic Clause Index",
        description: "Trigram inverted indexes combined with vector embeddings cached in memory for near-instant contract precedent lookups."
      },
      {
        step: 3,
        title: "WebSocket Redline Arbiter",
        description: "Node.js WebSocket cluster managing operational transformation and CRDTs for dispute-free concurrent legal draft redlines."
      },
      {
        step: 4,
        title: "CDS Cross-Venture Handshake",
        description: "Secure HMAC-signed webhook stream bridging approved contract milestones directly into Covenant Diligence Systems for automated audit."
      }
    ],
    messyMiddle: {
      challenge: "WebSocket connection thrashing and state de-synchronization during high-frequency mobile client network reconnects.",
      pivot: "Engineered an incremental sequence vector ledger that replays missing deltas upon client heartbeat resumption.",
      tradeOff: "Maintained a 10-minute ephemeral delta buffer in memory per document room, balancing RAM footprint against reconnection speed.",
      lessons: "Real-time collaboration requires optimistic client reconciliation paired with deterministic server-side authority."
    }
  },
  {
    id: "oat",
    slug: "oat-consultants",
    name: "OAT (OAT Consultants)",
    badge: "Enterprise Technical Advisory",
    role: "Co-Founder & Enterprise Solutions Architect",
    timeline: "Co-Founded 2025",
    tagline: "Modernizing legacy business processes into scalable enterprise ERP systems and resilient microservices.",
    metrics: [
      { label: "Legacy Modernization", value: "Enterprise", detail: "Transformed brittle monolithic workflows into Dockerized services" },
      { label: "Data Integrity", value: "ACID", detail: "Strict transactional consistency on high-volume MySQL clusters" },
      { label: "Service Response", value: "Sub-80ms", detail: "Optimized Spring Boot endpoints with tiered caching" },
      { label: "Operational ROI", value: "3.4x", detail: "Quantified reduction in operational overhead for client orgs" }
    ],
    stack: ["Spring Boot", "React", "Java", "Docker", "MySQL", "Hibernate", "REST APIs", "Linux"],
    architecturePipeline: [
      {
        step: 1,
        title: "Legacy Monolith Dissection",
        description: "Audit existing manual spreadsheets and legacy desktop software; map domain-driven entities into bounded contexts."
      },
      {
        step: 2,
        title: "Spring Boot Microservice Core",
        description: "Robust Java backend with Spring Data JPA, granular connection pooling (HikariCP), and validated REST endpoints."
      },
      {
        step: 3,
        title: "Containerized Deployment Mesh",
        description: "Multi-stage Docker builds orchestrating microservices, reverse proxies, and MySQL instances with health-check sidecars."
      },
      {
        step: 4,
        title: "High-Productivity React Portals",
        description: "Role-specific administrative dashboards featuring instantaneous data filtering, batch processing, and audit logs."
      }
    ],
    messyMiddle: {
      challenge: "Clients insisted on keeping custom Excel macros while expecting instantaneous real-time sync with centralized SQL databases.",
      pivot: "Built an intermediate bi-directional CSV/XLSX streaming parser with schema validation and rollback on any failed row validation.",
      tradeOff: "Opted for atomic batch transactions over immediate continuous sync, preventing partial data corruption at the expense of a 2-second ingestion lag.",
      lessons: "Client change-management is a technical constraint. Design systems that tolerate human workflow transitions."
    }
  }
];

const skillsData = [
  {
    category: "Frontend",
    name: "React 18 & Ecosystem",
    level: 95,
    tag: "Core Specialty",
    context: "Custom state machines, hooks, suspense architectures, reusable component design systems with Tailwind CSS."
  },
  {
    category: "Frontend",
    name: "Next.js & TypeScript",
    level: 90,
    tag: "Modern Web",
    context: "App router, SSR/SSG patterns, strictly typed API contracts, and responsive layout engineering."
  },
  {
    category: "Frontend",
    name: "Tailwind CSS & Design Systems",
    level: 95,
    tag: "UI Engineering",
    context: "High-contrast obsidian theme engineering, fluid micro-interactions, responsive grids, and design tokens."
  },
  {
    category: "Backend",
    name: "Node.js & Express.js",
    level: 96,
    tag: "Production Core",
    context: "High-concurrency RESTful APIs, asynchronous worker queues, middleware pipelines, and JWT/OAuth2 flows."
  },
  {
    category: "Backend",
    name: "Spring Boot & Enterprise Java",
    level: 84,
    tag: "Enterprise",
    context: "Domain-Driven Design, Spring Security, JPA/Hibernate, HikariCP tuning, and transactional integrity."
  },
  {
    category: "Backend",
    name: "MongoDB & PostgreSQL",
    level: 90,
    tag: "Data Layer",
    context: "Document modeling, ACID transactional boundary management, indexing strategies, and connection pooling."
  },
  {
    category: "AI & Systems",
    name: "Constraint Satisfaction Heuristics",
    level: 88,
    tag: "Algorithms",
    context: "Core solver logic behind ClassSync AI: backtracking search, forward checking, and constraint propagation."
  },
  {
    category: "AI & Systems",
    name: "LLM APIs & Automation Pipelines",
    level: 86,
    tag: "Applied AI",
    context: "Structured JSON schema enforcement, agentic tool invocation, and intelligent document parsing pipelines."
  },
  {
    category: "AI & Systems",
    name: "Docker, AWS & DevOps",
    level: 82,
    tag: "Infrastructure",
    context: "Multi-stage container builds, AWS EC2/S3 provisioning, reverse proxy configs, and production monitoring."
  },
  {
    category: "Gaming & Strategy",
    name: "Chess Tactical Lookahead",
    level: 92,
    tag: "Strategic Mindset",
    context: "Candidate-move pruning, multi-ply positional calculation, pattern recognition (Anastasia's Mate, Smothered Mate)."
  }
];

const chessData = {
  username: "itsmibrahim",
  platform: "Chess.com",
  currentStreak: "36+ Consecutive Days",
  strategicPhilosophy: "Multi-ply lookahead in chess directly mirrors fault-tolerant systems design: prune invalid branches early, anticipate black-swan edge cases, and maintain an unyielding tactical initiative.",
  featuredMatingMotif: {
    name: "Anastasia's Mate",
    setup: "White King on g1, Pawns on f2/g2, Knight on e7, Rook on h5; Black King on h8, Pawns on f7/g7.",
    tacticalKey: "The knight on e7 controls the critical escape squares g8 and g6, boxing the black king against the edge of the board. Rook sacrifices or checkmates on the open h-file deliver the decisive blow.",
    decisiveMove: "1. Rh7# (Checkmate)",
    systemsAnalogy: "Like a deadlocked distributed transaction where all rollback avenues are fenced off, the king has zero legal exit vectors."
  }
};

const experienceTimeline = [
  {
    period: "Feb 2026 – Present",
    company: "Covenant Diligence Systems (CDS)",
    role: "Co-Founder & Technical Squad Lead",
    location: "Lahore, Pakistan",
    type: "Venture",
    description: "Fintech/Legal-Tech diligence automation engine. Managing technical execution across 3 developers in a 5-person team; architected asynchronous document parsing and compliance audit worker queues that slashed diligence cycles by 60%.",
    stack: ["Node.js", "Express", "React", "MongoDB", "AWS"]
  },
  {
    period: "April 2026 – Present",
    company: "Beaconhouse National University (SCIT)",
    role: "Software Engineering Intern (ERP Development)",
    location: "Lahore, Pakistan",
    type: "Internship",
    description: "Architecting core CMS ERP modules for Final Year Project (FYP) milestone management, grading arbitrations, and a multi-tier Role-Based Access Control (RBAC) hierarchy.",
    stack: ["Enterprise ERP", "RBAC", "Node.js", "MySQL", "React"]
  },
  {
    period: "Co-Founded 2026",
    company: "counselBase",
    role: "Co-Founder & Systems Architect",
    location: "Lahore, Pakistan",
    type: "Venture",
    description: "Built sub-120ms clause indexing, encrypted multi-tenant client rooms, and direct audit pipelines connecting legal workflows to Covenant Diligence Systems.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"]
  },
  {
    period: "Co-Founded 2025",
    company: "OAT (OAT Consultants)",
    role: "Co-Founder & Technical Advisory",
    location: "Lahore, Pakistan",
    type: "Venture",
    description: "Enterprise technical consulting advisory. Modernizing legacy business processes into scalable ERP systems and containerized microservices.",
    stack: ["Spring Boot", "React", "Docker", "Java", "MySQL"]
  },
  {
    period: "Jan 2024 – Present",
    company: "Waseem Traders",
    role: "Import/Export Documentation Specialist",
    location: "Lahore, Pakistan",
    type: "Industry Operations",
    description: "Managing international customs compliance, cross-border tariff structures, shipping manifests, and automated logistics verification pipelines.",
    stack: ["Logistics Automation", "Regulatory Compliance", "Customs Systems"]
  },
  {
    period: "Jan 2023 – Present",
    company: "Fiverr",
    role: "Freelance Full-Stack Developer",
    location: "Remote",
    type: "Freelance",
    description: "Delivering bespoke, full-stack MERN web applications, automated web scrapers, and RESTful API integrations for international business clients.",
    stack: ["MongoDB", "Express", "React", "Node.js", "REST"]
  },
  {
    period: "Sept 2022 – June 2024",
    company: "GabaSoft",
    role: "Web Development Intern (React.js Focus)",
    location: "Lahore, Pakistan",
    type: "Internship",
    description: "Developed reusable React component libraries, integrated REST endpoints, and automated internal data entry tools using PHP and JavaScript.",
    stack: ["React.js", "JavaScript", "PHP", "HTML5/CSS3"]
  }
];

const appliedProjects = [
  {
    title: "ClassSync AI",
    badge: "Constraint Solver & Timetable Engine",
    role: "Lead Systems Architect & Developer",
    repo: "https://github.com/itsmibrahim123/ClassSync_AI",
    summary: "Automated academic timetable solver utilizing constraint-satisfaction heuristic algorithms to resolve complex multi-department room, faculty, and student clash matrices.",
    highlights: [
      "Zero-clash resolution across 100+ concurrent faculty schedules",
      "Backtracking algorithm with forward-checking and heuristic pruning",
      "Interactive export to Google Calendar and academic ERP systems"
    ],
    stack: ["Python", "JavaScript", "Algorithms", "React", "Node.js"]
  },
  {
    title: "StepPatterns",
    badge: "Gamified Fitness & UX Engineering",
    role: "UX Systems Engineer (FourSight)",
    summary: "Gamified physical activity tracker designed to permanently cure pedometer fatigue using 3D architectural floor-building unlocks, milestone progression, and streak loss-aversion psychology.",
    highlights: [
      "Psychology-driven streak retention system reducing app abandonment",
      "Procedural 3D floor unlock visualization based on verified step counts",
      "Low-power background GPS and pedometer telemetry aggregation"
    ],
    stack: ["React Native", "UX Engineering", "Behavioral Economics", "Node.js"]
  },
  {
    title: "SlushBox Collections / Joota.pk",
    badge: "Full-Stack E-Commerce Engine",
    role: "Full-Stack Developer",
    summary: "High-performance direct-to-consumer e-commerce portal featuring authenticated customer journeys, encrypted JWT session governance, dynamic cart state, and order tracking.",
    highlights: [
      "JWT-secured authentication with role-based administrative dashboards",
      "Sub-200ms catalog search and dynamic faceted filter index",
      "Resilient checkout order pipeline with transactional rollback safeguards"
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"]
  }
];

// Controller Handlers
exports.getVentures = (req, res) => {
  res.status(200).json({
    success: true,
    count: venturesData.length,
    timestamp: new Date().toISOString(),
    data: venturesData
  });
};

exports.getSkills = (req, res) => {
  const { category } = req.query;
  let filtered = skillsData;
  if (category && category !== "All") {
    filtered = skillsData.filter(s => s.category.toLowerCase() === category.toLowerCase());
  }
  res.status(200).json({
    success: true,
    total: filtered.length,
    timestamp: new Date().toISOString(),
    data: filtered
  });
};

exports.getChess = (req, res) => {
  res.status(200).json({
    success: true,
    timestamp: new Date().toISOString(),
    data: chessData
  });
};

exports.getProfile = (req, res) => {
  res.status(200).json({
    success: true,
    timestamp: new Date().toISOString(),
    profile: {
      name: "Sheikh Muhammad Ibrahim",
      handle: "itsmibrahim",
      title: "Co-Founder, Full-Stack Systems Architect & Strategic Engineer",
      education: [
        {
          institution: "Beaconhouse National University (SCIT)",
          degree: "B.A-CS (Software Engineering Specialization)",
          period: "2023 – 2027",
          location: "Lahore, Pakistan"
        },
        {
          institution: "Beaconhouse School System",
          degree: "A-Levels (Computer Science, Mathematics, Physics)",
          period: "Completed",
          location: "Lahore, Pakistan"
        }
      ],
      contact: {
        primaryEmail: "s.m.ibrahim998@gmail.com",
        secondaryEmail: "irajwali786@gmail.com",
        phone: "+92 (300) 041 8358",
        location: "Lahore, Pakistan",
        github: "https://github.com/itsmibrahim123",
        linkedin: "https://linkedin.com/in/itsmibrahim"
      },
      ventures: venturesData.map(v => ({ name: v.name, role: v.role, timeline: v.timeline })),
      timeline: experienceTimeline,
      projects: appliedProjects
    }
  });
};

exports.handleContact = (req, res) => {
  const { name, email, subject, message } = req.body || {};

  const errors = [];
  if (!name || name.trim().length < 2) errors.push("Valid name is required (minimum 2 characters).");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Valid email address is required.");
  if (!subject || subject.trim().length < 3) errors.push("Subject line is required (minimum 3 characters).");
  if (!message || message.trim().length < 10) errors.push("Message body must be at least 10 characters.");

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      timestamp: new Date().toISOString(),
      errors
    });
  }

  const ticketId = `SYS-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const mailtoLink = `mailto:s.m.ibrahim998@gmail.com?subject=${encodeURIComponent(`[Portfolio Contact: ${subject}] from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n[Reference Ticket: ${ticketId}]`)}`;

  return res.status(201).json({
    success: true,
    statusCode: 201,
    status: "CREATED",
    message: "Inquiry successfully received and routed to Ibrahim's priority queue.",
    ticketId,
    timestamp: new Date().toISOString(),
    receipt: {
      from: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      charCount: message.trim().length
    },
    routing: {
      recipient: "s.m.ibrahim998@gmail.com",
      backupRecipient: "irajwali786@gmail.com",
      directMailto: mailtoLink
    }
  });
};
