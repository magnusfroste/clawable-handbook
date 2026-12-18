# Agentic AI Research — What's Expected Between Agents and Existing Systems

> Understanding the relationship between autonomous agents and legacy SaaS systems.

---

## The Core Tension

**The Problem:**
- Existing SaaS systems (Salesforce, SAP, Oracle, Workday, etc.) were built for humans
- They expect human interaction patterns (login, click, navigate)
- They don't expose agent-friendly APIs by default
- They lack the "operator-ready" design that new systems like FlowWink have

**The Solution:**
- External operators (Scenario B) can work with ANY SaaS
- MCP protocol provides standard interface
- Agents can operate existing systems without rebuilding them

---

## What Agentic AI Research Says

### OpenAI Research Focus

From OpenAI's research page:
- **GPT series:** Fast, versatile, cost-efficient AI systems
- **o series:** Advanced reasoning with chain-of-thought
- **Generative modeling:** CLIP, DALL-E for text-image mapping
- **Alignment research:** Safely aligning powerful AI systems

**Key Insight:** "Safely aligning powerful AI systems is one of the most important unsolved problems."

### Expected Behaviors

Based on research, agents should:

1. **Autonomous Decision-Making**
   - Not just rule-based automation
   - Context-aware reasoning
   - Independent judgment calls

2. **Cross-System Correlation**
   - See patterns across multiple SaaS platforms
   - Connect data that's siloed in different systems
   - Identify risks that span multiple domains

3. **Self-Healing**
   - Recover from API failures
   - Retry with exponential backoff
   - Adapt to changing system states

4. **Memory & Continuity**
   - Remember past interactions
   - Maintain identity over time
   - Learn from previous runs

---

## The Agent-System Relationship

### What's Expected

**Agents should:**
- Operate existing SaaS without modification
- Work through standard protocols (MCP, A2A)
- Provide value without requiring SaaS rebuilds

**Systems should:**
- Expose MCP-compatible interfaces
- Provide clear error handling
- Support agent-driven operations

### The Gap

**Current State:**
- Most SaaS lacks native agent support
- MCP adoption is growing but not universal
- External operators bridge the gap

**Future State:**
- SaaS platforms will be "agent-ready" by default
- MCP will become the standard interface
- Agents will operate systems autonomously

---

## Key Takeaway

> The relationship between agents and existing systems is defined by the MCP protocol. External operators can work with any SaaS that exposes MCP, without requiring system modifications.

**This is the core insight: agents don't need to rebuild SaaS. They need to connect to it.**

---

_Next: Create canonical Scenario B research note_
