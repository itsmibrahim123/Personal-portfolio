# Sheikh Muhammad Ibrahim (itsmibrahim) - Portfolio & Systems Console

A production-grade, full-stack personal portfolio and systems architecture console built with **React 18**, **Tailwind CSS**, **Lucide React**, and a companion **Node.js/Express** backend for **Sheikh Muhammad Ibrahim**, startup co-founder and systems architect based in Lahore, Pakistan.

---

## ⚡ Quick Start

### 1. Install All Dependencies
```bash
npm run install:all
```
*(or run `npm install` in the root, `client/`, and `server/` directories)*

### 2. Run Both Server & Client Concurrently
```bash
npm run dev
```
- **Client (Vite Dev Server)**: `http://localhost:5173`
- **Backend (Express API Engine)**: `http://localhost:5001`
  - `/api/v1/ventures`
  - `/api/v1/skills`
  - `/api/v1/chess`
  - `/api/v1/profile`
  - `POST /api/v1/contact`

### 3. Production Build & Execution
```bash
npm run build
npm start
```
The Express server in `server/server.js` serves the optimized static assets from `client/dist` while continuing to expose the live REST API.

---

## 🏗️ Architecture & Features

### 1. Dual-Track Persona Controller
- **Engineer Mode**: Displays deep 4-step architectural pipeline diagrams, "The Messy Middle" engineering trade-offs (memory bloat vs. NVMe ephemeral chunking, WebSocket delta reconciliation), raw HTTP payloads, and an interactive CLI shell.
- **Recruiter Mode (60s Scan)**: Streamlined executive summary with verified metrics (-60% audit cycle turnaround, 3-developer squad leadership, 99.95% uptime, BNU SCIT academic credentials, and core skill badges).

### 2. Ventures Console & Case Studies
- **Covenant Diligence Systems (CDS)** [Feb 2026 – Present]: Fintech/Legal-Tech diligence automation engine. Lead technical squad of 3 developers in a 5-person team; asynchronous document parsing and compliance audit worker queues that slashed diligence cycles by 60%. (Stack: Node.js, Express, React, MongoDB, AWS EC2/S3).
- **counselBase** [Co-Founded 2026]: Legal operations & counsel workspace platform. Sub-120ms clause indexing, encrypted multi-tenant client rooms, and direct audit pipelines to CDS. (Stack: Next.js, TypeScript, Node.js, PostgreSQL, WebSockets).
- **OAT (OAT Consultants)** [Co-Founded 2025]: Enterprise technical consulting advisory. Modernizing legacy business processes into scalable enterprise ERP systems and containerized microservices. (Stack: Spring Boot, React, Java, Docker, MySQL).

### 3. Strategy & Gaming Lab
- **Interactive 8x8 Chessboard (Anastasia's Mate)**:
  - Starting position: White King on g1, Pawns on f2/g2, Knight on e7, Rook on h5; Black King on h8, Pawns on f7/g7.
  - Click-to-move mechanics: Click Rook on `h5` to highlight candidate square `h7`, click `h7` to execute checkmate (`1. Rh7#`).
  - Tactical systems analogy explaining how candidate-move lookahead mirrors fail-safe distributed architectures.
- **Multi-Ply Tactical Systems Breakdown**:
  - Strategic lookahead philosophy and distributed systems deadlock-fencing parallels.

### 4. Interactive CLI Terminal
- Collapsible Unix-style terminal shell supporting:
  - `help`: list commands
  - `curl /api/ventures`: returns JSON payload of CDS, counselBase, and OAT
  - `curl /api/skills`: returns JSON payload of the engineering stack
  - `curl /api/chess`: returns Chess.com profile (`itsmibrahim`, 36+ day streak)
  - `whoami`: returns background summary
  - `clear`: flushes terminal history
  - Quick-run command launcher buttons for instant execution.

### 5. Validated Contact Gateway & Express Simulator
- Validated contact form that dispatches a POST request to `/api/v1/contact`.
- Form feedback using modern `:user-invalid` styling and client validation.
- Renders live JSON HTTP 201 response cards with server timestamp and ticket ID.
- Automatically generates pre-filled `mailto:s.m.ibrahim998@gmail.com` direct link.
- One-click button to copy email directly to clipboard.

---

## 🎨 Visual Design System
- **Obsidian Dark Palette**: `#070B12` background, `#0F172A` cards, `#1E293B` borders.
- **Systems Accents**: Systems Cyan (`#06B6D4`), Strategic Teal (`#14B8A6`), Gaming Amber (`#F59E0B`), AI Violet (`#8B5CF6`), Verified Emerald (`#10B981`).
- **Typography**: Inter for clean typography; JetBrains Mono for metrics, code snippets, and terminal lines.
