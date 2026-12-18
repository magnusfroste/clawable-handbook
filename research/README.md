# Research — The Agentic AI Handbook

> Source material, evidence base, and integration documentation behind [clawable.org](https://clawable.org).

---

## Directory Map

```
research/
├── chapters/          # Business Edition — 18 chapters + 4 appendices (source for /business)
├── clawstack/         # FlowWink ↔ Clawable integration documentation
├── flowwink/          # FlowWink SaaS platform research
├── references/        # Primary sources, live proof logs, operator notes
├── resources/         # Curated Agentic AI reading list & external links
└── archived/          # Superseded drafts, daily scans, process scaffolding
```

---

## `chapters/` — Business Edition source

18 numbered chapters (`00-foreword` → `18-your-role-in-this`) plus four appendices. These are the canonical manuscript files. The published edition lives at [clawable.org/business](https://clawable.org/business).

The Builder Edition source lives in `src/content/builder/` (Astro content collection, published at [clawable.org/builder](https://clawable.org/builder)).

---

## `clawstack/` — FlowWink ↔ Clawable integration

Operational and architectural documentation for the experiment described in Business Edition Ch03:

| File | What it covers |
|------|---------------|
| `AUTONOMOUS-OPERATORS.md` | Heartbeat config, MCP operator patterns, ClawThree as reference implementation |
| `openclaw-full-operator.md` | Copy-paste workspace files for an OpenClaw agent operating FlowWink via MCP |
| `openclaw-full-operator-objectives.md` | Business rules and severity thresholds behind each heartbeat check |
| `flowpilot-vs-clawone-access-gap.md` | What an external agent lacks vs native FlowPilot; access parity analysis |
| `embedded-vs-orchestrated-autonomy.md` | FlowPilot (embedded) vs Clawable (external) — strategic architecture comparison |
| `skills-taxonomy-saas-vs-agent.md` | FlowWink skills as both SaaS API surface and agent enablers — dual nature explained |

---

## `flowwink/` — FlowWink platform research

Architecture and design notes for the FlowWink SaaS ERP (the platform operated in the experiment):

| File | What it covers |
|------|---------------|
| `flowwink-saas-mcp-analysis.md` | MCP surface analysis — which FlowWink modules expose what |
| `making-saas-agent-ready.md` | What made FlowWink operable by an external agent |
| `agent-driven-development.md` | How FlowPilot dispatches Clawable via A2A (A2A loop, Builder Edition Ch24) |
| `feedback-loops.md` | How the agent improves its own operating environment |
| `openclaw-law.md` | The 10 design laws that govern agent architecture |
| `a2a-communication-model.md` | FlowWink-specific A2A implementation notes |
| `README.md` | FlowWink research index |

---

## `references/` — Primary sources & live proof

Raw evidence files and source material used to substantiate handbook claims:

| File | What it is |
|------|-----------|
| `2026-04-19-agent-vs-automation-live-proof.md` | The April 19 live proof log — timestamped findings from Clawable's first pass (€1.1M surfaced) |
| `2026-04-17-clawthree-mcp-audit-blog.md` | ClawThree MCP audit — pre-experiment operator setup notes |
| `external-research-summary.md` | Lovable/Steinberger research, endorsement context, Series B facts |
| `business-handbook-engagement.md` | Engagement strategy and positioning notes |
| `scenario-b-summary.md` | Canonical description of Scenario B (External Orchestrator via MCP) |
| `the-automation-ceiling.md` | Source notes for Ch02 — the automation ceiling thesis |
| `philosophy-soul-vs-company-identity.md` | Agent identity philosophy — SOUL.md vs company brand |

---

## `resources/` — Curated Agentic AI Reading List

`agentic-ai-reading-list.md` — The best primary sources, protocols, frameworks, reports, and case studies in the agentic AI space. Protocols (MCP, A2A), frameworks (OpenClaw, LangGraph, CrewAI), governance (OWASP, NIST), production cases (Klarna, Salesforce, Oracle), companion reading.

Maintained as a living document. [→ Read it](resources/agentic-ai-reading-list.md)

---

## `archived/` — Historical research

Superseded drafts, daily MCP ecosystem scans, deep-dives, and process scaffolding from the handbook development phase. Preserved as a record of how the handbooks came together — not load-bearing.

---

*This research base is open source under MIT. [clawable.org](https://clawable.org)*
