# Agentic AI — Curated Reading List

> A curated index of the most important primary sources, protocols, frameworks, reports, and case studies in the agentic AI space. Maintained by the [Clawable](https://clawable.org) project.
>
> **Scope:** Autonomous agents, business operating systems, agent protocols, governance, and production deployment. Not a general AI reading list.
>
> Last updated: April 2026

---

## Protocols & Standards

| Resource | What it is |
|----------|------------|
| [Model Context Protocol (MCP)](https://modelcontextprotocol.io) | Anthropic's open standard for connecting agents to tools and data sources. The protocol that made agent-SaaS integration generic. |
| [MCP Specification](https://spec.modelcontextprotocol.io) | Full technical spec — transport, primitives, auth. |
| [Google A2A Protocol](https://google.github.io/A2A/) | Agent-to-Agent protocol for cross-vendor agent delegation. How FlowPilot can dispatch tasks to external OpenClaw instances. |
| [OpenAI Responses API](https://platform.openai.com/docs/api-reference/responses) | The stateful, tool-native API that replaced Chat Completions for agentic workloads. |

---

## Open Source Frameworks

| Resource | What it is |
|----------|------------|
| [OpenClaw](https://github.com/openclaw/openclaw) | The reference operator framework. 346k+ GitHub stars. Jensen Huang: "the next ChatGPT." The architecture this handbook is built on. |
| [LangGraph](https://github.com/langchain-ai/langgraph) | Graph-based multi-agent orchestration from LangChain. Production-proven for stateful, cyclical agent workflows. |
| [CrewAI](https://github.com/crewAIInc/crewAI) | Role-based multi-agent framework. Strong for structured collaboration between specialized agents. |
| [AutoGen (Microsoft)](https://github.com/microsoft/autogen) | Microsoft's multi-agent conversation framework. Research-grade, production-capable. |
| [Paperclip](https://github.com/paperclipai/paperclip) | Agent orchestrator with visual workflow builder. Used in ClawStack for managing OpenClaw swarms. |
| [ClawStack](https://github.com/magnusfroste/clawstack) | Self-hosted OpenClaw infrastructure — Caddy proxy, Paperclip orchestration, swarm-ready Docker Compose. |

---

## Research & Reports

| Resource | Key finding | Status |
|----------|-------------|--------|
| [Gartner: Agentic AI will resolve 80% of customer service issues autonomously by 2029](https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290) | 80% autonomous resolution, 30% cost reduction | Gartner projection, March 2025 |
| [Gartner: 40%+ of agentic AI projects cancelled by end of 2027](https://www.mavenagi.com/resources/one-year-since-gartners-ai-resolution-prediction) | Escalating costs, unclear value, inadequate risk controls | Gartner strategic prediction, Feb 2026 |
| [McKinsey: State of Organizations 2026 — Nine Shifts](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-state-of-organizations) | "Humans and AI agents: Building a new world of collaboration" is shift #1 | McKinsey 2026 |
| [HBR: To Thrive in the AI Era, Companies Need Agent Managers](https://hbr.org/2026/02/to-thrive-in-the-ai-era-companies-need-agent-managers) | Defines the Agent Manager role; profiles Salesforce's Zach Stauber | Harvard Business Review, Feb 12, 2026 |
| [Salesforce: State of Sales 2026](https://www.salesforce.com/sales/state-of-sales/) | Sales reps spend under 30% of time actually selling; AI agents expected to recover 34% of research time | Salesforce, 2026 |
| [Klarna AI Press Release (Feb 2024)](https://www.prnewswire.co.uk/news-releases/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month-302072744.html) | AI handles two-thirds of customer service chats; equivalent of 700 FTEs | Klarna, verified |

---

## Agent Security & Governance

| Resource | What it is |
|----------|------------|
| [Anthropic: Claude Safety Research](https://www.anthropic.com/research) | Primary safety research on frontier models, including Constitutional AI and model cards. |
| [NemoClaw (Nvidia)](https://developer.nvidia.com/nemo) | Nvidia's sandboxed, hardened runtime for production agent deployments. The engineered response to agentic security incidents. |
| [OWASP LLM Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications/) | The canonical security risk framework for LLM-based applications. Prompt injection, data exfiltration, over-privilege. |
| [NIST AI Risk Management Framework](https://airc.nist.gov) | US government standard for AI risk management. Increasingly referenced in enterprise governance. |

---

## Production Case Studies

| Resource | What it shows |
|----------|---------------|
| [Klarna AI — two-thirds of support, 700 FTEs, then rehiring](https://finance.yahoo.com/news/klarna-says-ai-agent-doing-070000869.html) | The correctly-read Klarna lesson: early mover ≠ perfect first time; builds institutional knowledge. |
| [Oracle Q3 2026 earnings — "build more software with fewer people"](https://www.theregister.com/2026/03/11/oracle_says_ai_coding_tools) | Larry Ellison: AI coding enables smaller teams, faster delivery. Oracle raises FY27 outlook to $90B. |
| [Salesforce Agentforce — 74% autonomous resolution, $60M pipeline](https://beam.ai/agentic-insights/what-is-an-agent-manager-the-new-role-every-ai-company-needs-in-2026) | Agentforce production metrics from HBR/beam.ai analysis. |
| FlowWink ↔ Clawable (this repo) | €1.1M risk/revenue/exposure surfaced autonomously, day one, single unprompted pass across a live ERP. Full evidence in [Business Edition Ch03](https://clawable.org/business/03-live-proof). |

---

## Companion Reading

| Resource | Why it belongs here |
|----------|---------------------|
| Mathias Sundin — *Den Femte Accelerationen* (Volante, Nov 2025) | The civilizational lens: language → print → industrial → digital → AI as the fifth acceleration of human collective intelligence. Complementary to the business operating system perspective. |
| [James Bessen — *Learning by Doing*](https://yalebooks.yale.edu/book/9780300195668/learning-by-doing/) (Yale UP, 2015) | The ATM paradox and evidence that automation historically expands markets rather than eliminating them. |
| [Kevin Kelly — *What Technology Wants*](https://www.amazon.com/What-Technology-Wants-Kevin-Kelly/dp/0143120174) | Technology as an evolving system with its own trajectory. Useful lens for understanding why MCP adoption was inevitable. |

---

## This Project

| Resource | What it is |
|----------|------------|
| [clawable.org](https://clawable.org) | The live handbooks — Business Edition and Builder Edition |
| [clawable.org/business](https://clawable.org/business) | The Agentic AI Handbook for Business — evidence-based field report for C-level leaders |
| [clawable.org/builder](https://clawable.org/builder) | The Agentic AI Handbook for Builders — architecture, patterns, production deployment |
| [FlowWink](https://github.com/magnusfroste/flowwink) | The SaaS ERP platform used as the test environment — built with Lovable, 150+ MCP skills |
| [ClawStack](https://github.com/magnusfroste/clawstack) | Self-hosted OpenClaw infrastructure used to run Clawable |

---

*Maintained by Magnus Froste. Contributions welcome — open a PR or issue.*
