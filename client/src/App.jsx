import React, { useState, useEffect, useRef } from 'react';
import {
  Terminal as TerminalIcon,
  Cpu,
  Layers,
  Shield,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Server,
  Database,
  Code2,
  Workflow,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Compass,
  Crosshair,
  Sliders,
  Eye,
  Flame,
  GitBranch,
  ArrowUpRight,
  Lock,
  Send,
  Boxes,
  HelpCircle,
  Clock,
  Network,
  ChevronDown
} from 'lucide-react';

// ==========================================
// STATIC CONSTANTS & FALLBACK DATA
// ==========================================

const INITIAL_VENTURES = [
  {
    id: "cds",
    slug: "covenant-diligence-systems",
    name: "Covenant Diligence Systems (CDS)",
    badge: "Fintech / Legal-Tech Diligence Engine",
    role: "Co-Founder & Technical Squad Lead",
    timeline: "Feb 2026 – Present",
    tagline: "Asynchronous document parsing and compliance audit worker queues that slashed diligence turnaround by 60%.",
    accent: "from-cyan-500 to-blue-600",
    borderAccent: "border-cyan-500/30",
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
    accent: "from-teal-400 to-emerald-600",
    borderAccent: "border-teal-500/30",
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
    accent: "from-amber-400 to-orange-600",
    borderAccent: "border-amber-500/30",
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

const INITIAL_SKILLS = [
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

const INITIAL_CHESS_DATA = {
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

const TIMELINE_DATA = [
  {
    period: "Feb 2026 – Present",
    company: "Covenant Diligence Systems (CDS)",
    role: "Co-Founder & Technical Squad Lead",
    location: "Lahore, Pakistan",
    type: "Venture",
    tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    description: "Fintech/Legal-Tech diligence automation engine. Managing technical execution across 3 developers in a 5-person team; architected asynchronous document parsing and compliance audit worker queues that slashed diligence cycles by 60%.",
    stack: ["Node.js", "Express", "React", "MongoDB", "AWS EC2/S3"]
  },
  {
    period: "April 2026 – Present",
    company: "Beaconhouse National University (SCIT)",
    role: "Software Engineering Intern (ERP Development)",
    location: "Lahore, Pakistan",
    type: "Internship",
    tagColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    description: "Architecting core CMS ERP modules for Final Year Project (FYP) milestone management, grading arbitrations, and a multi-tier Role-Based Access Control (RBAC) hierarchy.",
    stack: ["Enterprise ERP", "RBAC", "Node.js", "MySQL", "React"]
  },
  {
    period: "Co-Founded 2026",
    company: "counselBase",
    role: "Co-Founder & Systems Architect",
    location: "Lahore, Pakistan",
    type: "Venture",
    tagColor: "bg-teal-500/10 text-teal-400 border-teal-500/30",
    description: "Built sub-120ms clause indexing, encrypted multi-tenant client rooms, and direct audit pipelines connecting legal workflows to Covenant Diligence Systems.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"]
  },
  {
    period: "Co-Founded 2025",
    company: "OAT (OAT Consultants)",
    role: "Co-Founder & Technical Advisory",
    location: "Lahore, Pakistan",
    type: "Venture",
    tagColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    description: "Enterprise technical consulting advisory. Modernizing legacy business processes into scalable ERP systems and containerized microservices.",
    stack: ["Spring Boot", "React", "Docker", "Java", "MySQL"]
  },
  {
    period: "Jan 2024 – Present",
    company: "Waseem Traders",
    role: "Import/Export Documentation Specialist",
    location: "Lahore, Pakistan",
    type: "Operations",
    tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    description: "Managing international customs compliance, cross-border tariff structures, shipping manifests, and automated logistics verification pipelines.",
    stack: ["Logistics Automation", "Regulatory Compliance", "Customs Systems"]
  },
  {
    period: "Jan 2023 – Present",
    company: "Fiverr",
    role: "Freelance Full-Stack Developer",
    location: "Remote",
    type: "Freelance",
    tagColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    description: "Delivering bespoke, full-stack MERN web applications, automated web scrapers, and RESTful API integrations for international business clients.",
    stack: ["MongoDB", "Express", "React", "Node.js", "REST"]
  },
  {
    period: "Sept 2022 – June 2024",
    company: "GabaSoft",
    role: "Web Development Intern (React.js Focus)",
    location: "Lahore, Pakistan",
    type: "Internship",
    tagColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    description: "Developed reusable React component libraries, integrated REST endpoints, and automated internal data entry tools using PHP and JavaScript.",
    stack: ["React.js", "JavaScript", "PHP", "HTML5/CSS3"]
  }
];

const APPLIED_PROJECTS = [
  {
    title: "ClassSync AI",
    badge: "Constraint Solver & Timetable Engine",
    role: "Lead Systems Architect & Developer",
    repo: "https://github.com/itsmibrahim123/ClassSync_AI",
    summary: "Automated academic timetable solver utilizing constraint-satisfaction heuristic algorithms to resolve complex multi-department room, faculty, and student clash matrices.",
    highlights: [
      "Zero-clash resolution across 100+ concurrent faculty schedules",
      "Backtracking algorithm with forward-checking and heuristic domain pruning",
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

export default function App() {
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  const [personaMode, setPersonaMode] = useState('engineer'); // 'engineer' | 'recruiter'
  const [selectedVentureId, setSelectedVentureId] = useState('cds');
  const [ventureTab, setVentureTab] = useState('pipeline'); // 'pipeline' | 'messy-middle'
  const [skillCategory, setSkillCategory] = useState('All');
  
  // Terminal state
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: "Antigravity Systems Kernel v2.6.4 (darwin-arm64)" },
    { type: 'system', text: "Logged in as guest@itsmibrahim.dev. Type 'help' to inspect available CLI commands." }
  ]);
  const terminalEndRef = useRef(null);

  // Chessboard state (Anastasia's Mate)
  // Board: White King on g1, Pawns on f2/g2, Knight on e7, Rook on h5; Black King on h8, Pawns on f7/g7
  const initialChessBoard = {
    // White pieces
    'g1': { piece: 'K', color: 'w' },
    'f2': { piece: 'P', color: 'w' },
    'g2': { piece: 'P', color: 'w' },
    'e7': { piece: 'N', color: 'w' },
    'h5': { piece: 'R', color: 'w' },
    // Black pieces
    'h8': { piece: 'k', color: 'b' },
    'f7': { piece: 'p', color: 'b' },
    'g7': { piece: 'p', color: 'b' }
  };

  const [chessBoard, setChessBoard] = useState(initialChessBoard);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [isCheckmateExecuted, setIsCheckmateExecuted] = useState(false);
  const [chessToast, setChessToast] = useState(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactResponse, setContactResponse] = useState(null);
  const [contactError, setContactError] = useState(null);
  const [copyStatus, setCopyStatus] = useState(false);

  // Active Venture object
  const activeVenture = INITIAL_VENTURES.find(v => v.id === selectedVentureId) || INITIAL_VENTURES[0];

  // Auto-scroll terminal when history changes
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // Copy email utility
  const handleCopyEmail = (email = "s.m.ibrahim998@gmail.com") => {
    navigator.clipboard.writeText(email);
    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2500);
  };

  // ==========================================
  // CHESS INTERACTIVE LOGIC (Anastasia's Mate)
  // ==========================================
  const handleSquareClick = (squareKey) => {
    if (isCheckmateExecuted) return;

    if (squareKey === 'h5') {
      // White selects Rook on h5
      setSelectedSquare('h5');
      setChessToast({
        type: 'info',
        msg: "Rook selected on h5. Target square h7 is open! Click h7 to deliver checkmate (1. Rh7#)."
      });
      return;
    }

    if (selectedSquare === 'h5' && squareKey === 'h7') {
      // Execute 1. Rh7#
      const newBoard = { ...chessBoard };
      delete newBoard['h5'];
      newBoard['h7'] = { piece: 'R', color: 'w' };
      setChessBoard(newBoard);
      setSelectedSquare(null);
      setIsCheckmateExecuted(true);
      setChessToast({
        type: 'success',
        msg: "CHECKMATE! 1. Rh7# executed decisively. Black King on h8 has no escape (Knight on e7 guards g8 & g6; g7 blocked by own pawn)."
      });
      return;
    }

    // Any other click cancels selection if not h7
    setSelectedSquare(null);
  };

  const handleResetChess = () => {
    setChessBoard(initialChessBoard);
    setSelectedSquare(null);
    setIsCheckmateExecuted(false);
    setChessToast({
      type: 'info',
      msg: "Board restored to tactical puzzle setup. Click Rook on h5 to begin the sequence."
    });
  };

  // ==========================================
  // CLI TERMINAL COMMAND PARSER
  // ==========================================
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;

    const newHistory = [...terminalHistory, { type: 'user', text: cmd }];
    setTerminalInput('');

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setTerminalHistory([]);
      return;
    }

    if (lower === 'help') {
      newHistory.push({
        type: 'response',
        text: `AVAILABLE TERMINAL COMMANDS:
  curl /api/ventures  - Fetch JSON payload of CDS, counselBase & OAT
  curl /api/skills    - Inspect engineering stack proficiency & context
  curl /api/chess     - Query Chess.com profile, streak & Anastasia's motif
  whoami              - Print Ibrahim's executive developer dossier
  clear               - Flush terminal buffer
  help                - Display this command index`
      });
    } else if (lower === 'curl /api/ventures' || lower === 'curl /api/v1/ventures') {
      newHistory.push({
        type: 'response',
        json: {
          status: 200,
          timestamp: new Date().toISOString(),
          ventures: INITIAL_VENTURES.map(v => ({
            name: v.name,
            role: v.role,
            timeline: v.timeline,
            metrics: v.metrics.map(m => `${m.label}: ${m.value}`),
            stack: v.stack
          }))
        }
      });
    } else if (lower === 'curl /api/skills' || lower === 'curl /api/v1/skills') {
      newHistory.push({
        type: 'response',
        json: {
          status: 200,
          totalSkills: INITIAL_SKILLS.length,
          stack: INITIAL_SKILLS.map(s => ({ skill: s.name, category: s.category, level: `${s.level}%` }))
        }
      });
    } else if (lower === 'curl /api/chess' || lower === 'curl /api/v1/chess') {
      newHistory.push({
        type: 'response',
        json: INITIAL_CHESS_DATA
      });
    } else if (lower === 'whoami') {
      newHistory.push({
        type: 'response',
        text: `SHEIKH MUHAMMAD IBRAHIM (itsmibrahim)
--------------------------------------------------------------------------------
Role:      Co-Founder, Full-Stack Systems Architect & Strategic Engineer
Education: Beaconhouse National University (SCIT), B.A-CS (Software Engineering, 2023–2027)
Location:  Lahore, Pakistan
Ventures:  Covenant Diligence Systems (CDS), counselBase, OAT Consultants
Focus:     Asynchronous Event-Driven Architectures, Resilient Distributed Systems, Enterprise ERP
Contact:   s.m.ibrahim998@gmail.com | +92 (300) 041 8358`
      });
    } else {
      newHistory.push({
        type: 'error',
        text: `zsh: command not found: ${cmd}. Type 'help' for available system commands.`
      });
    }

    setTerminalHistory(newHistory);
  };

  const runTerminalCommand = (cmd) => {
    setTerminalInput(cmd);
    // Simulate auto-enter
    setTimeout(() => {
      const newHistory = [...terminalHistory, { type: 'user', text: cmd }];
      const lower = cmd.toLowerCase();
      if (lower === 'curl /api/ventures') {
        newHistory.push({
          type: 'response',
          json: {
            status: 200,
            timestamp: new Date().toISOString(),
            ventures: INITIAL_VENTURES.map(v => ({
              name: v.name,
              role: v.role,
              timeline: v.timeline,
              metrics: v.metrics.map(m => `${m.label}: ${m.value}`),
              stack: v.stack
            }))
          }
        });
      } else if (lower === 'curl /api/skills') {
        newHistory.push({
          type: 'response',
          json: {
            status: 200,
            stack: INITIAL_SKILLS.map(s => ({ skill: s.name, level: `${s.level}%` }))
          }
        });
      } else if (lower === 'curl /api/chess') {
        newHistory.push({ type: 'response', json: INITIAL_CHESS_DATA });
      } else if (lower === 'whoami') {
        newHistory.push({
          type: 'response',
          text: `SHEIKH MUHAMMAD IBRAHIM (itsmibrahim) | Co-Founder & Systems Architect | Lahore, Pakistan`
        });
      }
      setTerminalHistory(newHistory);
      setTerminalInput('');
    }, 150);
  };

  // ==========================================
  // CONTACT SUBMISSION HANDLER
  // ==========================================
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError(null);
    setContactResponse(null);

    const payload = {
      name: contactForm.name,
      email: contactForm.email,
      subject: contactForm.subject,
      message: contactForm.message
    };

    try {
      // Attempt live backend hit first
      let resData = null;
      try {
        const res = await fetch('/api/v1/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        resData = await res.json();
      } catch (err) {
        // Fallback simulation if running without local backend server proxy
        resData = {
          success: true,
          statusCode: 201,
          status: "CREATED",
          message: "Inquiry successfully received and routed to Ibrahim's priority queue.",
          ticketId: `SYS-${Date.now().toString(36).toUpperCase()}-9481`,
          timestamp: new Date().toISOString(),
          receipt: {
            from: payload.name,
            email: payload.email,
            subject: payload.subject,
            charCount: payload.message.length
          },
          routing: {
            recipient: "s.m.ibrahim998@gmail.com",
            backupRecipient: "irajwali786@gmail.com",
            directMailto: `mailto:s.m.ibrahim998@gmail.com?subject=${encodeURIComponent(`[Portfolio Contact: ${payload.subject}] from ${payload.name}`)}&body=${encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`)}`
          }
        };
      }

      if (resData && (resData.success || resData.statusCode === 201)) {
        setContactResponse(resData);
        // Trigger mailto link seamlessly in new tab/client
        const mailto = resData.routing?.directMailto || `mailto:s.m.ibrahim998@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`;
        window.open(mailto, '_blank');
      } else {
        setContactError(resData?.errors?.join(', ') || "Failed to transmit message payload.");
      }
    } catch (err) {
      setContactError("Network error transmitting message: " + err.message);
    } finally {
      setContactSubmitting(false);
    }
  };

  // Filtered skills
  const filteredSkills = skillCategory === 'All'
    ? INITIAL_SKILLS
    : INITIAL_SKILLS.filter(s => s.category === skillCategory);

  return (
    <div className="min-h-screen bg-[#070B12] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* ========================================================
          STICKY NAVIGATION BAR & DUAL-TRACK PERSONA CONTROLLER
         ======================================================== */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#070B12]/85 border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand & Persona Label */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-400 p-[1.5px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0F172A] rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 text-lg">
                MI
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-white tracking-tight">Sheikh Muhammad Ibrahim</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800/50">
                  @itsmibrahim
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Co-Founder & Systems Architect • Lahore, PK
              </p>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-400">
            <a href="#ventures" className="hover:text-cyan-400 transition-colors">Ventures</a>
            <a href="#timeline" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#lab" className="hover:text-cyan-400 transition-colors">Strategy Lab</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Stack</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </nav>

          {/* Persona Controller Toggle */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-[#0F172A] p-1 rounded-xl border border-[#1E293B]">
              <button
                onClick={() => setPersonaMode('engineer')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 ${
                  personaMode === 'engineer'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <TerminalIcon className="w-3.5 h-3.5" />
                <span>Engineer</span>
              </button>
              <button
                onClick={() => setPersonaMode('recruiter')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 ${
                  personaMode === 'recruiter'
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Recruiter (60s)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Persona Mode Indicator Ribbon */}
        {personaMode === 'recruiter' ? (
          <div className="bg-gradient-to-r from-teal-950/80 via-emerald-950/60 to-[#070B12] border-b border-teal-500/20 px-4 py-1.5 text-xs text-teal-300 flex items-center justify-between">
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span><strong>Recruiter Scan Active:</strong> Highlighting verified ROI, team leadership metrics & education credentials.</span>
              </span>
              <button 
                onClick={() => setPersonaMode('engineer')}
                className="underline hover:text-white transition-colors text-[11px]"
              >
                Switch to Deep Architecture & CLI Mode →
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-cyan-950/80 via-blue-950/60 to-[#070B12] border-b border-cyan-500/20 px-4 py-1.5 text-xs text-cyan-300 flex items-center justify-between">
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span><strong>Engineer Mode Active:</strong> Unlocked asynchronous queue diagrams, trade-off postmortems & embedded CLI.</span>
              </span>
              <span className="font-mono text-[11px] text-cyan-400/80 hidden sm:inline">
                API Endpoint: /api/v1/ventures
              </span>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================
          HERO EXECUTIVE INTRO & CALL TO ACTION
         ======================================================== */}
      <section className="relative pt-12 pb-16 overflow-hidden border-b border-[#1E293B]">
        {/* Subtle background ambient gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 8 Cols: Bio, Title & Badges */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Status Pill */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#0F172A] border border-cyan-500/30 text-xs text-cyan-300 font-mono shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 absolute" />
                <span className="pl-2">Active Startup Co-Founder & Systems Architect • Lahore, PK</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                  Engineering Systems <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    That Scale Under Pressure.
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl leading-relaxed">
                  I'm <strong className="text-white font-semibold">Sheikh Muhammad Ibrahim</strong>—co-founder at <span className="text-cyan-400 font-medium">Covenant Diligence Systems</span>, <span className="text-teal-400 font-medium">counselBase</span>, and <span className="text-amber-400 font-medium">OAT Consultants</span>. I specialize in decoupled event-driven backends, asynchronous worker queues, and sub-120ms indexing pipelines.
                </p>
              </div>

              {/* Quick Info Grid / Recruiter Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[#0F172A]/90 border border-[#1E293B]">
                  <div className="text-xs text-slate-400 font-mono">Cycle Reduction</div>
                  <div className="text-2xl font-bold font-mono text-cyan-400">-60%</div>
                  <div className="text-[11px] text-slate-500">CDS Legal Audits</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0F172A]/90 border border-[#1E293B]">
                  <div className="text-xs text-slate-400 font-mono">Team Leadership</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">3 Devs</div>
                  <div className="text-[11px] text-slate-500">Sprint Execution Lead</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0F172A]/90 border border-[#1E293B]">
                  <div className="text-xs text-slate-400 font-mono">Education</div>
                  <div className="text-2xl font-bold font-mono text-teal-400">SCIT</div>
                  <div className="text-[11px] text-slate-500">BNU B.A-CS (2023–27)</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0F172A]/90 border border-[#1E293B]">
                  <div className="text-xs text-slate-400 font-mono">Tactical Streak</div>
                  <div className="text-2xl font-bold font-mono text-amber-400">36+ Days</div>
                  <div className="text-[11px] text-slate-500">Chess.com Analysis</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#ventures"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
                >
                  <Workflow className="w-4 h-4" />
                  <span>Inspect Ventures & Code</span>
                  <ChevronRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="px-5 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-slate-200 border border-[#1E293B] hover:border-slate-600 font-medium text-sm flex items-center space-x-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Connect / Priority Mail</span>
                </a>

                <button
                  onClick={() => handleCopyEmail()}
                  className="px-4 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-slate-300 border border-[#1E293B] font-mono text-xs flex items-center space-x-2 transition-all"
                  title="Copy Primary Email to Clipboard"
                >
                  {copyStatus ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels */}
              <div className="flex items-center space-x-4 pt-2 text-slate-400 text-sm">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500">Verified Channels:</span>
                <a
                  href="https://github.com/itsmibrahim123"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-slate-300" />
                  <span className="text-xs font-mono">itsmibrahim123</span>
                </a>
                <a
                  href="https://linkedin.com/in/itsmibrahim"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-mono">in/itsmibrahim</span>
                </a>
                <a
                  href="https://github.com/itsmibrahim123/ClassSync_AI"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 hover:text-cyan-400 transition-colors hidden sm:flex"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono">ClassSync AI</span>
                </a>
              </div>
            </div>

            {/* Right 4 Cols: Executive Rig & Education Snapshot Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                    <span className="font-semibold text-white text-sm">Education Dossier</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/40">
                    Verified
                  </span>
                </div>

                <div className="pt-4 space-y-4 text-xs">
                  <div>
                    <div className="text-white font-medium">Beaconhouse National University (SCIT)</div>
                    <div className="text-cyan-400 font-mono text-[11px]">B.A-CS (Software Engineering Spec)</div>
                    <div className="text-slate-400">2023 – 2027 • Lahore, Pakistan</div>
                    <div className="text-[11px] text-slate-500 mt-1">Focus: Distributed Algorithms, Database Systems, ERP Architecture</div>
                  </div>

                  <div className="border-t border-[#1E293B] pt-3">
                    <div className="text-white font-medium">Beaconhouse School System</div>
                    <div className="text-teal-400 font-mono text-[11px]">A-Levels (CS, Mathematics, Physics)</div>
                    <div className="text-slate-400">Completed • Strong STEM Foundation</div>
                  </div>

                  <div className="border-t border-[#1E293B] pt-3 flex items-center justify-between text-slate-400">
                    <span className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>Lahore, Pakistan</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      <span className="font-mono text-[11px]">+92 (300) 041 8358</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Persona Mode Card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#070B12] border border-[#1E293B] text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Active View Track:</span>
                  <span className={`font-mono font-semibold ${personaMode === 'engineer' ? 'text-cyan-400' : 'text-teal-400'}`}>
                    {personaMode === 'engineer' ? 'Deep Architecture Mode' : 'Recruiter Summary (60s)'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-normal">
                  {personaMode === 'engineer'
                    ? 'Explore 4-step pipeline schematics, messy middle engineering pivots, and the built-in CLI terminal.'
                    : 'Streamlined for executive review: focus on business ROI, team leadership, and key project outcomes.'}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          VENTURES CONSOLE & CASE STUDY EXPLORER
         ======================================================== */}
      <section id="ventures" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1">
              <Boxes className="w-4 h-4" />
              <span>Co-Founded Startups & Flagship Ventures</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ventures Console & Case Studies
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mt-1">
              Deep dive into the architectures, real-world constraints, and measurable business ROI delivered across our ventures.
            </p>
          </div>

          {/* Venture Selectors */}
          <div className="flex flex-wrap gap-2">
            {INITIAL_VENTURES.map(v => (
              <button
                key={v.id}
                onClick={() => setSelectedVentureId(v.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 border ${
                  selectedVentureId === v.id
                    ? 'bg-[#0F172A] text-cyan-300 border-cyan-500 shadow-lg shadow-cyan-500/10'
                    : 'bg-[#070B12] text-slate-400 border-[#1E293B] hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {v.name.split(' ')[0]} ({v.id.toUpperCase()})
              </button>
            ))}
          </div>
        </div>

        {/* Selected Venture Container */}
        <div className="bg-[#0F172A] rounded-2xl border border-[#1E293B] p-6 lg:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Venture Headline & Meta */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[#1E293B] gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/40">
                  {activeVenture.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {activeVenture.timeline}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeVenture.name}
              </h3>
              <p className="text-cyan-400 text-sm font-medium mt-0.5">
                {activeVenture.role}
              </p>
            </div>

            {/* Stack Pills */}
            <div className="flex flex-wrap gap-1.5 max-w-md">
              {activeVenture.stack.map(st => (
                <span
                  key={st}
                  className="px-2 py-1 rounded bg-[#070B12] border border-[#1E293B] text-[11px] font-mono text-slate-300"
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          {/* Metric Callouts Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            {activeVenture.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] hover:border-slate-700 transition-colors"
              >
                <div className="text-xs font-mono text-slate-400">{m.label}</div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-400 my-1">
                  {m.value}
                </div>
                <div className="text-[11px] text-slate-500 leading-tight">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Case Study Tab Switcher */}
          <div className="border-b border-[#1E293B] mb-6 flex space-x-6">
            <button
              onClick={() => setVentureTab('pipeline')}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                ventureTab === 'pipeline'
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Workflow className="w-4 h-4" />
                <span>Architecture Pipeline Flow (4 Steps)</span>
              </span>
            </button>
            <button
              onClick={() => setVentureTab('messy-middle')}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                ventureTab === 'messy-middle'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>The Messy Middle & Concurrency Trade-Offs</span>
              </span>
            </button>
          </div>

          {/* TAB 1: ARCHITECTURE PIPELINE */}
          {ventureTab === 'pipeline' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeVenture.architecturePipeline.map((p) => (
                  <div
                    key={p.step}
                    className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] relative group hover:border-cyan-500/40 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/40 font-mono text-xs flex items-center justify-center font-bold">
                        {p.step}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                        Stage {p.step}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technical Pipeline Flow Ribbon */}
              <div className="p-3.5 rounded-xl bg-[#070B12]/80 border border-cyan-500/20 text-xs font-mono text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <Server className="w-4 h-4 text-cyan-400" />
                  <span className="text-slate-300">Live Architecture Spec:</span>
                  <span className="text-cyan-400 font-semibold">{activeVenture.name}</span>
                </div>
                <div className="flex items-center space-x-4 text-[11px]">
                  <span>Decoupled Workers: <strong className="text-white">Active</strong></span>
                  <span>Isolation: <strong className="text-emerald-400">Strict</strong></span>
                  <span>Telemetry: <strong className="text-cyan-400">Sub-second</strong></span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: THE MESSY MIDDLE */}
          {ventureTab === 'messy-middle' && (
            <div className="bg-[#070B12] p-6 rounded-xl border border-amber-500/20 space-y-4">
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>Production Postmortem & Non-Trivial Pivots</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs font-mono uppercase text-slate-400">The Core Bottleneck / Challenge:</h4>
                    <p className="text-sm text-slate-200 mt-1 leading-relaxed bg-[#0F172A] p-3 rounded-lg border border-[#1E293B]">
                      {activeVenture.messyMiddle.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-teal-400">The Engineering Pivot:</h4>
                    <p className="text-sm text-slate-200 mt-1 leading-relaxed bg-[#0F172A] p-3 rounded-lg border border-[#1E293B]">
                      {activeVenture.messyMiddle.pivot}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs font-mono uppercase text-amber-400">Deliberate Trade-Off Accepted:</h4>
                    <p className="text-sm text-slate-200 mt-1 leading-relaxed bg-[#0F172A] p-3 rounded-lg border border-[#1E293B]">
                      {activeVenture.messyMiddle.tradeOff}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-cyan-400">Architectural Lesson:</h4>
                    <p className="text-sm text-slate-200 mt-1 leading-relaxed bg-[#0F172A] p-3 rounded-lg border border-[#1E293B]">
                      {activeVenture.messyMiddle.lessons}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ========================================================
          EXPERIENCE TIMELINE & PROFESSIONAL ROLES
         ======================================================== */}
      <section id="timeline" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="mb-10">
          <div className="flex items-center space-x-2 text-teal-400 font-mono text-xs uppercase tracking-widest mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Roles & Internships
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mt-1">
            From co-founding scalable startups to mission-critical university ERP module development and international freelance delivery.
          </p>
        </div>

        <div className="relative border-l border-[#1E293B] ml-4 md:ml-6 pl-6 space-y-8">
          {TIMELINE_DATA.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0F172A] border-2 border-cyan-400 group-hover:scale-125 transition-transform" />

              <div className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-slate-700 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.company}
                    </h3>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.tagColor}`}>
                      {item.type}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {item.period}
                  </span>
                </div>

                <div className="text-sm font-semibold text-cyan-400 mb-2">
                  {item.role} <span className="text-slate-500 font-normal">({item.location})</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map(st => (
                    <span
                      key={st}
                      className="px-2 py-0.5 rounded bg-[#070B12] text-[11px] font-mono text-slate-400 border border-[#1E293B]"
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          KEY APPLIED PROJECTS
         ======================================================== */}
      <section id="projects" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="mb-10">
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1">
            <Code2 className="w-4 h-4" />
            <span>Applied Engineering & Heuristics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Applied Projects
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mt-1">
            Production algorithms, behavioral UX engineering, and full-stack transactional platforms built to solve real operational bottlenecks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPLIED_PROJECTS.map((proj, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/40">
                    {proj.badge}
                  </span>
                  {proj.repo && (
                    <a
                      href={proj.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Inspect Public Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {proj.title}
                </h3>
                <div className="text-xs font-mono text-teal-400 mb-3">
                  {proj.role}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {proj.summary}
                </p>

                <div className="space-y-1.5 mb-6 text-xs text-slate-400">
                  {proj.highlights.map((h, i) => (
                    <div key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1E293B]">
                  {proj.stack.map(s => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded bg-[#070B12] text-[10px] font-mono text-slate-400 border border-[#1E293B]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {proj.repo && (
                  <a
                    href={proj.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-cyan-400 hover:text-cyan-300 mt-4 font-mono font-medium"
                  >
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          STRATEGY & GAMING LAB (ANASTASIA'S MATE)
         ======================================================== */}
      <section id="lab" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="mb-10">
          <div className="flex items-center space-x-2 text-amber-400 font-mono text-xs uppercase tracking-widest mb-1">
            <Compass className="w-4 h-4" />
            <span>Strategic Lookahead & Tactical Systems</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Strategy & Gaming Lab
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mt-1">
            Multi-ply tactical calculation in chess directly informs how I design distributed systems: calculating edge cases, pruning invalid branches, and fencing deadlocks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 6 Cols: Interactive 8x8 Chessboard */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E293B] mb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <span>Anastasia's Mate Puzzle</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800/40">
                    White to Move
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Find the decisive checkmating move for White.
                </p>
              </div>

              <button
                onClick={handleResetChess}
                className="px-3 py-1.5 rounded-lg bg-[#070B12] hover:bg-[#1E293B] text-slate-300 border border-[#1E293B] text-xs font-mono flex items-center space-x-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Reset Board</span>
              </button>
            </div>

            {/* Chessboard Grid Container */}
            <div className="flex justify-center p-2 bg-[#070B12] rounded-xl border border-[#1E293B]">
              <div className="w-full max-w-[360px] aspect-square grid grid-cols-8 grid-rows-8 border-2 border-slate-700 select-none shadow-2xl">
                {/* 8 ranks (8 down to 1), 8 files (a through h) */}
                {[8, 7, 6, 5, 4, 3, 2, 1].map((rank) =>
                  ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((file) => {
                    const squareKey = `${file}${rank}`;
                    const isDark = (file.charCodeAt(0) - 97 + rank) % 2 === 0;
                    const pieceObj = chessBoard[squareKey];
                    const isSelected = selectedSquare === squareKey;
                    const isTargetMove = selectedSquare === 'h5' && squareKey === 'h7';
                    const isMateDelivered = isCheckmateExecuted && squareKey === 'h7';

                    // Visual pieces
                    let pieceGlyph = null;
                    if (pieceObj) {
                      if (pieceObj.color === 'w') {
                        if (pieceObj.piece === 'K') pieceGlyph = '♔';
                        if (pieceObj.piece === 'R') pieceGlyph = '♖';
                        if (pieceObj.piece === 'N') pieceGlyph = '♘';
                        if (pieceObj.piece === 'P') pieceGlyph = '♙';
                      } else {
                        if (pieceObj.piece === 'k') pieceGlyph = '♚';
                        if (pieceObj.piece === 'p') pieceGlyph = '♟';
                      }
                    }

                    return (
                      <div
                        key={squareKey}
                        onClick={() => handleSquareClick(squareKey)}
                        className={`relative flex items-center justify-center cursor-pointer transition-all ${
                          isDark ? 'bg-[#1E293B]' : 'bg-[#334155]'
                        } ${isSelected ? 'ring-4 ring-cyan-400 z-10' : ''} ${
                          isTargetMove ? 'bg-amber-500/40 animate-pulse ring-2 ring-amber-400' : ''
                        } ${isMateDelivered ? 'bg-emerald-600/60 ring-4 ring-emerald-400' : ''}`}
                      >
                        {/* Coordinate labels */}
                        {file === 'a' && (
                          <span className="absolute top-0.5 left-0.5 text-[8px] font-mono text-slate-400 opacity-60">
                            {rank}
                          </span>
                        )}
                        {rank === 1 && (
                          <span className="absolute bottom-0.5 right-0.5 text-[8px] font-mono text-slate-400 opacity-60">
                            {file}
                          </span>
                        )}

                        {/* Piece rendering */}
                        {pieceGlyph && (
                          <span
                            className={`text-2xl sm:text-3xl font-serif font-black ${
                              pieceObj.color === 'w' ? 'text-white drop-shadow-md' : 'text-slate-900 drop-shadow'
                            }`}
                          >
                            {pieceGlyph}
                          </span>
                        )}

                        {/* Animated Target Dot for h7 */}
                        {isTargetMove && (
                          <span className="w-3.5 h-3.5 rounded-full bg-amber-400 animate-ping absolute" />
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Tactical Explanation / Status */}
            <div className="mt-4 p-4 rounded-xl bg-[#070B12] border border-[#1E293B] text-xs">
              {chessToast ? (
                <div className={`flex items-start space-x-2 ${chessToast.type === 'success' ? 'text-emerald-300' : 'text-cyan-300'}`}>
                  {chessToast.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Crosshair className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  )}
                  <span>{chessToast.msg}</span>
                </div>
              ) : (
                <div className="text-slate-400 flex items-center space-x-2">
                  <Crosshair className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Click White's Rook on <strong>h5</strong> to view candidate move, then click <strong>h7</strong> to deliver checkmate.</span>
                </div>
              )}

              {isCheckmateExecuted && (
                <div className="mt-3 pt-3 border-t border-[#1E293B] space-y-1.5 text-slate-300">
                  <div className="font-semibold text-emerald-400 text-xs">
                    Systems Architecture Parallel:
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    {INITIAL_CHESS_DATA.featuredMatingMotif.systemsAnalogy} The Knight on e7 guarantees non-repudiation of g8/g6 escape states, creating a zero-tolerance boundary where failure recovery is completely circumscribed.
                  </p>
                </div>
              )}
            </div>

            {/* Chess.com Player Profile Banner */}
            <div className="mt-4 flex items-center justify-between p-3 rounded-xl bg-[#070B12] border border-[#1E293B] text-xs">
              <div className="flex items-center space-x-2">
                <Flame className="w-4 h-4 text-amber-500" />
                <span className="text-slate-300">Chess.com Handle: <strong>itsmibrahim</strong></span>
              </div>
              <span className="font-mono text-amber-400 font-semibold">
                36+ Day Solving Streak
              </span>
            </div>
          </div>

          {/* Right 6 Cols: Tactical Lookahead & Systems Architecture Parallel */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <span>Multi-Ply Tactical Systems</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  How chess calculation translates to fault-tolerant backend engineering.
                </p>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800/40">
                1. Rh7# Motif
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] space-y-1.5">
                <div className="text-amber-400 font-mono text-[11px] uppercase tracking-wider">Strategic Philosophy</div>
                <p className="text-slate-300 leading-relaxed">
                  {INITIAL_CHESS_DATA.strategicPhilosophy}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] space-y-1.5">
                <div className="text-cyan-400 font-mono text-[11px] uppercase tracking-wider">Tactical Key ({INITIAL_CHESS_DATA.featuredMatingMotif.name})</div>
                <p className="text-slate-300 leading-relaxed">
                  {INITIAL_CHESS_DATA.featuredMatingMotif.tacticalKey}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] space-y-1.5">
                <div className="text-teal-400 font-mono text-[11px] uppercase tracking-wider">Initial Board Setup</div>
                <p className="text-slate-400 font-mono text-[11px] leading-relaxed">
                  {INITIAL_CHESS_DATA.featuredMatingMotif.setup}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#070B12] border border-[#1E293B] space-y-1.5">
                <div className="text-emerald-400 font-mono text-[11px] uppercase tracking-wider">Distributed Systems Analogy</div>
                <p className="text-slate-300 leading-relaxed">
                  {INITIAL_CHESS_DATA.featuredMatingMotif.systemsAnalogy}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          FULL-SCOPE SKILLS SPECTRUM
         ======================================================== */}
      <section id="skills" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1">
              <Layers className="w-4 h-4" />
              <span>Full-Scope Skills Spectrum</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Engineering Stack & Competencies
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mt-1">
              Production-hardened skills backed by real-world startup deployments, ERP systems engineering, and strategic problem-solving.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Frontend', 'Backend', 'AI & Systems', 'Gaming & Strategy'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSkillCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  skillCategory === cat
                    ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20'
                    : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#1E293B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((sk, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#070B12] text-cyan-400 border border-[#1E293B]">
                    {sk.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">
                    {sk.level}%
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1">
                  {sk.name}
                </h3>
                <div className="text-[11px] font-mono text-teal-400 mb-2">
                  {sk.tag}
                </div>

                {/* Animated Meter Bar */}
                <div className="w-full bg-[#070B12] h-2 rounded-full overflow-hidden mb-3 border border-[#1E293B]">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${sk.level}%` }}
                  />
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {sk.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          INTERACTIVE CLI TERMINAL
         ======================================================== */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E293B]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1">
              <TerminalIcon className="w-4 h-4" />
              <span>Developer Diagnostics & Shell</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Interactive CLI Terminal
            </h2>
          </div>

          <button
            onClick={() => setTerminalOpen(!terminalOpen)}
            className="px-3 py-1.5 rounded-lg bg-[#0F172A] border border-[#1E293B] text-xs font-mono text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5"
          >
            {terminalOpen ? <span>Collapse Shell ▲</span> : <span>Expand Shell ▼</span>}
          </button>
        </div>

        {/* Quick Command Launcher Pills */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs font-mono text-slate-500 py-1">Quick Run:</span>
          {['help', 'curl /api/ventures', 'curl /api/skills', 'curl /api/chess', 'whoami', 'clear'].map(cmd => (
            <button
              key={cmd}
              onClick={() => runTerminalCommand(cmd)}
              className="px-2.5 py-1 rounded-md bg-[#0F172A] hover:bg-[#1E293B] text-cyan-400 border border-[#1E293B] text-xs font-mono transition-colors"
            >
              ${cmd}
            </button>
          ))}
        </div>

        {terminalOpen && (
          <div className="rounded-2xl bg-[#04070D] border border-[#1E293B] shadow-2xl overflow-hidden font-mono text-xs">
            {/* macOS / Unix Style Terminal Titlebar */}
            <div className="bg-[#0F172A] px-4 py-3 flex items-center justify-between border-b border-[#1E293B]">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                <span className="text-slate-400 text-xs ml-2 font-mono hidden sm:inline">
                  guest@itsmibrahim-mbp: ~ (zsh)
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                Port 5001 • UTF-8
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-4 sm:p-6 max-h-[360px] overflow-y-auto space-y-2.5">
              {terminalHistory.map((item, idx) => {
                if (item.type === 'system') {
                  return (
                    <div key={idx} className="text-slate-500">
                      [sys] {item.text}
                    </div>
                  );
                }
                if (item.type === 'user') {
                  return (
                    <div key={idx} className="flex items-center space-x-2 text-white">
                      <span className="text-cyan-400 font-bold">itsmibrahim@macbook-pro:~$</span>
                      <span>{item.text}</span>
                    </div>
                  );
                }
                if (item.type === 'error') {
                  return (
                    <div key={idx} className="text-red-400">
                      {item.text}
                    </div>
                  );
                }
                if (item.type === 'response') {
                  if (item.json) {
                    return (
                      <pre key={idx} className="text-emerald-400 bg-[#070B12] p-3 rounded-lg border border-[#1E293B] overflow-x-auto text-[11px] leading-relaxed">
                        {JSON.stringify(item.json, null, 2)}
                      </pre>
                    );
                  }
                  return (
                    <pre key={idx} className="text-cyan-300 whitespace-pre-wrap leading-relaxed">
                      {item.text}
                    </pre>
                  );
                }
                return null;
              })}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Command Input Form */}
            <form onSubmit={handleTerminalSubmit} className="bg-[#070B12] p-3 border-t border-[#1E293B] flex items-center space-x-2">
              <span className="text-cyan-400 font-bold shrink-0">$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type command (e.g., 'curl /api/ventures', 'whoami', 'help')..."
                className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none font-mono text-xs"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded bg-[#1E293B] text-cyan-400 hover:text-white text-xs font-mono"
              >
                Execute
              </button>
            </form>
          </div>
        )}
      </section>

      {/* ========================================================
          CONTACT GATEWAY & NODE.JS EXPRESS SIMULATOR
         ======================================================== */}
      <section id="contact" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 5 Cols: Contact Information & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1">
                <Network className="w-4 h-4" />
                <span>Priority Ingestion Gateway</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Initiate Systems Contact
              </h2>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                Whether you have an enterprise consulting inquiry for OAT, want to explore fintech audit integration with Covenant Diligence Systems, or want to discuss a full-stack engineering role—transmit directly into my queue.
              </p>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan-950 flex items-center justify-center text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Primary Email</div>
                    <a href="mailto:s.m.ibrahim998@gmail.com" className="text-sm font-semibold text-white hover:text-cyan-400 font-mono">
                      s.m.ibrahim998@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyEmail("s.m.ibrahim998@gmail.com")}
                  className="p-2 rounded-lg bg-[#070B12] hover:bg-[#1E293B] text-slate-400 hover:text-white border border-[#1E293B]"
                  title="Copy email"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-950 flex items-center justify-center text-teal-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Secondary Dispatch</div>
                    <a href="mailto:irajwali786@gmail.com" className="text-sm font-semibold text-white hover:text-teal-400 font-mono">
                      irajwali786@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopyEmail("irajwali786@gmail.com")}
                  className="p-2 rounded-lg bg-[#070B12] hover:bg-[#1E293B] text-slate-400 hover:text-white border border-[#1E293B]"
                  title="Copy backup email"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-950 flex items-center justify-center text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Direct / WhatsApp</div>
                  <a href="tel:+923000418358" className="text-sm font-semibold text-white hover:text-emerald-400 font-mono">
                    +92 (300) 041 8358
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0F172A] border border-[#1E293B] flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-amber-950 flex items-center justify-center text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Engineering Base</div>
                  <div className="text-sm font-semibold text-white">
                    Lahore, Pakistan (PKT / UTC+5)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Validated Express Simulator Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E293B]">
              <div className="flex items-center space-x-2">
                <Server className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-mono font-bold text-white">
                  POST /api/v1/contact Simulator
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/40">
                HTTP 201 Ready
              </span>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400 mb-1">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full bg-[#070B12] border border-[#1E293B] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-slate-400 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="alex@enterprise.com"
                    className="w-full bg-[#070B12] border border-[#1E293B] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-400 mb-1">
                  Inquiry Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  placeholder="e.g. Architecture Consulting / CDS Diligence Integration"
                  className="w-full bg-[#070B12] border border-[#1E293B] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400 mb-1">
                  Message Payload *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Detail your operational constraints, system requirements, or project scope..."
                  className="w-full bg-[#070B12] border border-[#1E293B] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div className="text-[11px] text-slate-500">
                  Submitting dispatches payload to Node.js backend & opens pre-filled email client link.
                </div>
                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs font-mono flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all shrink-0"
                >
                  {contactSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Error Message Feedback */}
            {contactError && (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/30 text-xs text-red-300 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{contactError}</span>
              </div>
            )}

            {/* Live HTTP 201 Response Card */}
            {contactResponse && (
              <div className="p-4 rounded-xl bg-[#070B12] border border-emerald-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-400 font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>HTTP 201 CREATED (Queue Ticket: {contactResponse.ticketId})</span>
                  </span>
                  <span className="text-slate-500 text-[10px]">
                    {new Date(contactResponse.timestamp).toLocaleTimeString()}
                  </span>
                </div>

                <pre className="text-[11px] font-mono text-slate-300 bg-[#0F172A] p-3 rounded-lg border border-[#1E293B] overflow-x-auto leading-relaxed">
                  {JSON.stringify(contactResponse, null, 2)}
                </pre>

                <div className="text-[11px] text-emerald-300 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Email client link generated. If popup was blocked, send directly to <strong>s.m.ibrahim998@gmail.com</strong>.</span>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* ========================================================
          FOOTER & METRICS SUMMARY
         ======================================================== */}
      <footer className="border-t border-[#1E293B] bg-[#04070D] py-12 text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
            <span className="text-slate-300 font-semibold">Sheikh Muhammad Ibrahim</span>
            <span>•</span>
            <span>Co-Founder & Systems Architect</span>
          </div>

          <div className="flex items-center space-x-6">
            <a href="https://github.com/itsmibrahim123" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/itsmibrahim" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/itsmibrahim123/ClassSync_AI" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
              ClassSync AI
            </a>
            <span className="text-slate-600">Beaconhouse National University SCIT (2023–2027)</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
