# Operator-Ready SaaS — Blueprint

> Requirements for making SaaS systems agent-ready.

---

## The Core Principle

> "Your SaaS already does 80% of the work. The missing 20% is where operators add value."

---

## Requirements

### 1. MCP Exposure

**Must Have:**
- MCP server implementation
- Standard schema (Zod v4, Valibot, ArkType)
- Error handling per MCP spec
- Concurrency locks for data integrity

**Nice to Have:**
- Resource subscriptions for real-time updates
- Prompt templates for common workflows
- Observability tools for agent actions

### 2. 90/10 Rule

**Expose 90%:**
- Business skills (lead qual, invoice creation, content gen)
- Read operations (get lead, get invoice, get content)
- Write operations with validation

**Protect 10%:**
- Delete operations (permanent data loss)
- Admin functions (user management, system config)
- Sensitive data access (PII, financial records)

### 3. Self-Healing

**Required Capabilities:**
- API failure recovery
- Exponential backoff retry logic
- Fallback to alternative endpoints
- Error logging for analysis

**Example:**
```
API timeout → retry (3x) → success
API error → fallback endpoint → success
Persistent failure → alert + manual intervention
```

### 4. Cross-System Correlation

**Must Support:**
- Query across multiple modules
- Pattern detection across platforms
- Unified view of business data

**Example:**
- Contracts (10M SEK unbooked)
- Expenses (110k SEK unregistered)
- Orders (89.7k SEK pending 9 days)
- CRM tasks (14 days overdue)

**Agent sees all four as one risk pattern.**

### 5. Absence Analysis

**Critical Capability:**
- Detect when data is *missing*
- Trigger on "nothing exists"
- Diagnose stalled automation

**Example:**
- Zero CRM tasks for entire pipeline
- 15 blog posts in 13-minute burst, then 9 days silence
- Agent diagnoses: "automation may have stalled"

---

## Implementation Checklist

### Phase 1: Audit (Week 1)
- [ ] Inventory all SaaS platforms
- [ ] Categorize skills (business vs. internal)
- [ ] Identify first wins (high friction, clear agent value)

### Phase 2: MCP Exposure (Week 2-3)
- [ ] Implement MCP server
- [ ] Expose 90% of business skills
- [ ] Keep 10% protected
- [ ] Test MCP endpoints

### Phase 3: Agent Integration (Week 4)
- [ ] Connect OpenClaw/ClawStack
- [ ] Run first SIM scenario
- [ ] Measure time/cost savings

---

## The Moat Paradox

> "Openness is the new lock-in."

**Why It Matters:**
- SaaS that exposes MCP becomes more valuable
- Agents prefer open standards
- Network effects create competitive advantage

**Example:**
- FlowWink with FlowPilot = Business Operating System (BOS)
- Agent operates business autonomously
- Human sets direction and approves exceptions

---

## Key Takeaway

> Making SaaS operator-ready means exposing 90% of business skills via MCP, protecting 10% of sensitive operations, and implementing self-healing capabilities.

**The blueprint is simple. The value is immediate.**

---

_Next: Run SIM-016-018 for more evidence_
