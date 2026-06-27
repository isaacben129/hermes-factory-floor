# Operator Dashboard — User Flows & Functions

> Date: 2026-06-26 | Status: Pre-PRD definition
> Visual metaphor: **Factory floor** (agents = workers, tasks = items on assembly line, apps = products being built)

---

## 1. User Flows

### Flow 1: The Morning Check (Daily, 2 min)

```
Isaac opens dashboard (URL or Telegram command)
  → Lands on FACTORY OVERVIEW
  → Sees each app as a "production line" with status:
      🟢 Cherry: Running (12 tasks in progress, 3 completed today)
      🟡 Held: Blocked (waiting on RevenueCat setup)
      🔴 Unbloom: Idle (no tasks assigned)
      ⚪ Chess Journal: Empty (needs ideation)
  → Scans ACTIVITY FEED on right sidebar:
      "Cherry posted 3 TikToks at 08:00"
      "Held agent completed store listing draft at 07:30"
      "Research agent found 5 competitor gaps at 06:00"
  → Clicks into Held production line to see details
```

### Flow 2: Assigning a Task (Ad hoc, 30 sec)

```
Isaac navigates to UNBLOOM production line
  → Sees current stage: LAUNCH (blocked)
  → Clicks "Assign Task" button
  → Modal opens with task templates:
      [ ] Wire RevenueCat SDK
      [ ] Generate App Store screenshots
      [ ] Write store listing copy
      [ ] Submit to Google Play
  → Selects "Wire RevenueCat SDK"
  → Assigns to: Dev Agent (auto-suggested based on role)
  → Sets deadline: Today 18:00
  → Clicks ASSIGN
  → Dashboard updates: Dev Agent card now shows "Wiring RevenueCat SDK" with progress bar
  → Activity feed logs: "Task assigned: Wire RevenueCat SDK → Dev Agent"
```

### Flow 3: Agent Progress Update (Automated, 0 sec human time)

```
Hermes agent completes a step (e.g., RevenueCat SDK wired)
  → Agent calls dashboard API: POST /api/tasks/:id/complete
  → Dashboard auto-moves task to next stage: "Testing"
  → Dev Agent card updates: "RevenueCat SDK ✅ → Testing in progress"
  → Activity feed: "Dev Agent completed RevenueCat SDK wiring (14:32)"
  → If next step needs human approval (e.g., submit to GP), Isaac gets Telegram notification
```

### Flow 4: Pipeline Deep Dive (Weekly review, 5 min)

```
Isaac clicks "Cherry" production line
  → Opens APP DETAIL view
  → Sees full 8-stage pipeline:
      ✅ Ideation → ✅ Validation → ✅ Design → ✅ Build → ✅ LAUNCH → 🔄 MARKET → ⬜ Analyze → ⬜ Iterate
  → Current stage: MARKET
  → Sees sub-tasks in MARKET:
      Content pipeline: 3/5 posts published this week
      ASO ranking: #47 → #32 (improving)
      Viral hook test: 2.3% share rate (below target 5%)
  → Clicks "Content Pipeline" sub-section
  → Sees scheduled posts, published posts, engagement metrics
  → Clicks "Assign Content Task" → picks "Create 3 TikTok videos for Cherry Week 22"
  → Assigns to Marketing Agent
```

### Flow 5: Research Mode (Ideation, 10 min)

```
Isaac clicks "New Product" button on factory overview
  → Dashboard switches to RESEARCH VIEW
  → Sees market gaps as "blueprints" on a conveyor belt:
      "AI therapy journal — 4.2/5 urgency, $2.1M TAM"
      "Couples habit tracker — 3.8/5 urgency, $800K TAM"
      "ADHD focus coach — 4.5/5 urgency, $3.4M TAM"
  → Clicks on "ADHD focus coach" blueprint
  → Opens concept brief: target audience, competitor landscape, viral hook ideas
  → Clicks "Validate This Concept"
  → Research Agent starts validation process (background)
  → Dashboard shows Research Agent card: "Validating ADHD Focus Coach concept..."
  → When done, Isaac gets notification with validation report
```

### Flow 6: Personal Dashboard (Quick glance, 30 sec)

```
Isaac clicks "My Desk" tab
  → Sees personal productivity view:
      Today's focus blocks: 3 scheduled, 1 completed
      Next block: 08:15–10:15 (Unbloom RC wiring)
      Open decisions: 2 (approve Cherry content calendar, review Held screenshots)
      Waiting on: Dev Agent (RevenueCat), Marketing Agent (3 TikToks)
  → Clicks "Approve" on Cherry content calendar
  → Marketing Agent gets unblocked
```

### Flow 7: Agent Meeting / Sync (Triggered, 1-5 min)

```
Dashboard detects 3+ agents have related tasks
  → Shows "Meeting Available" notification
  → Isaac clicks to view: "Cherry team sync — Content + Dev + Marketing"
  → Dashboard shows meeting transcript:
      Content: "Scheduled 3 posts, need 2 more for this week"
      Dev: "API is ready, waiting on screenshots for store listing"
      Marketing: "Can repurpose Dev's feature demo as content"
  → Isaac approves auto-generated action items:
      [ ] Marketing to create feature demo video (assign to Marketing Agent)
      [ ] Dev to provide screenshot assets (assign to Dev Agent)
  → Meeting logged, agents resume work
```

### Flow 8: End of Day Review (Automated, 21:30)

```
Dashboard auto-generates daily summary at 21:30
  → Activity feed shows "Day Complete"
  → Summary card appears:
      "Today: 4 tasks completed, 2 blocked, 1 new assigned"
      "Cherry: 3 TikToks posted (+1200 views), store listing draft complete"
      "Unbloom: RevenueCat SDK wired ✅, screenshots pending"
      "Held: Store listing copy complete, awaiting GP submission"
  → Isaac reviews, adds personal note: "Tomorrow focus: Held GP submit + Cherry content"
  → Dashboard schedules tomorrow's priorities
```

---

## 2. Core Functions (What the System Must Do)

### 2.1 Agent Management

| Function | Description | Priority |
|----------|-------------|----------|
| `register_agent(name, role, capabilities, app_id)` | Create a new agent worker on the factory floor | P0 |
| `get_agent_status(agent_id)` | Current status: idle, working, blocked, meeting | P0 |
| `assign_task(agent_id, task_id)` | Assign a task to an agent | P0 |
| `get_agent_workload(agent_id)` | List all tasks assigned to agent, with status | P0 |
| `update_agent_status(agent_id, status)` | Agent self-reports status change | P0 |
| `spawn_sub_agent(parent_agent_id, role, task)` | Create a temporary worker for a specific job | P1 |
| `retire_agent(agent_id)` | Remove agent from active roster | P2 |

### 2.2 Task Management

| Function | Description | Priority |
|----------|-------------|----------|
| `create_task(title, description, app_id, stage, assignee, deadline)` | Create a new task card | P0 |
| `update_task_status(task_id, status)` | Move task to next stage (todo → doing → done) | P0 |
| `move_task(task_id, new_stage)` | Move task to a specific pipeline stage | P0 |
| `list_tasks(filters)` | Filter tasks by app, agent, stage, status | P0 |
| `complete_task(task_id, output)` | Mark task done with output artifact | P0 |
| `block_task(task_id, reason)` | Mark task as blocked with reason | P0 |
| `assign_task(task_id, agent_id)` | Reassign task to different agent | P0 |
| `get_task_history(task_id)` | Full audit log of task lifecycle | P1 |
| `bulk_create_tasks(tasks[])` | Create multiple tasks at once (e.g., stage entry) | P1 |
| `duplicate_task(task_id)` | Clone a task for reuse | P2 |

### 2.3 Pipeline Management

| Function | Description | Priority |
|----------|-------------|----------|
| `get_pipeline(app_id)` | Full pipeline state for an app | P0 |
| `advance_stage(app_id)` | Move app to next pipeline stage (gate pass) | P0 |
| `regress_stage(app_id)` | Move app back to previous stage | P1 |
| `get_stage_gate(app_id, stage)` | Check if gate criteria are met | P0 |
| `list_all_pipelines()` | Overview of all app pipelines | P0 |
| `get_portfolio_health()` | Aggregate RAG status across all apps | P0 |

### 2.4 Activity Feed

| Function | Description | Priority |
|----------|-------------|----------|
| `log_event(type, message, agent_id, app_id)` | Add event to feed | P0 |
| `get_activity_feed(filters)` | Recent events, filterable by app/agent/type | P0 |
| `subscribe_to_feed(callback)` | Real-time stream (WebSocket/SSE) | P0 |
| `clear_old_events(days)` | Retention: delete events older than N days | P2 |

### 2.5 Research Functions

| Function | Description | Priority |
|----------|-------------|----------|
| `submit_research_query(query, niche)` | Kick off a research task | P1 |
| `get_research_status(query_id)` | Check progress of ongoing research | P1 |
| `list_research_reports()` | All completed research reports | P1 |
| `approve_research_report(report_id)` | Isaac approves research outcome | P1 |
| `promote_to_ideation(report_id)` | Move research to ideation stage | P1 |

### 2.6 Marketing Functions

| Function | Description | Priority |
|----------|-------------|----------|
| `schedule_content(app_id, content_item)` | Add to content calendar | P1 |
| `get_content_calendar(app_id)` | View scheduled/published content | P1 |
| `publish_content(app_id, content_id)` | Mark content as published (via Postiz) | P1 |
| `get_content_performance(content_id)` | Metrics for published content | P1 |
| `assign_content_task(app_id, task)` | Assign content creation to marketing agent | P1 |

### 2.7 Personal Dashboard Functions

| Function | Description | Priority |
|----------|-------------|----------|
| `get_today_focus_blocks()` | Today's scheduled focus blocks | P1 |
| `get_open_decisions()` | Decisions waiting on Isaac | P1 |
| `get_waiting_on()` | Tasks where Isaac is blocking others | P1 |
| `approve_decision(decision_id)` | Isaac makes a decision | P1 |
| `add_personal_note(text, timestamp) | Journal entry | P2 |
| `get_daily_summary(date)` | End-of-day auto-summary | P1 |

### 2.8 Meeting / Sync Functions

| Function | Description | Priority |
|----------|-------------|----------|
| `detect_sync_needed(app_id)` | Detect if agents need to meet | P2 |
| `initiate_meeting(agent_ids, context)` | Start a sync meeting | P2 |
| `log_meeting_transcript(meeting_id, transcript)` | Store meeting output | P2 |
| `generate_action_items(meeting_id)` | Auto-extract action items | P2 |

### 2.9 Data / API Integration

| Function | Description | Priority |
|----------|-------------|----------|
| `sync_from_registry()` | Pull data from `/opt/data/apps/registry.json` | P0 |
| `sync_from_worklog()` | Parse work-log.md for historical events | P1 |
| `sync_from_hermes_cron()` | Read Hermes cron job output | P1 |
| `sync_from_postiz()` | Pull content calendar + metrics from Postiz | P1 |
| `sync_from_revenuecat()` | Pull revenue/subscription data | P2 |
| `export_dashboard_snapshot()` | JSON snapshot of full dashboard state | P1 |

---

## 3. Data Sources → Live Data Strategy

The dashboard needs to pull from multiple sources. Here's the integration map:

| Source | Data | Access Method | Refresh |
|--------|------|---------------|---------|
| `/opt/data/apps/registry.json` | App registry, accounts, status | File read (cron every 5min) | 5 min |
| `/opt/data/apps/PIPELINE.md` | Pipeline stages + gates | File read + parse markdown | 5 min |
| `/opt/data/apps/work-log.md` | Daily work log | File read + parse | 1 hour |
| Hermes cron output | Scheduled task results | Read cron stdout | After each cron |
| Postiz MCP | Content calendar, publishing | MCP API call | 1 hour |
| RevenueCat API | Revenue, subscriptions | REST API | 12 hours |
| Agent self-reports | Task progress, status | POST to dashboard API | Real-time |
| Isaac's decisions | Approvals, personal notes | Dashboard UI input | Real-time |

### Integration Architecture (First Pass)

```
┌─────────────────────────────────────────────┐
│           Next.js Dashboard (port 3000)      │
│  ┌─────────┐  ┌──────────┐  ┌────────────┐  │
│  │  React   │  │  API     │  │  WebSocket │  │
│  │  UI      │  │  Routes  │  │  Server    │  │
│  └─────────┘  └────┬─────┘  └────────────┘  │
│                     │                         │
│              ┌──────┴──────┐                  │
│              │  Sync Layer │                  │
│              └──────┬──────┘                  │
└─────────────────────┼───────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
   ┌────▼────┐  ┌─────▼────┐  ┌────▼────┐
   │ File    │  │ Hermes   │  │ External│
   │ Watcher │  │ HTTP API │  │ APIs    │
   │ (cron)  │  │ (8080)   │  │ (Postiz,│
   │         │  │          │  │  RC)    │
   └─────────┘  └──────────┘  └─────────┘
```

**Key insight:** The dashboard is a **read-only consumer** of Hermes data (mostly). Agents also **POST** task updates back to the dashboard. Hermes doesn't need to be modified — the dashboard reads files that Hermes already writes, and accepts API calls from agents.

---

## 4. MVP vs V1 Feature Cut

### MVP (Week 1-2): "Factory Floor v0.1"

**User flows:** #1 (Morning Check), #2 (Assign Task), #3 (Agent Progress), #4 (Pipeline Deep Dive)

**Functions in MVP:**
- Agent: register, status, assign, workload
- Task: create, update status, move, list, complete, block
- Pipeline: get, advance/regress, list all, portfolio health
- Activity: log, get feed, real-time sync
- Data: sync from registry.json + PIPELINE.md

**Out of MVP (V1):**
- Research functions
- Marketing functions
- Personal dashboard
- Meeting/sync
- RevenueCat integration
- Agent self-registration via API

---

## 5. Open Questions for Integration

1. **How do agents report status?** 
   - Option A: Agents POST to dashboard API directly (`curl localhost:3000/api/tasks/:id/status`)
   - Option B: Dashboard reads Hermes session logs (passive, no agent cooperation needed)
   - Option C: Hermes cron job writes a status file that dashboard reads

2. **Where does the dashboard live?**
   - Same machine (port 3000, alongside Hermes on 8080)
   - Separate VPS with Supabase cloud storage

3. **Authentication?**
   - None (local-only, Isaac-only)
   - Simple API key (if agents need to POST)

---

## Next Step

Review this document. Once flows and functions feel right, we write the PRD with wireframes and technical spec.
