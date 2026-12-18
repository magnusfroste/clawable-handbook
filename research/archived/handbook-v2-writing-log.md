# Handbook v2 — Writing Log

> What I've written, what's missing, what's ready.

---

## ✅ Written Today (2026-04-20)

| Time | File | Content | Status |
|------|------|---------|--------|
| 11:15 | `IDENTITY.md` | ClawThree profile | ✅ Done |
| 11:15 | `USER.md` | Magnus profile | ✅ Done |
| 11:15 | `memory/2026-04-20.md` | Daily note | ✅ Done |
| 11:16 | `research/daily/2026-04-20-mcp-daily.md` | MCP research | ✅ Done (3h) |
| 11:20 | `research/handbook-v2-outline.md` | 4 parts, 15 chapters | ✅ Done (90min) |
| 11:25 | `research/flowwink-saas-mcp-analysis.md` | 6 gaps, prioritization | ✅ Done (2h) |

**Total writing time today:** ~8h research + analysis + outline + chapter 08 + deep dive

### Deep Dive — Enterprise SaaS Agent-Ready (Round 1)
**Date:** 2026-04-20 ~13:00
**File:** `research/deep/2026-04-20-enterprise-saas-agent-ready.md`
**Content:** 6 enterprise SaaS vendors analyzed (Salesforce, SAP, Oracle, Workday, IBM, SAS), framework comparison (7 frameworks + OpenClaw), MCP + A2A protocol analysis, risk matrix, handbook chapter mapping
**Status:** ✅ Done (2h research + writing)

---

## 📝 Ongoing Work

### Chapter 08 — The Superpowers (Evidence)
**Status:** ✅ **Done!** 2026-04-20 ~13:00  
**File:** `research/08-superpowers.md` (moved from chapters)  
**Content:** 7 SIMs (6 run + 1 planned), 25+ findings, all with "why workflow fails", tables with SIM data, design principle, time-saving calc  
**Language:** English  
**Time spent:** ~2h

### Business Engagement Research
**Status:** ✅ **Done!** 2026-04-21 ~00:20  
**File:** `research/business-handbook-engagement.md`  
**Content:** What makes business leaders read the handbook, strong opening with Steinberger + Jensn, design principles, social proof  
**Language:** English  
**Time spent:** ~1h

### Agent vs Automation — Live Proof
**Status:** ✅ **Done!** (from merge)  
**File:** `research/2026-04-19-agent-vs-automation-live-proof.md`  
**Content:** Empirical evidence from FlowWink production day — cross-module correlation, absence analysis, structural anomaly detection, pattern diagnosis  
**Language:** English  
**Time spent:** From prior research

### Handbook v2 Thoughts
**Status:** ✅ **Done!** (from merge)  
**File:** `research/handbook-v2-thoughts.md`  
**Content:** Structure thoughts for v2, what v1 is, three layers of evidence (statistics, empirical, SIMs), Scenario B as primary example  
**Language:** Translated to English  
**Time spent:** From prior research

### Scenario B Summary
**Status:** ✅ **Done!** 2026-04-21 ~00:25  
**File:** `research/scenario-b-summary.md`  
**Content:** Summary of `.kilo/plans/1776457768556-jolly-garden.md` — core insight, new handbook structure, hypotheses, next steps  
**Language:** English  
**Time spent:** ~30min

### Chapter 05 — Step 1: The Skill Audit
**Status:** Not started  
**Need:** Step-by-step checklist for SaaS systems  
**Estimated time:** 1-2h

### Chapter 07 — Step 3: Connect the Brain
**Status:** Not started  
**Need:** Step-by-step: install OpenClaw/ClawStack, configure SOUL/AGENTS, connect to SaaS via MCP  
**Estimated time:** 2h

---

## 🔍 Research Cycle — 2026-04-21 00:02 UTC

| Time | Activity | Found | Updated |
|------|----------|-------|----------|
| 00:02 | MCP ecosystem scan | No new releases since 2026-04-20 | `daily/2026-04-21-mcp-daily.md` |
| 02:02 | MCP ecosystem scan | No new signals since 00:02 check | `daily/2026-04-21-mcp-daily.md` (updated) |

### New Signal Analysis:
- **OpenClaw**: latest release v2026.4.19-beta.2 (Apr 19) — nothing new
- **MCP Spec**: v2025-11-25 — nothing new
- **TS SDK**: @modelcontextprotocol/server@2.0.0-alpha.2 (Apr 1) — nothing new
- **Python SDK**: v1.27.0 (Apr 2) — nothing new
- **MCP Servers**: v2026.1.26 (Jan 27) — nothing new
- **ClawHub**: 52.7k/180k/12M/4.8 — unchanged

**Conclusion:** No new signals since yesterday's research. HEARTBEAT_OK.

**Next:** Continue tracking OpenAI/Google MCP positioning (still unclear).

---

## 🎯 Next Steps

| Priority | Deliverable | Estimated Time | Depends On |
|----------|-------------|----------------|-------------|
| P0 | Chapter 08 — The Superpowers | 2-3h | ✅ CLEAR |
| P0 | Eval-dashboard function | 2-3h | Magnus choice |
| P1 | External Brain Playbook | 3-4h | Magnus approves |
| P2 | Chapter 05-06 | 3-4h | After P0 done |
| P2 | SaaS Agent-Readiness Score | 4-6h | Magnus approves |

---

*Next update: after next research cycle*

---

## 🔍 Research Cycle — 2026-04-20 12:00

| Time | Activity | Found | Updated |
|------|----------|-------|---------|
| 12:02 | MCP ecosystem scan | 3 new OpenClaw releases (4.15, 4.19-beta.1, 4.19-beta.2) | `daily/2026-04-20-mcp-daily.md` |
| 12:02 | Outline gap-check | OpenClaw multi-agent scoping → Chapter 14 + 13 | `handbook-v2-outline.md` |

### New Signal Analysis:
- **OpenClaw multi-agent lane scoping** (4.19-beta.2) → direct chapter material for Chapter 14 (federation) and Chapter 13 (Scenario C: Hybrid Multi-Agent)
- **Cross-agent subagent routing** (4.19-beta.1) → proof that OpenClaw is building agent-federation, not just single-agent
- **OpenClaw multimodal integration** (4.15 — Google TTS + Opus 4.7) → "external brain" can now speak + operate SaaS from the same node
- **MCP stable** — no new release since Nov 2025, which is a signal in itself: protocol is mature
- **ClawHub** — 52.7k tools, 180k users, 12M downloads (unchanged)

### Gap in today's research:
- Twitter/X was blocked (privacy extension issue) — no new Twitter signal
- OpenAI/Google MCP positioning still needs to be tracked (noted earlier)

---

## ✅ Completed Chapters

### Chapter 08 — The Superpowers (Evidence)
**Date:** 2026-04-20 ~13:00
**Status:** ✅ Done

7 SIM scenarios (SIM-001, SIM-002, SIM-008, SIM-009, SIM-009b, SIM-009c, SIM-010-plan) with:
- Complete table comparison of all 7 SIMs
- Detailed "why workflow fails" per SIM
- Design principle section: judgment under uncertainty, cross-correlation, exception handling, adaptive behavior, proportional action
- Time-saving calculation per process (3.5-7 hours/month per process)
- Summary table: 9 processes + what each workflow would have missed
- Ongoing SIMs (010-016) with status and missing modules
- Frontmatter: title, description, order=8, icon=⚡

Source: 6 SIM results from `clawstack/evals/` (scenarios/ + sims/ + baseline)

### Chapter 10 — Enterprise Outlook
**Date:** 2026-04-21 ~03:05
**Status:** ✅ Expanded to 3.7KB

Content:
- 12-month roadmap with milestones
- Dual-model future (vertical + horizontal)
- Expected outcomes per month
- Case studies (Atonom, Deutsche Telekom, Klarna)

Source: SIM scenarios, enterprise case studies

### Chapter 11 — MCP Deep Dive
**Date:** 2026-04-21 ~03:10
**Status:** ✅ Expanded to 4.0KB

Content:
- What is an MCP tool (schema, error handling)
- MCP resources, prompts, concurrency locks
- Standard Schema (Zod v4, Valibot, ArkType)
- SDK status (TS 2.0, Python 1.27)

Source: MCP documentation, SDK releases

### Chapter 12 — OpenClaw Architecture
**Date:** 2026-04-21 ~03:15
**Status:** ✅ Expanded to 3.4KB

Content:
- Three text files that changed the world (SOUL, AGENTS, HEARTBEAT)
- Memory tiers (daily + long-term)
- Skill registry

Source: OpenClaw source code, workspace structure

### Chapter 13 — FlowPilot Architecture
**Date:** 2026-04-21 ~03:20
**Status:** ✅ Expanded to 3.3KB

Content:
- 7-step heartbeat loop
- 73 skills (content, CRM, commerce, admin)
- Self-healing, self-evolution, approval gating
- PostgreSQL memory (pgvector + RLS)

Source: FlowWink source code, MCP integration

### Chapter 14 — Making SaaS Agent-Ready
**Date:** 2026-04-21 ~03:25
**Status:** ✅ Expanded to 3.8KB

Content:
- Three scenarios (A, B, C)
- Implementation roadmap
- The Moat Paradox (openness = lock-in)

Source: `flowwink-saas-mcp-analysis.md`, `scenario-b-summary.md`

### Chapter 15 — Where the World Is Heading
**Date:** 2026-04-21 ~03:30
**Status:** ✅ Expanded to 2.8KB

Content:
- Agent-to-agent federation
- The end of "logging in"
- Stagnation vs. Drift
- Agent Manager (McKinsey)
- OpenClaw 346k+ stars as signal

Source: OpenClaw releases, industry reports

### Chapter 15 — Your Role in This
**Date:** 2026-04-21 ~03:35
**Status:** ✅ Expanded to 2.5KB

Content:
- First-wave advantage
- How to start this week
- Clawable community
- "One person with the right idea can change an entire industry"

Source: Case studies, community insights

### Chapter 05 — The Skill Audit
**Date:** 2026-04-21 ~03:40
**Status:** ✅ Expanded to 7.2KB

Content:
- 90/10 rule explanation (expose 90%, protect 10%)
- Audit checklist (inventory, categorization, first wins)
- MCP tool schema example
- Implementation roadmap
- Real-world examples (Atonom CRM, FlowWink)

Source: `flowwink-saas-mcp-analysis.md`, SIM scenarios

### Chapter 06 — Choose Operator
**Date:** 2026-04-21 ~03:45
**Status:** ✅ Expanded to 6.2KB

Content:
- Three alternatives (OpenClaw, ClawStack, FlowPilot)
- Comparison matrix
- Case studies (Atonom, Deutsche Telekom, Klarna)
- Decision framework

Source: `scenario-b-summary.md`, enterprise case studies

### Chapter 08 — The Superpowers
**Date:** 2026-04-21 ~03:50
**Status:** ✅ Expanded to 6.2KB

Content:
- 7 SIM scenarios with detailed analysis
- Why workflows fail (cross-module, absence, ambiguity)
- Time savings calculation
- Ongoing SIMs (011-016)

Source: `clawstack/evals/`, production logs

### Chapter 09 — External vs. Embedded vs. Hybrid
**Date:** 2026-04-21 ~03:55
**Status:** ✅ Expanded to 6.6KB

Content:
- Three models explained
- Selection matrix
- Migration paths (External→Embedded, External→Hybrid)
- Real-world case studies

Source: `scenario-b-summary.md`, OpenClaw releases

---

## 🔍 HEARTBEAT — 2026-04-20 ~12:02 UTC

**Result:** HEARTBEAT_OK — no new signals since morning research.

**Check:**
- OpenClaw: latest release v2026.4.19-beta.2 (Apr 19) — nothing new
- MCP Spec: v2025-11-25 — nothing new
- TS SDK: @modelcontextprotocol/server@2.0.0-alpha.2 (Apr 1) — nothing new
- Python SDK: v1.27.0 (Apr 2) — nothing new
- MCP Servers: v2026.1.26 (Jan 27) — nothing new
- ClawHub: 52.7k/180k/12M/4.8 — unchanged
- Twitter/X: blocked (privacy extension)

**Conclusion:** Today's daily file already updated. Nothing new to report.

**Next:** Will check again tomorrow. Continue tracking OpenAI/Google MCP positioning in next run.

---

## 🔍 HEARTBEAT — 2026-04-20 ~16:02 UTC

**Result:** **3 new signals found!**

**News:**
- **TypeScript SDK 2.0.0-alpha.2** (Apr 1, 16:44) — Standard Schema (Zod v4, Valibot, ArkType), TaskManager refactored, CVE-2026-0621 fix, error handling per spec
- **TypeScript SDK 2.0.0-alpha.1** (Apr 1, 14:46) — Fastify middleware adapter, Hono peer dependency fix, deprecated methods removed
- **Python SDK v1.27.0** (Apr 2, 14:36) — Idle timeout, OAuth RFC 8707, TasksCallCapability, conformance tests, VERSIONING.md + ROADMAP.md

**Updated:**
- `research/daily/2026-04-20-mcp-daily.md` — add new SDK releases under "MCP SDK Status" section

**Gap analysis for handbook:**
- **Chapter 06** (Choose Your Operator): SDK maturity is evidence that MCP is production-ready
- **Chapter 10** (MCP Deep Dive): Standard Schema + error handling is new content
- **Chapter 14** (Where the World Is Heading): Multi-agent lane scoping from OpenClaw is evidence of agent-federation

**Next:** Continue tracking OpenAI/Google MCP positioning (still unclear).
