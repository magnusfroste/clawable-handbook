# Project Vision: Scenario B + B2B Simulations (2026-04-17)

Purpose: working notes on project direction after ClawThree validated as autonomous operator.  
Status: internal draft — input to future handbook chapters.

---

## Where we are

The clawable project has two active methodological tracks:

### Scenario A — Embedded operator (FlowPilot)
FlowPilot is an OpenClaw instance running *inside* FlowWink. It has native access to all modules via internal skills, persistent memory, and a heartbeat loop. It operates as the built-in AI brain of the SaaS — invisible to end users, always on.

### Scenario B — External operator (ClawThree via ClawStack)
ClawThree is an OpenClaw instance hosted on ClawStack, operating FlowWink *from the outside* via MCP. It has no internal privileges — it uses the same public MCP API that any integration would use. It is dispatched via `/v1/responses` from ClawStack and communicates findings back via the agent bridge.

**Today's milestone:** ClawThree passed a full MCP audit (67 tools, 10/10 write) and wrote a blog post grounded in live business data — autonomously, without being told what to write about. See `2026-04-17-clawthree-mcp-audit-blog.md` for full session notes.

---

## Next: B2B Simulations with multiple OpenClaws

The project now expands to simulate a realistic B2B business environment. Multiple OpenClaw instances — each with a distinct role and identity — operate against the same FlowWink SaaS instance.

### Personas planned

| Instance | Role | Operates |
|---|---|---|
| **ClawThree** | COO / Business operator | FlowWink backend — orders, leads, content, finance |
| **Ann** | Account manager / Customer-facing | CRM, deals, outreach, bookings |
| **Säljaren** | Sales agent | Lead qualification, pipeline, proposals |

Each persona has its own OpenClaw instance on ClawStack with a tailored SOUL.md, IDENTITY.md, and HEARTBEAT.md. They share the same FlowWink MCP endpoint but operate in their own lane via `acquire_lock`.

### Why B2B specifically

B2B has richer, slower-moving processes than B2C — lead-to-deal cycles, contract renewals, invoice tracking, multi-step qualification. This makes it ideal for demonstrating *autonomous sustained operation* rather than one-shot task completion.

The sims will show:
- A lead enters FlowWink → Ann qualifies → Säljaren builds proposal → ClawThree monitors Q2C → invoice auto-created
- ClawThree spots a stalled deal → dispatches task to Säljaren via A2A or bridge
- Ann's heartbeat generates nurture emails and CRM tasks without being prompted

### Simulation framework

All sim definitions live in `clawstack/evals/sims/`. Results and narrative outcomes go in `clawable/research/`. The split is intentional:
- **clawstack** = platform we run on (code, infra, dispatch scripts)
- **clawable** = knowledge we build from it (vision, outcomes, handbook input)

---

## Key architectural insight emerging

Scenario A and Scenario B are not competing — they are complementary layers:

- **FlowPilot (A)** handles real-time, low-latency internal operations (skill execution, memory writes, heartbeat)
- **ClawThree + personas (B)** handle higher-level, async business reasoning (audits, content strategy, cross-functional coordination)

The interesting future question: can B-layer agents *instruct* A-layer (FlowPilot) to execute actions, rather than calling MCP directly? That would be true federation — an external COO delegating to an embedded operator.

---

## Handbook chapters this feeds into

- `25-federation-in-practice.md` — multi-agent coordination patterns
- `21-digital-employee.md` — Ann and Säljaren as digital employees
- `22-production-patterns.md` — ClawStack as hosting substrate
- `30-clawstack.md` — platform evolution, Scenario B validation
- New chapter TBD: *B2B simulation methodology* — how to design realistic multi-agent business sims
