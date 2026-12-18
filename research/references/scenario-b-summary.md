# Scenario B — External Operator Summary

> **Summary of `.kilo/plans/1776457768556-jolly-garden.md`**
> **Purpose:** Reference for handbook's new structure (Scenario B as primary example)

---

## Core Insight

**Scenario B:** OpenClaw (ClawThree) operates FlowWink externally via MCP skills.
**Scenario A:** FlowPilot (embedded) — now disabled as primary example.

**Why B is better for the handbook:**
- Lower integration friction
- Clearer process observability
- Works for **all SaaS** (not just FlowWink)
- Proves external brain can match/exceed embedded

---

## Three Layers of Evidence

1. **Statistical:** `the-automation-ceiling.md` — why automation isn't enough
2. **Empirical:** `2026-04-19-agent-vs-automation-live-proof.md` — FlowWink in production
3. **SIM scenarios:** 7 run + 6 planned (016-018) — Q2C, bank reconciliation, timesheet→invoice

---

## New Handbook Structure (B-first)

### Part I — Why (Strategic)
- The Automation Ceiling (new chapter)
- Live Proof: FlowWink production day
- Scenario B as primary example

### Part II — How to Think (Architecture)
- Embedded vs. Orchestrated (own chapter)
- Operator-Ready SaaS blueprint
- ClawStack multi-role model

### Part III — How to Build (Technical)
- Expose SaaS as skills/MCP
- Run operator roles (COO, visitor, QA, sales)
- Design, run, and score scenarios

### Part IV — Decision & Future
- External vs Embedded vs Hybrid selection matrix
- Enterprise outlook: vertical internal agents + horizontal operators
- 12-month adoption roadmap

---

## Hypotheses to Validate

**H1:** External OpenClaw operator performs at least as well as embedded for operational/business workflows
**H2:** For business stakeholders, Scenario B delivers faster perceived value due to lower friction and clearer observability

**Measurable Criteria:**
- Task completion reliability
- Data-grounded decision quality
- Recovery from tool/API failures
- Time-to-action and time-to-verification
- Security/compliance behavior in write operations
- Business utility score (can product/business teams understand and act on outcomes without deep platform tech)

---

## Next Steps

1. **Create canonical Scenario B research note** (no handbook editing yet)
2. **Define hypothesis + KPI/evaluation sheet** for A vs B testing
3. **Formalize "Operator-Ready SaaS" blueprint**
4. **Model ClawStack role topology** for Scenario B operations
5. **Build scenario portfolio** around FlowWink standard processes
6. **Prepare handbook mapping** (no editing yet)

---

## Key Source Files

| File | Status | Usage |
|-----|--------|-------|
| `research/the-automation-ceiling.md` | Draft ready | New chapter (Part I) |
| `research/2026-04-19-agent-vs-automation-live-proof.md` | Ready | Empirical evidence (Part I) |
| `research/clawstack/embedded-vs-orchestrated-autonomy.md` | Ready | Architecture chapter (Part II) |
| `research/flowwink/making-saas-agent-ready.md` | Ready | Operator-Ready blueprint (Part II) |
| `clawstack/evals/scenarios/*` | Ongoing | SIM evidence (Part IV) |

---

## Tone and Positioning

- **Open with OpenClaw as acceleration event** — it made agentic operation concrete and replicable
- **Framework: vertical vs horizontal agents**
  - Vertical: embedded, domain-deep operators inside SaaS/ERP stacks
  - Horizontal: external operators that run across systems via open protocols
- **Scenario B first** (external operator as entry point)
- **Then Scenario A** (embedded operator as optimization layer)
- **Conclude with dual-model future** — both are complementary, not ideological alternatives

---

## Risks and Controls

- **Risk:** Narrative drift between research files
  - **Control:** One canonical source note referenced everywhere
- **Risk:** Over-claiming "any SaaS" before sufficient evidence
  - **Control:** Tag claims as `validated`/`partial`/`hypothesis`
- **Risk:** Confusion between FlowPilot legacy and Scenario B language
  - **Control:** Strict terminology glossary in research artifacts

---

_Next: Create canonical Scenario B research note and KPI sheet._
