# Scenario B: The External Operator — Canonical Research Note

> The complete guide to external operators working with existing SaaS systems.

---

## What Is Scenario B?

**Definition:** An external AI operator that connects to existing SaaS systems via MCP protocol, without requiring modifications to the SaaS itself.

**Key Characteristics:**
- **External:** Runs outside the SaaS platform
- **MCP-based:** Uses Model Context Protocol for communication
- **Universal:** Works with ANY SaaS that exposes MCP
- **Low friction:** No SaaS rebuild required

---

## Why Scenario B Matters

### The Problem with Existing SaaS

1. **Built for Humans**
   - UI designed for human interaction
   - No native agent support
   - Requires manual workarounds

2. **Siloed Data**
   - Contracts in one system
   - Expenses in another
   - Orders in a third
   - No cross-system correlation

3. **Automation Ceiling**
   - Workflows can't handle edge cases
   - Can't correlate across systems
   - Can't react to absence
   - Can't self-heal

### The Scenario B Solution

1. **External Operation**
   - Agent runs independently
   - Connects via MCP
   - No SaaS modification needed

2. **Cross-System Correlation**
   - Sees contracts + expenses + orders as one pattern
   - Identifies risks across platforms
   - Creates unified view

3. **Autonomous Judgment**
   - Makes decisions based on context
   - Handles ambiguity
   - Self-heals from failures

---

## Evidence: ClawThree Production Day (2026-04-19)

### What Happened

On April 19, 2026, ClawThree (external operator) autonomously operated FlowWink:

**Findings:**
1. **Cross-module correlation:** 3 contracts in draft (10M SEK unbooked) + 3 expenses unregistered (110k SEK) + 1 order pending 9 days (89.7k SEK) + 1 CRM task 14 days overdue
2. **Absence analysis:** Zero CRM tasks for entire pipeline — automation doesn't trigger on "nothing exists"
3. **Structural anomaly detection:** 3 cloned deals for same lead (1.98M SEK inflated pipeline value)
4. **Pattern diagnosis:** 15 blog posts published in 13-minute burst on April 10, then silence for 9 days — "automation may have stalled"

**Result:** 4 findings, 3 CRM tasks created, 1.98M SEK flagged

### Why Workflows Fail

| Workflow Limitation | What Agent Does Instead |
|---------------------|-------------------------|
| Can't correlate across systems | Agent sees expense + contract + order + task as one pattern |
| Can't react to absence | Agent notices when data is *missing*, not just when it's present |
| Can't handle ambiguity | Agent makes judgment calls when data is incomplete |
| Can't self-heal | Agent retries intelligently, adapts to API failures |
| Can't reason about context | Agent understands business context, not just field values |

---

## The MCP Protocol

### What It Is

**Model Context Protocol (MCP)** is the standard interface for AI agents to interact with SaaS systems.

**Key Features:**
- **Standard Schema:** Zod v4, Valibot, ArkType
- **Error Handling:** Per MCP spec (-32602, -32002)
- **Concurrency Locks:** Prevents conflicting writes
- **Resource Access:** Read-only snapshots for observability

### SDK Status

- **TypeScript SDK:** v2.0.0-alpha.2 (April 1, 2026)
- **Python SDK:** v1.27.0 (April 2, 2026)
- **MCP Servers:** v2026.1.26 (January 26, 2026)

**Conclusion:** MCP is production-ready. The tools exist.

---

## Implementation Guide

### Step 1: Audit Your SaaS

**Questions to Answer:**
1. What SaaS platforms do you use?
2. Which modules have agent-accessible APIs?
3. Which processes are still manual?

**Example Inventory:**

| SaaS | Module | Agent-Ready? | Notes |
|------|--------|---------------|-------|
| FlowWink | CRM | ✅ Yes | Full MCP exposure |
| FlowWink | Finance | ✅ Yes | Q2C, invoicing |
| FlowWink | Content | ✅ Yes | Blog, SEO tools |
| Salesforce | Leads | ⚠️ Partial | Limited MCP support |
| SAP | Finance | ❌ No | No native MCP |

### Step 2: Choose Your Operator

**Alternatives:**
- **OpenClaw:** Personal agent (low cost, 1-hour setup)
- **ClawStack:** Multi-agent framework (production-grade, measurable ROI)
- **FlowPilot:** Native agent SaaS (for new platforms only)

**Recommendation:** ClawStack for most businesses.

### Step 3: Connect the Brain

**Setup (1 hour):**
1. Install OpenClaw (`npm install -g @openclaw/cli`)
2. Configure identity files (SOUL.md, AGENTS.md, USER.md)
3. Connect to SaaS via MCP
4. Run first SIM scenario

**Expected Output:**
```
SIM-001: Lead Qualification
- Lead scored: 78/100
- Recommendation: High priority
- Time: 46 seconds
```

---

## The Business Case

### Time Savings

| Process | Manual Time | Agent Time | Savings |
|---------|--------------|-------------|---------|
| Lead qualification | 45 min/lead | 46 seconds | 44 min saved |
| Invoice creation | 14.6 days (DSO) | 2 minutes | 14.6 days saved |
| Content generation | 3-4 hours/post | 45 seconds | ~3.5 hours saved |
| Audit review | 2-3 hours/audit | 2 minutes | ~2.5 hours saved |

**Total potential savings:** 3.5-7 hours/month per process

### Financial Impact

| Finding | Financial Impact |
|---------|------------------|
| Unbooked contracts | 10M SEK at risk |
| Unregistered expenses | 110k SEK not in system |
| Duplicate deals | 1.98M SEK inflated pipeline |
| Stalled automation | 9 days of lost productivity |

---

## Key Takeaway

> Scenario B (External Operator) is the most generalizable approach. It works with existing SaaS without requiring rebuilds. The MCP protocol provides the standard interface.

**The evidence is real. The impact is measurable. The question is: will you act?**

---

_Next: Formalize "Operator-Ready SaaS" blueprint_
