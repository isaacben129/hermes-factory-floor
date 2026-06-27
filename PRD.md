# Operator Dashboard PRD — "The Factory"

> **Product Name:** Hermes Factory Floor
> **Version:** 1.0 (MVP)
> **Date:** 2026-06-26
> **Author:** Isaac + research team
> **Status:** Draft — ready for review

---

## 1. Product Overview

### What It Is

A **game-like operator dashboard** for Hermes Agent. Visual metaphor: a **factory floor** where AI agents are workers, apps are production lines, and tasks are items moving through assembly. Isaac opens the dashboard and sees his entire app studio as a living, working factory.

### Why It Exists

Isaac is "slowly getting lost" in what's been built. The App Studio has 4 apps across 8 pipeline stages, multiple agents, marketing via Postiz, and research — all tracked in markdown files and mental memory. This dashboard makes the invisible visible: who's working on what, what's blocked, what needs attention.

### Design Principles

| Principle | Meaning |
|-----------|---------|
| **2-second rule** | Any status should be understandable within 2 seconds of looking at it |
| **Spatial memory** | Agents live at specific "stations" — you remember where things are |
| **Game feel** | Satisfying animations, progress sounds, little dopamine hits |
| **Zero config** | Dashboard reads existing files; Isaac doesn't maintain it |
| **Agent-native** | Agents report their own status; no manual data entry |

---

## 2. User Personas

| Persona | Needs | Frequency |
|---------|-------|-----------|
| **Isaac (Operator)** | See everything, make decisions, unblock agents | Daily, 2-3x |
| **Hermes Agents** | Report task status, receive assignments | Continuous |
| **Future: Investor/Partner** | View-only portfolio status | Rare |

---

## 3. Screen Map

```
FACTORY OVERVIEW (Home)
├── Production Lines (Apps)
│   ├── Cherry Line ──────────────→ APP DETAIL: Cherry
│   ├── Held Line ────────────────→ APP DETAIL: Held
│   ├── Unbloom Line ─────────────→ APP DETAIL: Unbloom
│   └── Chess Journal Line ───────→ APP DETAIL: Chess Journal
├── Worker Stations (Agents) ──────→ AGENT ROSTER
├── Research Lab ─────────────────→ RESEARCH MODE
├── Content Warehouse ────────────→ MARKETING HUB
├── My Desk ──────────────────────→ PERSONAL DASHBOARD
└── Activity Feed (always visible, right sidebar)
```

---

## 4. Screen Specifications

### Screen 1: FACTORY OVERVIEW (Home / Landing)

**Purpose:** Isaac's morning check. See the whole factory at a glance.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  🏭 HERMES FACTORY FLOOR                    [🔔 3] [⚙️] [👤]      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  PRODUCTION LINES                          WORKER STATUS           │
│  ┌─────────────────────────────────┐      ┌──────────────────┐     │
│  │ 🟢 CHERRY          MARKET      │      │ 👷 Dev    🔵     │     │
│  │ ████████████░░░░ 75%           │      │ 👷 Mktg   🟢     │     │
│  │ 12 tasks · 3 today             │      │ 👷 Research ⚪    │     │
│  └─────────────────────────────────┘      │ 👷 Content  🟡     │     │
│  ┌─────────────────────────────────┐      └──────────────────┘     │
│  │ 🟡 HELD            LAUNCH       │                                │
│  │ ████████░░░░░░░░ 50%           │      PORTFOLIO HEALTH          │
│  │ 8 tasks · blocked              │      ┌──────────────────┐     │
│  └─────────────────────────────────┘      │ 🟢 1  🟡 1  ⚪ 2  │     │
│  ┌─────────────────────────────────┐      │ $0 rev · 4 apps    │     │
│  │ ⚪ UNBLOOM          LAUNCH      │      └──────────────────┘     │
│  │ ████░░░░░░░░░░░░ 25%           │                                │
│  │ 4 tasks · needs assignment      │      ┌──────────────────┐     │
│  └─────────────────────────────────┘      │ 📊 Quick Stats    │     │
│  ┌─────────────────────────────────┐      │ Tasks: 24 active  │     │
│  │ ⬜ CHESS JOURNAL    DESIGN      │      │ Agents: 4 online  │     │
│  │ ░░░░░░░░░░░░░░░░ 0%            │      │ Today: 3 done     │     │
│  │ Empty — needs ideation          │      └──────────────────┘     │
│  └─────────────────────────────────┘                                │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED                              [Filter ▾] [↻]      │
│  ─────────────────────────────────────────────────────────────────  │
│  14:32 👷 Dev completed "Wire RevenueCat SDK" on Unbloom           │
│  14:15 📝 Research finished competitor analysis for Chess Journal  │
│  13:45 ⚠️ Held blocked: needs screenshots for GP submission        │
│  12:00 📢 Marketing posted 3 TikToks for Cherry                    │
│  10:30 ✅ Cherry advanced to MARKET stage                          │
│  ─────────────────────────────────────────────────────────────────  │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- Click any production line → App Detail view
- Click any worker → Agent Detail panel
- Click "+" on empty line → New Product / Research mode
- Activity feed auto-scrolls, filterable by app/agent/type
- Health dots click → filtered view of those apps

---

### Screen 2: APP DETAIL (Production Line Deep Dive)

**Purpose:** See everything about one app — full pipeline, current tasks, blockers, metrics.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Factory Overview    │  🟢 CHERRY — Production Line              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  PIPELINE                                                           │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌────┐ ┌────┐│
│  │ ✅   │→│ ✅   │→│ ✅   │→│ ✅   │→│ ✅   │→│ 🔄   │→│ ⬜  │→│ ⬜  ││
│  │Idea  │ │Valid │ │Design│ │Build │ │Launch│ │Market│ │Anly│ │Iter││
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └────┘ └────┘│
│                                                                     │
│  CURRENT STAGE: MARKET                                              │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Tasks in MARKET:                                            │   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 📋 Content Pipeline        👷 Marketing    🟡 3/5 wk  │   │   │
│  │ │ 📋 ASO Ranking             👷 Marketing    🟢 #32     │   │   │
│  │ │ 📋 Viral Hook Testing      👷 Research     🟡 2.3%    │   │   │
│  │ │ 📋 Review Mining           👷 Research     ✅ done   │   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  │                                                             │   │
│  │ [+ Add Task]  [▶ Advance Stage]  [⏸ Block Line]            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  METRICS                                                            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐              │
│  │ Downloads│ │ Revenue  │ │ Content  │ │ Accounts │              │
│  │ 1,247    │ │ $0       │ │ 3/wk     │ │ 3 active │              │
│  │ ↑ 12%    │ │ (0 sub)  │ │ ↑ 50%    │ │ 26 fol   │              │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘              │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED (Cherry only)                [Filter ▾] [↻]      │
│  12:00 📢 Posted "Exposure Challenge Day 5" — 340 views            │
│  11:45 📢 Posted "Social Anxiety Myth" — 892 views                 │
│  10:30 ✅ Cherry advanced to MARKET                                 │
│  09:00 👷 Dev: RevenueCat configured (not yet wired)               │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- Click any pipeline stage → expand task list for that stage
- Click task → task detail modal (see Section 6)
- "Advance Stage" → gate check modal (list criteria, confirm)
- "Block Line" → set reason, agents auto-paused
- Metrics cards click → detailed metric view
- Activity feed auto-filters to current app

---

### Screen 3: AGENT ROSTER (Worker Stations)

**Purpose:** See all agents, their status, current work, and capacity.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Factory Overview    │  👷 WORKER STATIONS                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ACTIVE WORKERS                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 👷 Dev Agent (Ralph)                                        │   │
│  │ 🔵 Working  │  Unbloom: Wire RevenueCat SDK  │  67% done    │   │
│  │ ─────────────────────────────────────────────────────────── │   │
│  │ Recent: Cherry screenshots ✅, Held store listing ✅         │   │
│  │ Capacity: 2/3 tasks                                         │   │
│  │ [Assign Task] [Message] [View History]                      │   │
│  └─────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 👷 Marketing Agent (Larry)                                  │   │
│  │ 🟢 Available │  Last: Cherry TikTok batch (12:00)           │   │
│  │ ─────────────────────────────────────────────────────────── │   │
│  │ Scheduled: 3 posts today (1 pending)                        │   │
│  │ Capacity: 1/3 tasks                                         │   │
│  │ [Assign Task] [View Content Calendar]                       │   │
│  └─────────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 👷 Research Agent (Clara)                                   │   │
│  │ 🟡 Blocked  │  Waiting: Chess Journal concept approval      │   │
│  │ ─────────────────────────────────────────────────────────── │   │
│  │ Last output: Competitor analysis (14:15)                    │   │
│  │ Capacity: 0/2 tasks (blocked)                               │   │
│  │ [Unblock] [Assign Task] [View Reports]                      │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  IDLE WORKERS                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 👷 Content Agent (Maya)  ⚪ Idle since 14:00               │   │
│  │ [Assign Task]                                               │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [+ Hire Worker]                                                    │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED (Agents)                     [Filter ▾] [↻]      │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- "Assign Task" → task creation modal (pre-filtered to agent's apps)
- "Message" → send instruction to agent (via Hermes session)
- "Unblock" → clear blocker, agent auto-resumes
- "Hire Worker" → create new agent (name, role, capabilities)
- Idle workers pulse/glow to suggest assigning something

---

### Screen 4: RESEARCH LAB

**Purpose:** Browse market gaps, kick off validation, promote to ideation.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Factory Overview    │  🔬 RESEARCH LAB                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  BLUEPRINTS ON CONVEYOR BELT                                       │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐         │
│  │ 📋 ADHD Focus   │ │ 📋 Couples     │ │ 📋 AI Therapy  │         │
│  │ Coach          │ │ Habit Tracker  │ │ Journal        │         │
│  │ ────────────── │ │ ────────────── │ │ ────────────── │         │
│  │ Urgency: 4.5/5 │ │ Urgency: 3.8/5 │ │ Urgency: 4.2/5 │         │
│  │ TAM: $3.4M     │ │ TAM: $800K     │ │ TAM: $2.1M     │         │
│  │ Gaps: 7 found  │ │ Gaps: 4 found  │ │ Gaps: 5 found  │         │
│  │ ────────────── │ │ ────────────── │ │ ────────────── │         │
│  │ [Validate]     │ │ [Validate]     │ │ [Validate]     │         │
│  │ [Quick Peek]   │ │ [Quick Peek]   │ │ [Quick Peek]   │         │
│  └────────────────┘ └────────────────┘ └────────────────┘         │
│                                                                     │
│  VALIDATION IN PROGRESS                                             │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🔄 Dark Matter — "Micro-Journal for Overthinkers"           │   │
│  │ ████████████░░░░░░░░ 60%  │  ETA: ~8 min                  │   │
│  │ Step 3/5: Review mining                                    │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  COMPLETED REPORTS                                                  │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ ✅ Chess Journal — Score 9.2/10  [View] [Promote to       │   │
│  │                                                  Ideation]   │   │
│  │ ✅ Habit Breaker — Score 7.1/10  [View] [Promote]          │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [+ New Research Query]                                             │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED (Research)                   [Filter ▾] [↻]      │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- "Validate" → kick off research agent, progress bar appears
- "Quick Peek" → modal with 30-second summary (audience, gaps, viral hook)
- "Promote to Ideation" → creates new production line in DESIGN stage
- "New Research Query" → custom query input
- Conveyor belt auto-scrolls, new blueprints appear from cron scans

---

### Screen 5: MARKETING HUB (Content Warehouse)

**Purpose:** See content calendar, publishing schedule, and performance.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Factory Overview    │  📢 MARKETING HUB                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  CONTENT CALENDAR (Week View)                                       │
│  ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┐                │
│  │ Mon  │ Tue  │ Wed  │ Thu  │ Fri  │ Sat  │ Sun  │                │
│  ├──────┼──────┼──────┼──────┼──────┼──────┼──────┤                │
│  │ 🎬   │      │ 🎬   │      │ 🎬   │      │      │ Cherry         │
│  │ 📊   │ 🎬   │      │ 🎬   │      │      │ 📊   │ Unbloom        │
│  │      │      │ 📝   │      │      │      │      │ Held           │
│  └──────┴──────┴──────┴──────┴──────┴──────┴──────┘                │
│  🎬 = video  📊 = story  📝 = carousel                             │
│                                                                     │
│  PUBLISHED THIS WEEK                                                │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🎬 "Exposure Challenge Day 5" — Cherry — 340 views  🔥     │   │
│  │ 🎬 "Social Anxiety Myth #3" — Cherry — 892 views    🔥🔥   │   │
│  │ 📊 "5 Signs You Have Social Anxiety" — Cherry — 120 views   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ACCOUNT HEALTH                                                     │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐         │
│  │ @cherryapp     │ │ @usecherryapp  │ │ @webalign      │         │
│  │ 6 followers    │ │ 13 followers   │ │ 21 followers   │         │
│  │ 1,374 likes    │ │ 1,081 likes    │ │ 328 likes      │         │
│  │ 🟢 active      │ │ 🟢 active      │ │ 🟢 active      │         │
│  └────────────────┘ └────────────────┘ └────────────────┘         │
│                                                                     │
│  [+ Create Content]  [Import from Postiz]                           │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED (Marketing)                  [Filter ▾] [↻]      │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- Click calendar cell → content detail / creation modal
- "Create Content" → pick account, type, brief → assigns to Marketing Agent
- Account cards → expand with analytics
- Drag content between days to reschedule

---

### Screen 6: MY DESK (Personal Dashboard)

**Purpose:** Isaac's command center — decisions, focus blocks, personal notes.

**Layout:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  ← Factory Overview    │  👤 MY DESK                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  TODAY'S FOCUS                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 06:00–08:00 ✅ Cherry: Fix Postiz MCP + Content Pipeline     │   │
│  │ 08:15–10:15 🔄 Unbloom: Wire RevenueCat SDK                 │   │
│  │ 10:30–12:00 ⬜ Held: Store Listing + Screenshots             │   │
│  │ 12:00–12:30 🍜 Lunch                                        │   │
│  │ 13:00–15:00 ⬜ Chess Journal: Competitor Research            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  🔴 NEEDS YOUR DECISION (2)                                         │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 1. Cherry Content Calendar — Approve 5 posts for next week? │   │
│  │    Marketing agent prepared draft. [Approve] [Edit] [Reject]│   │
│  │                                                             │   │
│  │ 2. Held Screenshots — 5 screenshots ready for your review   │   │
│  │    [View] [Approve All] [Request Changes]                   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ⏳ WAITING ON (3)                                                  │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ • Dev Agent — RevenueCat SDK (since 08:15)                  │   │
│  │ • Research Agent — Chess Journal validation (since 14:15)    │   │
│  │ • Marketing Agent — TikTok batch 2 (since 12:00)            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  📝 QUICK NOTE                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ [Write a note...                                    ] [Save] │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  📅 UPCOMING                                                         │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Tomorrow: EAS Build for Held (needs RC products)            │   │
│  │ This week: Apple Developer account decision (blocks iOS)    │   │
│  │ Next week: Cherry 30-day metrics report                     │   │
│  └─────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────┤
│  📰 ACTIVITY FEED (All)                        [Filter ▾] [↻]      │
└─────────────────────────────────────────────────────────────────────┘
```

**Interactions:**
- Click focus block → expand details, mark complete, or extend
- Decision cards → inline approve/edit/reject without navigation
- Quick note → saves to work-log.md
- Waiting items → click to see agent status

---

### Screen 7: Task Detail Modal (Overlay on any screen)

**Purpose:** Full context on a single task.

**Layout:**

```
┌───────────────────────────────────────────────┐
│  📋 TASK #127                                  │
│  ───────────────────────────────────────────── │
│                                                │
│  Wire RevenueCat SDK                           │
│  App: Unbloom  │  Stage: LAUNCH  │  Assignee: Dev│
│                                                │
│  Description:                                  │
│  Integrate RevenueCat SDK into Expo app.       │
│  Configure products: monthly + yearly subs.    │
│  Test sandbox purchase flow.                   │
│                                                │
│  Status: ████████░░ IN PROGRESS (80%)          │
│                                                │
│  TIMELINE                                      │
│  ┌──────────────────────────────────────────┐ │
│  │ 08:15  Assigned to Dev Agent             │ │
│  │ 09:30  Dev: "Starting RC integration"    │ │
│  │ 11:00  Dev: "SDK installed, configuring" │ │
│  │ 14:32  Dev: "Wiring complete, testing"   │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  OUTPUTS                                       │
│  • PR #42: feat: add RevenueCat (pending)      │
│  • Test results: pending                       │
│                                                │
│  [Mark Complete] [Reassign] [Block] [Message] │
│                                                │
│  💬 COMMENTS (1)                               │
│  Dev: "Almost done, just need to test sandbox" │
│  [Add comment...]                              │
└───────────────────────────────────────────────┘
```

---

## 5. Data Model

### Core Entities

```json
// Agent (Worker)
{
  "id": "dev-agent",
  "name": "Ralph",
  "role": "Developer",
  "avatar": "👷",
  "status": "working",        // working | idle | blocked | meeting
  "capabilities": ["code", "debug", "deploy"],
  "current_task": "task-127",
  "capacity": { "max": 3, "active": 2 },
  "stats": { "completed": 47, "failed": 2 },
  "apps": ["unbloom", "held"]
}

// App (Production Line)
{
  "id": "unbloom",
  "name": "Unbloom",
  "stage": "launch",
  "category": "addiction-recovery",
  "monetization": "subscription",
  "health": "amber",         // green | amber | red
  "accounts": [],
  "metrics": {
    "downloads": 0,
    "revenue": 0,
    "content_per_week": 0
  }
}

// Task (Assembly Item)
{
  "id": "task-127",
  "title": "Wire RevenueCat SDK",
  "description": "Integrate RevenueCat SDK...",
  "app_id": "unbloom",
  "stage": "launch",
  "assignee": "dev-agent",
  "status": "in_progress",   // todo | in_progress | done | blocked
  "priority": "high",
  "progress": 80,
  "created_at": "2026-06-26T08:15:00Z",
  "deadline": "2026-06-26T18:00:00Z",
  "outputs": [],
  "comments": []
}

// Activity Event
{
  "id": "evt-4521",
  "type": "task_completed",
  "agent_id": "dev-agent",
  "app_id": "unbloom",
  "message": "Dev Agent completed RevenueCat SDK wiring",
  "timestamp": "2026-06-26T14:32:00Z",
  "metadata": { "task_id": "task-127" }
}

// Research Report
{
  "id": "research-003",
  "title": "ADHD Focus Coach Market Analysis",
  "niche": "adhd-focus",
  "status": "validating",     // queued | validating | complete | promoted
  "urgency": 4.5,
  "tam": 3400000,
  "gaps_found": 7,
  "score": null,
  "promoted_to": null,
  "created_at": "2026-06-26T14:15:00Z",
  "completed_at": null,
  "report_path": null
}

// Content Calendar Item
{
  id: "cc-001",
  "app_id": "cherry",
  "account_id": "cherrysocialanxiety",
  "type": "video",          // video | story | carousel
  "title": "Exposure Challenge Day 5",
  "brief": "Show the exposure exercise...",
  "scheduled_at": "2026-06-27T12:00:00Z",
  "published_at": null,
  "postiz_id": null,
  "status": "scheduled",     // draft | scheduled | published | failed
  "metrics": { "views": 0, "likes": 0, "shares": 0 }
}

// Marketing Account
{
  "id": "cherrysocialanxiety",
  "app_id": "cherry",
  "platform": "tiktok",
  "handle": "cherrysocialanxiety",
  "followers": 13,
  "total_likes": 1081,
  "videos": 50,
  "views": 5642,
  "posts_this_week": 25,
  "published_this_week": 10,
  "status": "active",
  "content_lane": "social-anxiety"
}
```

---

## 6. API Endpoints

### Agent-Facing (POST — agents call these)

| Endpoint | Method | Body | Description |
|----------|--------|------|-------------|
| `/api/health` | GET | — | Dashboard alive check |
| `/api/tasks/:id/status` | POST | `{ status, progress, message }` | Agent reports task progress |
| `/api/tasks/:id/complete` | PR | `{ output_url, summary }` | Agent marks task done |
| `/api/tasks/:id/block` | POST | `{ reason }` | Agent marks task blocked |
| `/api/agents/:id/heartbeat` | POST | `{ status, current_task }` | Agent check-in |
| `/api/events` | POST | `{ type, message, app_id }` | Log activity event |

### User-Facing (GET — dashboard UI calls these)

| Endpoint | Method | Params | Returns |
|----------|--------|--------|---------|
| `/api/overview` | GET | — | Full factory overview (agents, apps, health) |
| `/api/apps` | GET | — | All apps with pipeline state |
| `/api/apps/:id` | GET | — | Single app detail (pipeline + tasks + metrics) |
| `/api/agents` | GET | — | All agents with status |
| `/api/agents/:id` | GET | — | Single agent detail |
| `/api/tasks` | GET | `?app_id=&agent_id=&stage=&status=` | Filtered task list |
| `/api/activity` | GET | `?app_id=&agent_id=&type=&limit=` | Activity feed |
| `/api/research` | GET | — | Research blueprints + reports |
| `/api/research` | POST | `{ query, niche }` | Submit research query |
| `/api/research/:id/validate` | POST | `{ blueprint_id }` | Kick off validation |
| `/api/research/:id/progress` | POST | `{ step, status, message }` | Agent progress update |
| `/api/research/:id/complete` | POST | `{ score, report_path }` | Agent completes report |
| `/api/research/:id/promote` | POST | — | Promote to ideation |
| `/api/marketing` | GET | `?app_id=` | Content calendar + account health |
| `/api/marketing/schedule` | POST | `{ app_id, account_id, type, date, brief }` | Schedule content |
| `/api/marketing/:id/publish` | POST | `{ content_id }` | Publish via Postiz |
| `/api/marketing/:id/approve` | POST | — | Isaac approves content |
| `/api/personal` | GET | — | My Desk data (decisions, focus, waiting) |
| `/api/personal/note` | POST | `{ text }` | Save quick note to work-log.md |
| `/api/personal/focus` | POST | `{ app_id, start, end }` | Add focus block |

### Admin (POST — dashboard UI triggers these)

| Endpoint | Method | Body | Description |
|----------|--------|------|-------------|
| `/api/tasks` | POST | `{ title, app_id, stage, assignee, deadline }` | Create task |
| `/api/tasks/:id/assign` | POST | `{ agent_id }` | Reassign task |
| `/api/apps/:id/advance` | POST | — | Advance app to next stage |
| `/api/agents` | POST | `{ name, role, capabilities }` | Hire new agent |
| `/api/research` | POST | `{ query, niche }` | Submit research query |
| `/api/marketing/schedule` | POST | `{ app_id, content_type, date, brief }` | Schedule content |

---

## 7. Integration Architecture

### How Agents Report Status (Chosen: Option A — Direct API POST)

**Why Option A is best:**
1. Hermes agents already have `terminal` tool (can `curl`)
2. No changes to Hermes core needed
3. Standard REST API — any agent framework can integrate
4. Real-time — no polling delay
5. Alex Finn proved this pattern works (his agents report to Mission Control)

**How it works in practice:**

```
Hermes Agent completes a step
  → Agent's SKILL.md instructs: "When you complete a task, POST to the dashboard"
  → Agent runs: curl -X POST http://localhost:3000/api/tasks/task-127/complete \
       -H "Content-Type: application/json" \
       -d '{"summary": "RevenueCat SDK wired and tested in sandbox"}'
  → Dashboard receives, updates UI via WebSocket
  → Isaac sees real-time update
```

**Agent Prompt Template (added to each agent's context):**

```markdown
## Dashboard Reporting
When you start, complete, or get blocked on a task:
- Start: curl -X POST http://localhost:3000/api/tasks/{task_id}/status -d '{"status":"in_progress","message":"Starting work"}'
- Progress: curl -X POST http://localhost:3000/api/tasks/{task_id}/status -d '{"status":"in_progress","progress":50,"message":"Halfway done"}'
- Complete: curl -X POST http://localhost:3000/api/tasks/{task_id}/complete -d '{"summary":"Done","output_url":"..."}'
- Block: curl -X POST http://localhost:3000/api/tasks/{task_id}/block -d '{"reason":"Waiting on X"}'
```

### Data Sync Strategy

| Source | Sync Method | Frequency | Triggered By |
|--------|-------------|-----------|--------------|
| `registry.json` | File watcher (chokidar) | Every 5 min | Cron |
| `PIPELINE.md` | File watcher | Every 5 min | Cron |
| `work-log.md` | File watcher | Every 1 hour | Cron |
| Agent task status | Direct API POST | Real-time | Agent action |
| Postiz content | HTTP API poll | Every 1 hour | Cron |
| RevenueCat | HTTP API poll | Every 12 hours | Cron |
| Hermes cron output | Read cron stdout | After each run | Cron completion |

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    HERMES FACTORY FLOOR                         │
│                     Next.js (port 3000)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  React Frontend  │  API Routes  │  WebSocket Server       │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Sync Layer (chokidar file watchers + HTTP pollers)       │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  SQLite (local) — agents, tasks, activity, events         │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
         │                    │                    │
    ┌────▼────┐         ┌────▼────┐         ┌────▼────┐
    │ File    │         │ Hermes  │         │ External│
    │ System  │         │ Agents  │         │ APIs    │
    │         │         │         │         │         │
    │ registry│         │ POST to │         │ Postiz  │
    │ pipeline│         │ /api/*  │         │ Revenue │
    │ worklog │         │         │         │ Cat     │
    └─────────┘         └─────────┘         └─────────┘
```

---

## 8. MVP Scope (What We Build First)

### Full Build (No Placeholders)

Every screen ships complete on day one. No "coming soon" panels, no static stubs. If a screen depends on external data that isn't wired yet (e.g., Postiz API), the UI is fully built and shows the last-known data from local files with a "live in 1 hour" indicator until sync fills in.

| Screen | Data Source | Status |
|--------|-------------|--------|
| Factory Overview (Home) | registry.json + PIPELINE.md files | ✅ Full build |
| App Detail (Pipeline view) | registry.json + tasks table | ✅ Full build |
| Agent Roster | agents table + agent API POST | ✅ Full build |
| Activity Feed | activities table (agent API + file watchers) | ✅ Full build |
| Task Detail Modal | tasks table | ✅ Full build |
| Research Lab | research_reports table + research pipeline skill | ✅ Full build |
| Marketing Hub | Postiz MCP + content_calendar table | ✅ Full build |
| My Desk | tasks + agents + work-log.md | ✅ Full build |

### Research Lab — Full Build Detail

**Data source:** Research reports are generated by the `app-studio-research-pipeline` skill (Market Scan → Review Mining → Gap Identification → Concept Brief → Validation). Reports are saved as markdown files under `/opt/data/apps/<app-name>/research/` and parsed into the `research_reports` table.

**Full functionality:**
- Conveyor belt scrolling through blueprints sorted by urgency score
- Each blueprint card shows: TAM, gap count, audience, viral hook idea, monetization model
- "Validate" kicks off the research agent via the `app-studio-research-pipeline` skill — progress updates stream to dashboard via agent API POST
- "Quick Peek" opens a modal with 3-paragraph executive summary generated from the concept brief
- Completed reports show score (X/10), promotion status, and link to full report
- "Promote to Ideation" creates a new app entry in the pipeline at DESIGN stage, auto-creates research folder structure
- "New Research Query" opens a modal where Isaac types a custom query — research agent picks it up

**Research agent integration:**
```
Dashboard "Validate" clicked for blueprint "ADHD Focus Coach"
  → Dashboard POST /api/research/validate { blueprint_id: "adhd-coach" }
  → Research Agent (via app-studio-research-pipeline skill) starts 5-step process
  → Agent POST /api/research/{id}/progress { step: 1, status: "scanning competitors" }
  → Agent POST /api/research/{id}/progress { step: 2, status: "mining reviews" }
  → ...
  → Agent POST /api/research/{id}/complete { score: 8.7, report_path: "..." }
  → Dashboard updates research_reports table, UI shows completed report
```

### Marketing Hub — Full Build Detail

**Data source:** Postiz MCP API (`https://social.havencompanion.app/api/mcp/...`) provides content calendar, publishing status, and account metrics. Data polled hourly and stored in `content_calendar` and `marketing_accounts` tables.

**Full functionality:**
- Week-view content calendar with drag-and-drop (via @dnd-kit)
- Each cell shows a colored icon by content type: 🎬 video, 📊 story, 📝 carousel
- Click cell → content detail modal with title, account, type, scheduled time, status
- "Published this week" list shows content pulled from Postiz with metrics (views, likes, shares)
- Account health cards (from registry.json `accounts[]`): follower count, total likes, posts this week
- "Create Content" modal: pick account, type, date, write brief → creates task assigned to Marketing Agent
- Account cards expand to show 7-day performance graph (sparkline views/likes)

**Marketing agent integration:**
```
Isaac creates content: "TikTok video for Cherry, tomorrow 12:00"
  → Dashboard POST /api/marketing/schedule { app_id: "cherry", type: "video", date: "2026-06-27T12:00:00Z", brief: "..." }
  → Marketing Agent receives task, creates content draft via Postiz
  → Agent POST /api/tasks/{id}/status { progress: 50, message: "Draft ready" }
  → Isaac reviews in dashboard, clicks "Approve to Post"
  → Agent POST /api/marketing/publish { content_id: "..." }
  → Dashboard polls Postiz API hourly for published status + metrics
```

### My Desk — Full Build Detail

**Data source:** Agents table (for waiting-on), tasks table (for decisions), JARVIS calendar (for focus blocks), work-log.md (for notes).

**Full functionality:**
- Focus blocks pulled from JARVIS calendar (or manually added), color-coded by app
- Click block → expand to see block details, mark complete, extend time
- Decisions list: tasks where `assignee = "isaac"` and `status = "pending_approval"` — inline approve/edit/reject
- Waiting-on list: tasks assigned to agents where `status = "blocked"` or `deadline < now` — click to see agent status
- Quick note: markdown text area, saves to `work-log.md` with timestamp
- Upcoming section: reads JARVIS calendar for next 3 days, surfaces milestone deadlines
- Keyboard shortcut: `Cmd+N` for quick note, `Cmd+D` to see decisions

---

## 9. Technical Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 15 (App Router) | Alex Finn proved this works; great DX; Vercel-ready |
| Language | Type | Safety for data model |
| Database | SQLite (better-sqlite3) | Zero config, local, fast enough for single-user |
| Styling | Tailwind CSS 4 | Rapid UI development |
| Realtime | Server-Sent Events (SSE) | Simpler than WebSocket, sufficient |
| File Watching | chokidar | Mature Node.js file watcher |
| Icons | lucide-react | Clean, consistent |
| Animations | Framer Motion | Game-like feel |

---

## 10. File Structure

```
/opt/data/apps/operator-dashboard/
├── PRD.md                          # This document
├── scope-research.md               # Research findings
├── user-flows-functions.md          # User flows + functions
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (sidebar + main)
│   │   ├── page.tsx                # Factory Overview (home)
│   │   ├── api/
│   │   │   ├── health/route.ts
│   │   │   ├── overview/route.ts
│   │   │   ├── apps/route.ts
│   │   │   ├── apps/[id]/route.ts
│   │   │   ├── agents/route.ts
│   │   │   ├── agents/[id]/route.ts
│   │   │   ├── tasks/route.ts
│   │   │   ├── tasks/[id]/status/route.ts
│   │   │   ├── tasks/[id]/complete/route.ts
│   │   │   ├── tasks/[id]/block/route.ts
│   │   │   ├── activity/route.ts
│   │   │   ├── research/route.ts
│   │   │   ├── marketing/route.ts
│   │   │   └── personal/route.ts
│   │   ├── apps/[id]/page.tsx      # App Detail
│   │   ├── agents/page.tsx         # Agent Roster
│   │   ├── research/page.tsx       # Research Lab
│   │   ├── marketing/page.tsx      # Marketing Hub
│   │   └── desk/page.tsx           # My Desk
│   ├── components/
│   │   ├── factory/
│   │   │   ├── ProductionLine.tsx
│   │   │   ├── PipelineBar.tsx
│   │   │   ├── WorkerStation.tsx
│   │   │   └── ActivityFeed.tsx
│   │   ├── tasks/
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskDetail.tsx
│   │   │   └── taskCreate.tsx
│   │   ├── agents/
│   │   │   ├── AgentCard.tsx
│   │   │   └── AgentDetail.tsx
│   │   ├── research/
│   │   │   ├── BlueprintCard.tsx
│   │   │   ├── ResearchProgress.tsx
│   │   │   └── ReportModal.tsx
│   │   ├── marketing/
│   │   │   ├── ContentCalendar.tsx
│   │   │   ├── AccountCard.tsx
│   │   │   ├── ContentModal.tsx
│   │   │   └── Sparkline.tsx
│   │   ├── personal/
│   │   │   ├── FocusBlock.tsx
│   │   │   ├── DecisionCard.tsx
│   │   │   └── WaitingList.tsx
│   │   └── shared/
│   │       ├── StatusDot.tsx
│   │       ├── HealthBadge.tsx
│   │       └── ProgressBar.tsx
│   ├── lib/
│   │   ├── db.ts                   # SQLite connection
│   │   ├── sync/
│   │   │   ├── registry.ts         # registry.json watcher
│   │   │   ├── pipeline.ts         # PIPELINE.md watcher
│   │   │   └── worklog.ts          # work-log.md watcher
│   │   ├── agents/
│   │   │   └── reporter.ts         # Agent prompt template generator
│   │   └── types.ts                # TypeScript interfaces
│   └── data/
│       └── factory.db              # SQLite database
└── public/
    └── favicon.ico
```

---

## 11. Success Metrics

| Metric | Target | How Measured |
|--------|--------|-------------|
| Dashboard loads in | < 2 seconds | Lighthouse TTI |
| Agent status accuracy | > 90% | Agent self-report vs reality |
| Isaac's daily check time | < 2 minutes | Self-reported |
| Tasks tracked | All active tasks in system | Count vs manual audit |
| Zero Hermes changes | 0 lines modified in /opt/hermes | Git diff |
| All 8 screens functional | 100% interactive | Manual QA |
| Research agent integration | End-to-end: validate → report → promote | Integration test |
| Marketing agent integration | End-to-end: schedule → approve → publish | Integration test |

---

## 12. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Agents forget to report status | Stale dashboard data | Dashboard marks agent "stale" after 30min no contact; gentle reminder prompt |
| Isaac doesn't use it after build | Wasted effort | Game-like feel + daily digest notification to drive habit |
| File watchers miss events | Data inconsistency | 5-minute full-sync cron as fallback |
| SQLite concurrent write conflicts | Data loss | WAL mode + single-writer pattern |
| Postiz/RevenueCat API changes | Broken integrations | Graceful degradation — show "unavailable" not error |

---

## 13. Next Steps

1. **Isaac reviews this PRD** — confirm screens, flows, scope
2. **Build MVP** — Factory Overview + App Detail + Agent Roster + Task Modal
3. **Test with real data** — wire up registry.json + PIPELINE.md sync
4. **Deploy locally** — port 3000, alongside Hermes on 8080
5. **Add agent reporting** — update agent prompts to POST to dashboard
6. **Iterate** — add Research Lab, Marketing Hub, My Desk in V1

---

*End of PRD v1.0*
