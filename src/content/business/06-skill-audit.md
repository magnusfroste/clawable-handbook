---
title: "The Skill Audit"
description: "Which of your SaaS tools can an agent actually use — and what does it mean when the answer is 'not as many as you think'?"
order: 6
icon: "clipboard-check"
---

> The gap between what your SaaS *can* do and what an agent *can reach* is not a technical problem. It is a surface problem. And until you map it, you are deploying blind.

Most agent programs that fail do not fail because the model was wrong or the architecture was off. They fail because the agent was pointed at a business it could only see partially — and nobody checked the field of vision before going live. The agent ran. It found what it could find. And because what it could not find was invisible, nobody knew to ask why the findings felt thin.

The skill audit is the check that separates informed deployment from wishful deployment.

Which of your SaaS tools can an agent actually use?

Not which ones show up in the marketing deck. Not which ones the vendor says are "AI-ready." Which ones expose callable operations through a standardized protocol — operations that an autonomous agent can invoke without a human clicking a button?

The answer, for most stacks, is: fewer than you assume, and in different places than you expect.

---

## What MCP Actually Exposes

The Model Context Protocol is the layer that makes your SaaS legible to an agent. Think of it as the translation layer between "software that humans navigate through a UI" and "software that an agent can reason about and act on." If a capability is not exposed through MCP, it does not exist from the agent's perspective. The agent cannot see it, cannot use it, cannot work around its absence. It simply is not there.

FlowWink exposes 200+ MCP skills across its full module set. That sounds comprehensive — and in many ways it is. An agent can read and write leads, qualify and convert opportunities, create and approve invoices, publish and update content, run compliance checks, inspect the onboarding state of any customer. The surface is wide enough that Clawable, operating entirely through MCP, produced the cross-system findings documented in chapter three — patterns that no single-system automation would have caught. But "200+ skills" is not the same as "everything your business needs." The audit is in the gaps.

---

## The Gap That Nobody Thinks to Map

The capabilities that are hardest to expose via MCP are not the obvious ones. CRUD operations — read this lead, update that invoice, create a new order — are almost always there. What tends to be missing is the layer above: operations that span modules, operations that require context to be meaningful, operations where the *combination* of data from two systems produces the insight.

Your CRM knows who your leads are. Your invoicing system knows who has paid. Neither system exposes an MCP tool that says: *this lead is at risk because the parent account has an overdue invoice in a different system.* That tool does not exist because it requires cross-system awareness, and individual SaaS platforms are not designed to provide it.

This is precisely why the skill audit matters. Before you deploy an agent, you need to know:

What does the agent have access to? What can it read, and from where? What can it write, and with what permissions? And — the question most deployments skip — what *cannot* it see, and does that absence create a blind spot large enough to make its findings unreliable?

A FlowWink agent that cannot read Fortnox invoices will never correlate cold deals with unpaid bills. It will be thorough within its surface and completely blind at the edge. The audit is the process of drawing that edge explicitly, before you trust the agent's outputs.

---

## What a Real Audit Looks Like

FlowWink's MCP surface took several months to build and currently covers four domains: CRM, billing, content, and compliance. The audit of that surface reveals three categories of tools:

```
MCP surface audit — three buckets

  ┌─────────────────────────────────────────────────────┐
  │  [ 1 ]  FULLY OPERATIONAL                           │
  │        Agent calls → structured response → acts     │
  │        → Lead qualify, invoice create, publish post │
  └─────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────┐
  │  [ 2 ]  PARTIALLY EXPOSED                           │
  │        Schema or permission gap limits reliability  │
  │        → Tool exists, but depends on which model    │
  │        → Fix: schema tightening, not architecture   │
  └─────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────┐
  │  [ 3 ]  ABSENT                                      │
  │        Cross-system correlation, external data      │
  │        → No single-platform MCP can provide it      │
  │        → Fix: external orchestrator layer           │
  └─────────────────────────────────────────────────────┘
```


The first category is fully operational — tools the agent can call, receive structured responses from, and act on without ambiguity. Lead qualification, invoice creation, blog publishing, deal status updates. These work reliably. An agent can build workflows across them.

The second category is partially exposed — tools that exist but carry schema or permission constraints that limit how agents can use them. The `onboarding_checklist` tool, for instance, has an array property without a correctly defined `items` schema. Claude accepts this and works around it. GPT-4.1, which validates schemas strictly, rejects the call entirely. The tool exists on paper; in practice, it depends on which model you are running.

The third category is absent. Cross-module aggregation. Risk signals that require reading from multiple systems simultaneously. Comparative benchmarks against external data. These are capabilities no single-platform MCP surface can provide, because they are, by definition, cross-platform problems.

---

## The Practical Audit

Running a skill audit is not a research project. It is an afternoon of structured questions, applied to each tool in your stack.

Start with the MCP manifest — the list of tools your server exposes. For each tool, ask: does it return consistent, structured output? Does it require a parameter that an agent cannot reliably know without human input? Does it have side effects that require approval before the agent can use it autonomously? Can it fail silently, producing a success response that hides a bad outcome?

Then ask the inverse question. Walk through the business processes an agent would need to support — pipeline review, invoice follow-up, content health check, expense compliance — and for each one, ask: is there a tool for every step? If not, where does the agent hit a wall?

The gaps you find are not problems to be ashamed of. They are the roadmap. Every gap you identify before deployment is a gap that does not create a false-confidence finding after it.

---

## What FlowWink's Audit Revealed

When Clawable was first connected to FlowWink's MCP surface, the audit identified roughly ninety percent of core business operations as reachable. Lead lifecycle, order management, content publishing, invoice approval — all accessible. The remaining ten percent fell into two buckets.

The first bucket was tools that existed but needed schema corrections before strict-validation models could use them reliably. These were fixable in hours — a matter of adding `items` to an array definition, tightening a property type. Not architectural work. Maintenance.

The second bucket was capabilities that did not exist in FlowWink's MCP surface at all — specifically, cross-system operations that required reading from Fortnox, from external CRM systems, from logistics data. These required a different architecture, not a different tool description. The external orchestrator layer — Clawable itself — was the answer to that gap, not a fix to the MCP manifest.

Understanding which bucket each gap belongs to is the point of the audit. You cannot deploy it if you do not know what you have.

---

## The Principle

Your SaaS already does most of what your business needs. The question is not capability — it is exposure. An agent operates on what it can reach. The skill audit is how you find out, before you deploy, exactly how far that reach extends.

You cannot fix a gap you have not mapped. And you cannot trust an agent's outputs if you do not know where its vision ends.

Now you know what your systems can expose. The next question is what intelligence you put inside the operator that reads them — and whether you build it, buy it, or deploy the open-source framework that the industry has already converged on.

---

*Next: [Choose Your Operator →](/business/07-choose-operator)*
