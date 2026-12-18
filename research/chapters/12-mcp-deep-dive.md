---
title: "MCP: Under the Hood"
description: "How the protocol that connects agents to software actually works — and why it won."
order: 12
icon: "code"
---

> Peter Steinberger, creator of OpenClaw, described MCP as USB-C for AI. Before USB-C existed, every device had a different port. Every cable was purpose-built for one connection. Changing laptops meant changing chargers, adapters, and dongles. USB-C did not make any single device smarter. It made every device compatible with every other device. MCP does the same thing for AI agents and software systems.

The business case for autonomous agents rests almost entirely on this protocol. Without it, every agent deployment is a custom integration project. With it, a stock operator can connect to any MCP-compliant platform — Salesforce, HubSpot, FlowWink, your own internal ERP — in hours, not months. Understanding how MCP works is understanding why the Business Operating System is deployable now and not in two years.

Before MCP, connecting an AI agent to a piece of software required building a custom integration for each pair. The agent for your CRM needed to know the CRM's specific API format, its authentication scheme, its error codes, its pagination conventions. If you wanted the same agent to also talk to your invoicing system, you built a second custom integration. Every new platform meant a new bespoke layer. The integrations were fragile, expensive to maintain, and invisible to each other.

MCP ended that. One standard. One protocol. An agent that speaks MCP can connect to any platform that also speaks MCP — immediately, without custom integration work. The FlowWink MCP server that Clawable uses to read leads and create invoices is the same protocol surface that any other MCP-compliant agent could use. The protocol handles the handshake. The agent handles the reasoning.

---

## How a Tool Call Actually Works

An MCP tool is a function with a name, a description, and a schema — a precise specification of what inputs the tool accepts and what structure its output will have. The description is written in natural language, because the agent reads it to understand what the tool does and when to use it. The schema is written in JSON Schema, because the protocol needs to validate that the agent's call is correctly formed before forwarding it to the underlying system.

When Clawable decides to qualify a lead, it does not directly call FlowWink's internal API. It constructs an MCP tool call — a structured JSON object that says: invoke `flowwink__qualify_lead` with these parameters. The MCP server receives the call, validates the parameters against the schema, calls the underlying business logic, and returns a structured response. The agent reads the response, interprets it, and decides what to do next.

This flow — agent constructs call, server validates, business logic executes, response returned — happens dozens of times in a single heartbeat cycle. Each call is independent, logged, and traceable. When something goes wrong, the failure is visible at the protocol layer: was the schema invalid, was the tool unavailable, did the underlying system return an error? The MCP layer does not hide these failures — it surfaces them in a standardized format that the agent can reason about and, in many cases, recover from automatically.

The schema validation step is where the GPT-4.1 incident described earlier in this handbook originated. OpenAI's implementation validates schemas more strictly than others — an array property without a defined `items` field is accepted by Claude but rejected by GPT-4.1. The error was not in the agent or in the business logic. It was in the tool definition, which had a technically incomplete schema that permissive validators accepted and strict validators rejected. Fixing it required one line of JSON.

---

## Resources and Observability

MCP tools are write-capable — they can create, update, and delete data. MCP resources are the read-only complement — structured views of the system's current state that an agent can inspect without risk of modification.

FlowWink exposes resources alongside its tools: the current state of the lead pipeline, the list of overdue invoices, the heartbeat status of the agent itself. An agent reading these resources gets a snapshot of the system at a point in time — useful for context before taking action, useful for verification after taking action, and useful for humans reviewing what the agent saw and why it acted as it did.

This is the observability layer. Every autonomous action an agent takes should be legible to the humans who are responsible for the business. Resources make that legibility possible: you can see what the agent read, what it found, and what it concluded. The agent's reasoning is not a black box — it is a chain of tool calls and resource reads that can be reviewed, audited, and replayed.

---

## Beyond Tools: MCP Apps

MCP started as a protocol for tool calls — structured functions an agent can invoke. But the protocol has expanded.

In April 2026, the MCP ecosystem introduced **MCP Apps** — an official extension that allows agents to render interactive UIs (charts, forms, dashboards) inline within compliant chat clients like Claude and ChatGPT. This is not a side project. It is an official protocol extension with its own TypeScript SDK and over 2,000 GitHub stars within weeks of launch.

The strategic implication: MCP is no longer just about what an agent can *do*. It is about what an agent can *show*. A SaaS platform that exposes both tools and apps becomes legible to agents in two dimensions — operational (call this function, get this result) and presentational (render this dashboard, display this form, show this chart). The agent becomes not just an operator but an interface.

For SaaS vendors, this shifts the competitiveness question. It is no longer just "does your platform have an MCP surface?" It is "does your platform expose interactive experiences that agents can present to users?" The platforms building both layers now will serve the transition from human-operated to agent-mediated software. The platforms building only tools will be functional but invisible — the agent can act on your data but cannot show the user what it found in a way they can interact with.

---

## Why MCP Won

MCP was not the first attempt at a standard protocol for AI-to-software communication. What made it succeed where earlier attempts did not was timing, tooling, and the decision to make it genuinely open.

The timing: MCP arrived as the agent ecosystem was professionalizing. The early wave of AI demos used brittle custom integrations. By 2025, practitioners building production systems had experienced enough integration failures to be motivated by a standard. The demand was real and the alternatives were costly.

The tooling: mature SDKs in TypeScript and Python, conformance tests, clear error codes, and active development on the specification itself. MCP was not a whitepaper. It was an implementation. The TypeScript SDK reached 2.0 with standard schema support across Zod, Valibot, and ArkType. The Python SDK added OAuth RFC 8707 and idle timeout support. These are not research-grade releases — they are production-grade infrastructure.

The openness: MCP is not owned by a vendor trying to extract rent from the ecosystem. Any platform can implement it. Any agent framework can speak it. Any business can build on it without a licensing conversation. The ecosystem grows because the incentives align — more MCP servers mean more capable agents, which means more demand for MCP servers. The protocol benefits from network effects without requiring central control.

---

## What It Means for SaaS Vendors

A SaaS platform with a good MCP surface is a platform that agents can use. A SaaS platform without one is a platform that agents cannot use — which, as operator deployments become common, increasingly means a platform that gets bypassed.

The businesses deploying external operators like Clawable are making implicit choices about which platforms are part of their agent-accessible stack. If your invoicing system speaks MCP, the agent can read overdue invoices and trigger reminders. If it does not, the agent works around it — or the business replaces it with one that does.

SaaS vendors who have built for MCP are positioning themselves as components in the agentic stack rather than islands that require manual human operation. The long-term competitive dynamic favors platforms that are legible to agents: they get the workflow integrations, the automation use cases, and the stickiness that comes from being deeply embedded in how the business operates.

FlowWink built its MCP surface before the market demanded it. The consequence is 200+ exposed skills, stable schema definitions, and a running external operator that demonstrates what the platform can do in autonomous operation. That surface — the proof that the platform is genuinely agent-ready — is now part of how FlowWink differentiates itself.

The vendors who build the same surface in 2026 will have it ready when the market expects it in 2027. The vendors who wait for the market to demand it will build it at exactly the moment when it is no longer a differentiator.

---

*Next: [OpenClaw Architecture →](/chapters/13-openclaw-architecture)*
