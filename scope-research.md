# Operator Dashboard — Scope & Research Brief

> Prepared: 2026-06-26 | Author: Isaac (with research assistant)
> Status: Pre-PRD research phase. This document synthesizes findings to inform PRD creation.

---

## 1. What Isaac Wants (Intent)

A **game-like operator dashboard** for Hermes Agent. Think **Among Us** meets **Mission Control** — a visual, satisfying way to see your AI agents working in an office/factory environment. You can see:
- Who is working on what (agent → task mapping)
- Progress on apps (pipeline stages)
- Agent status (idle, working, blocked, meeting)
- A fun, game-like visual metaphor (office floor, factory, spaceship)

**Core feeling:** You open the dashboard and feel like a manager looking at a live operations center — but playful, not boring. Like watching your own little AI company from above.

---

## 2. Competitive Landscape — What Exists Today

### 2.1 Alex Finn's "Mission Control" (OpenClaw ecosystem)

**The current gold standard for agent operator dashboards.**

- **What it is:** A custom Next.js dashboard built via OpenClaw prompts (no manual coding) that manages 5+ specialized AI agents
- **Key features:**
  - Real-time agent monitoring (what each agent is doing right now)
  - Kanban task board (Planning → Inbox → Assigned → In Progress → Testing → Review → Done)
  - Auto-moving tasks between stages
  - Agent collaboration workflows (Researcher → Content Writer → Marketer auto-passing)
  - Cost tracking per agent
  - Sub-agent management panel (spin up/pause/ping/refresh)
  - Calendar/cron visualization
  - Team org chart with roles and devices
  - "Reverse prompting" for idle agents ("What task can we do right now?")
  - Visual: Agent "desk" visuals, "water cooler meetings"
- **Tech stack:** Next.js, Supabase (cloud), Discord integration, VPS-hosted
- **Pricing angle:** He claimed $99/mo SaaS potential; valued at $250K build
- **Key insight:** Built entirely via prompts — no human coded it. The agent built its own operator UI.

### 2.2 Paperclip (Matthew Berman) — "The Company for AI Agents"

**The most complete "AI company" orchestration platform.**

- **What it is:** An open-source Node.js + React platform that runs a virtual company of AI agents with org charts, budgets, and governance
- **Key features:**
  - Org chart with CEO → CTO → Developer hierarchy
  - Monthly budgets per agent (hard limits, auto-pause at 100%)
  - Goal alignment (Company Mission → Project → Agent → Task)
  - Heartbeat scheduling (agents wake on schedule, check work, act)
  - Ticket system with atomic checkout (no double-work)
  - Immutable audit log
  - Multi-company support (one deployment, multiple businesses)
  - Governance: Board approves hires, strategy, overrides
  - 7+ adapter types (Claude, Codex, Cursor, OpenClaw, etc.)
- **Tech stack:** Node.js, Express, PostgreSQL, React 19, Tailwind CSS, WebSocket
- **Key insight:** Models agents as *employees with managers and budgets*, not just task-runners. Paperclip is the "company" to OpenClaw's "employee."

### 2.3 Claw Control (Open Source)

- Kanban dashboard for AI agents
- Real-time SSE sync
- Drag-and-drop task management
- Agent status monitoring
- MIT licensed, one-command deploy
- Simpler than Alex Finn's or Paperclip — good baseline

### 2.4 Agentic Office / Executive Dashboard (Panaversity)

- Text-based executive briefing (not visual game)
- RAG status (Red/Amber/Green) across all projects
- Cross-domain work stream aggregation
- 5-minute review format
- Weekly project status with critical path analysis
- Good reference for *what metrics matter* to operators

### 2.5 Agentic Among Us (Darkmatter2222)

- AI agents playing Among Us against each other
- LLM-driven agents as Crewmates and Impostors
- Spectator mode for humans
- Proves the "game + AI agents" concept has legs
- Not a dashboard — but proves the *vibe* works

---

## 3. Key Design Patterns Worth Stealing

| Pattern | Source | Why It Works |
|---------|--------|-------------|
| **Kanban board with auto-moving tasks** | Alex Finn | Agents move their own tasks; operator sees flow in real-time |
| **Agent "desk" visuals** | Alex Finn | Makes abstract work feel concrete and spatial |
| **Org chart with roles** | Paperclip | Gives agents identity and hierarchy — makes the system feel like a company |
| **Budget/cost per agent** | Paperclip | Creates stakes, prevents runaway API bills |
| **Heartbeat scheduling** | Paperclip | Agents feel alive even when you're not watching |
| **Reverse prompting (idle agents ask "what next?")** | Alex Finn | Reduces operator friction — agents self-assign |
| **RAG status (Red/Amber/Green)** | Agentic Office | Instantly communicates health without reading details |
| **Game-like visual metaphor** | Agentic Among Us | Makes monitoring *fun* instead of chore |
| **Real-time activity feed** | All of them | The "living" feel — things happen without refresh |

---

## 4. Our Context (Hermes Agent Ecosystem)

**What we have:**
- Hermes Agent (running on WSL, port 8080)
- App Studio Pipeline (8 stages: IDEATION → VALIDATION → DESIGN → BUILD → LAUNCH → MARKET → ANALYZE → ITERATE)
- 4 active apps: Cherry (LIVE), Unbloom (LAUNCH blocked), Held (LAUNCH blocked), Chess Journal (DESIGN)
- RevenueCat for subscription metrics
- Postiz MCP for social media marketing
- Web search (DDGS + Firecrawl)
- Telegram integration
- Work log at `/opt/data/apps/work-log.md`

**What we need the dashboard to track:**
- Per-app pipeline stage
- Per-app agent assignments (which agent is working on what)
- Agent status (idle, active, blocked, in-meeting)
- Task progress per app
- Revenue metrics (once apps are live)
- Marketing pipeline status (Postiz schedule)
- Daily/weekly activity log

---

## 5. Proposed Scope — Tiered Approach

### MVP (Week 1-2): "The Office Floor"

A single-page visual dashboard showing:
- **Office map / floor plan** — Each agent has a "desk" (character/icon)
- **Agent cards** — Name, role, current task, status color (working/idle/blocked)
- **Pipeline view** — 8-stage progress bar per app, current stage highlighted
- **Activity feed** — Real-time log of what's happening
- **RAG health indicators** — Red/Amber/Green per app

**Visual metaphor:** A cute office/isometric view where you can see each agent at their desk, with little thought bubbles showing what they're doing. Think Stardew Valley meets startup office.

### V1 (Week 3-4): "The Factory"

Adds:
- **Task assignment** — Drag tasks between agents (Kanban-style)
- **Budget tracking** — API spend per agent/app
- **Agent spawning** — Spin up new sub-agents from the dashboard
- **Meeting mode** — Agents occasionally "meet" (water cooler) to sync
- **Reverse prompting** — Idle agents suggest next task

### V2 (Month 2+): "The Company"

Adds:
- **Org chart** — CEO agent → department agents → sub-agents
- **Multi-company** — Run multiple app studios from one dashboard
- **Governance** — Approve/override agent decisions
- **Achievements/gamification** — Unlock badges, streaks, productivity scores
- **Mobile app** — Check your agents from your phone

---

## 6. Key Questions to Resolve Before PRD

1. **Visual style:** 2D top-down office? Isometric? Pixel art? 3D? Or abstract (nodes/graphs)?
2. **Single-player or social?** Just Isaac watching, or shareable with team/investors?
3. **Real-time or polling?** WebSocket live updates or periodic refresh?
4. **Self-contained or Hermes-native?** A standalone Next.js app, or built INTO Hermes as a skill/plugin?
5. **Agent identity:** Do our existing agents (the ones working on Cherry, Held, etc.) get names/personalities, or are they role-based?
6. **Scope anchor:** Is this primarily about the **4 apps in the App Studio pipeline**, or about **all Hermes agent operations** (including marketing, research, etc.)?

---

## 7. Recommended Next Steps

1. **Isaac picks the visual metaphor** (office floor, factory, spaceship, abstract)
2. **Decide MVP scope** — which of the MVP features above are must-have vs nice-to-have
3. **Define the agent roster** — how many agents, what roles, which apps they own
4. **Then write the PRD** — with the research above as foundation

---

## Sources & Further Reading

- Alex Finn's Mission Control: https://github.com/uai-sara-bot/openclaw-mission-control/blob/main/docs/research-alex-finn.md
- Paperclip (Matthew Berman): https://paperclipai.net/
- Paperclip Architecture: https://martianlee.github.io/posts/2026-04-15-paperclip-architecture
- Claw Control: https://www.clawcontrol.xyz/
- Agentic Office Dashboard: https://agentfactory.panaversity.org/docs/Business-Domain-Agent-Workflows/productivity-agentic-office/the-executive-dashboard
- Agentic Among Us: https://github.com/darkmatter2222/Agentic-Among-Us-
