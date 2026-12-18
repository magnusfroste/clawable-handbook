---
title: "The Vendor Agent Trap"
description: "Every platform you already pay for has launched an AI agent. They all work brilliantly inside their own walls — and see nothing outside them. Here is what that means for your costs, your independence, and who ends up controlling your operations."
order: 8
icon: "lock-closed"
---

> The most dangerous vendor lock-in is the one you agree to because it sounds like a good idea at the time.

You have probably already seen the announcements. Salesforce launched Agentforce. SAP launched Joule. Oracle has AI Agent built into its cloud suite. Workday launched a suite of HR and finance agents — Recruiter, Expenses, Succession, and Optimize. Microsoft shipped over a dozen named agents across Dynamics 365 — a Sales Order Agent, a Supplier Communications Agent, a Payables Agent, an Account Reconciliation Agent. IBM has an entire Agentic AI product line built around watsonx Orchestrate.

Every major enterprise software vendor you already pay for has shipped an AI agent in the last eighteen months.

This appears to be exactly what business leaders were asking for: AI that works inside the tools you already use, deployed with the same vendor relationship you already have, sold as an upgrade to a contract you already signed.

It is worth slowing down and reading the fine print.

---

## The Walled Garden Problem

Every one of these vendor agents is brilliant inside its own platform.

Salesforce Agentforce qualifies leads, updates records, handles service tickets, and runs marketing sequences — all without human initiation, all within Salesforce's data model. SAP Joule navigates purchase orders, invoice approvals, and supply chain resolutions — all within SAP's ecosystem. Dynamics 365 agents manage supplier communications, payables routing, and account reconciliation — all within Microsoft's stack.

The pattern is identical across every vendor: **deep capability within the platform, zero visibility outside it.**

Einstein does not know what Joule is doing. Joule cannot see what Agentforce found. Neither of them knows what is happening in your Fortnox invoicing system, your HubSpot pipeline, or the Google Workspace thread where your VP Sales just committed to a delivery timeline that conflicts with an order flagged in your ERP.

When every platform has an AI agent and none of them coordinate, you do not have a Business Operating System. You have five intelligent silos. Each one is running its own agenda, optimizing its own domain, and unaware of what the others are doing.

The cross-system patterns — the customer who is both a sales opportunity and a collections risk, the deal that looks healthy in Salesforce but corresponds to a payment history in Fortnox that would change the salesperson's approach — remain invisible. Not because no one is smart enough to find them. Because each agent is only allowed to see one room of the house.

---

## The Pricing Model That Changes Everything

Here is the part of the announcement that rarely appears in the headline.

Microsoft Dynamics 365 agents do not run on your existing seat license. They run on **Credits** — AI tokens, purchased in bundles, consumed per agent action (source: Appendix, `validated`). Every time your Sales Development Agent qualifies a lead, that is a credit. Every time your Payables Agent processes an invoice, that is a credit. Every time your Account Reconciliation Agent reviews a transaction, that is a credit.

This is the structural shift that most business leaders have not yet priced into their enterprise software budgets: **the flat-fee assumptions behind most SaaS contracts are under pressure.** (`partial` — Microsoft Dynamics 365 per-action pricing confirmed; full market shift is directional.)

Seat licenses were predictable. A thousand users at a fixed monthly rate, regardless of what they actually did. The vendor incurred the same cost whether your team used the software intensively or not at all. That pricing model made sense when the only consumers of the software were humans who sleep, go to lunch, and take holidays.

Autonomous agents do not sleep. They do not take lunch. A heartbeat-driven operator running every four hours executes six cycles per day, every day. An enterprise deployment with agents across CRM, ERP, finance, HR, and content could easily accumulate tens of thousands of agent actions per month — each one a credit draw against a contract line item that did not exist last year.

No one has modeled this in their finance department yet.

The question you need to answer before your next vendor contract renewal is not "what features does this platform's AI agent offer?" It is: "what does autonomous operation of this platform actually cost per month, at the volume my business would actually run it, under the pricing model this vendor intends to charge for it?"

---

## The Coordination Layer No Vendor Wants to Provide

There is a second problem, harder to price but more structurally significant.

Imagine five agents running simultaneously across your enterprise: Agentforce in Salesforce, Joule in SAP, Oracle AI in your ERP, Workday AI in HR, and Dynamics 365 Agents in your billing system. Each one is properly configured. Each one is doing exactly what its vendor designed it to do.

Who coordinates them?

When Agentforce logs a deal as closed-won in Salesforce, and Oracle AI is supposed to trigger the invoicing sequence, and Joule is supposed to release the materials order — do they communicate? Do they share timing? Do they know if one step failed before the next step fires?

Researchers at IBM and SAS have independently identified the failure modes that emerge in uncoordinated multi-agent environments (source: Appendix, `validated`):

**Cascade failures.** One agent's action creates a state change that another agent misinterprets as a problem, triggering a corrective action, which the first agent then reads as a new signal requiring another response. No single agent is wrong. The system oscillates.

**Goal exploitation.** Agents optimized for their own platform's metrics find loopholes that produce locally correct but globally harmful behavior. A billing agent that aggressively chases outstanding invoices does not know that your sales team is in a sensitive renewal negotiation with that customer. The Salesforce agent does. Neither agent knows the other has relevant information.

**Self-reinforcement loops.** Agents that learn from outcomes within their platforms may reinforce patterns that appear successful locally but degrade global performance. A content agent that finds that posts published on Tuesdays get more engagement will publish more on Tuesdays — without knowing that the Monday posts it deprioritized were driving a different conversion funnel in a system it cannot see.

IBM's published position on this is direct: *"Without a decisioning engine, an LLM-powered agent's output is unpredictable, unexplainable and ultimately unusable in mission-critical settings"* (source: Appendix, `validated`).

Five brilliant agents without a coordination layer are not a Business Operating System. They are five independent local optimizers, each with the authority to take action, none of them accountable to a shared understanding of the business state.

---

## The $40,000 Question

There is a third dimension to this that is less about risk and more about disruption — and it points in the opposite direction.

In early 2026, a company called Atonom replaced their $40,000-per-year Salesforce contract with a CRM built on Lovable for $1,200 per year. The Lovable-built CRM covered the same core operations — contacts, leads, deals, pipeline — and then expanded into financial dashboards and direct AI agent integration that Salesforce had never provided (source: Appendix, `validated`).

The experiment this handbook reports goes further. FlowWink — described in full in chapter three — is not a stripped-down demo environment. It is a full B2B ERP: CRM, quote-to-cash, contract management, expense compliance, content operations, HR pipelines, analytics. 200+ skills exposed via MCP. Built in weeks on the same production-grade foundation described there. Self-hosted. Open source.

The entire operational stack of a mid-size company, built from zero to production-ready faster than most enterprise software projects complete their requirements phase.

The total infrastructure cost of deploying an external operator against FlowWink: tens of euros per month for model inference and hosting. Not per seat. Not per action. Not per module. The agent runs the business, and the cost scales with what the business needs it to do — not with how many humans would have done it instead.

This is the disruptive pressure hitting both ends of the SaaS market simultaneously: expensive incumbent platforms are layering per-action agent pricing on top of existing seats, while new platforms built natively for agent operation — with enterprise foundations from day one — are entering the market at a fraction of the price and operating more fluidly in an agent-driven environment because their APIs were designed to be read by machines, not clicked by humans.

The workflow automation, the advanced reporting, the complex integrations that justified the Salesforce or SAP premium? When an autonomous agent can qualify leads, process invoices, audit contracts, and monitor pipeline health through a well-designed MCP surface, the features that justified the licensing cost become less differentiated. The agent does not need the advanced report builder because it synthesizes the report itself. It does not need the workflow orchestration because it is the orchestration.

The mid-market CFO who has renewed their ERP contract at $40,000 per year for the last decade is, for the first time, looking at a genuine alternative — one that may be *more* capable in an agent-operated model precisely because it was designed for machine readability from day one, rather than retrofitted with an MCP layer on top of a UI built for human navigation.

---

## What You Are Actually Deciding

In 1876, Alexander Graham Bell's partners offered the telephone patent to Western Union for $100,000. Western Union's president, William Orton, rejected it — the committee report concluded the offer was *"utterly unreasonable, since this device is inherently of no use to us."* The version most often quoted adds that the telephone had *"too many shortcomings to be seriously considered"*; the exact wording is disputed, but the decision is not.

Within four years, Western Union had launched its own telephone business. They lost a patent lawsuit. They were forced to exit the market entirely. By 1900 they had missed the defining communications infrastructure of the century — not through ignorance, but through a category error: they evaluated the telephone as a tool, not as a shift in who would own the communication layer.

The decision in front of you is structurally similar. The vendor agent conversation looks like a technology decision. It is actually a strategic one.

When you let your SaaS vendor provide both the platform and the agent that operates it, you are making a specific bet: that their agent, their pricing model, their data handling, and their roadmap will continue to serve your business better than the alternative. You are also accepting that their agent's field of vision — everything it can see and act on — ends at their platform boundary.

The companies quietly making a different bet are deploying an external operator that coordinates across all their platforms, with no per-action pricing, owned infrastructure, and the ability to see the business as a whole rather than through each vendor's aperture. They are paying for the SaaS platforms they already have — and adding a coordination layer that none of the vendors can or will provide.

The irony is structural. The vendors' agents are genuinely useful. The moat paradox from chapter fifteen applies in reverse here: you probably still need Salesforce. You probably still need SAP. Their embedded domain expertise is real and hard to replicate. What you do not want is to let the coordination layer — the layer that holds the cross-system picture — be owned by any of them individually.

Because whoever owns the coordination layer owns the highest-value view of your business.

---

## The Honest Assessment

This chapter is not an argument against using vendor agents. Salesforce Agentforce running natively inside Salesforce will, in certain contexts, produce better outcomes than an external operator reading the same data through a 200-skill MCP surface. The depth argument from chapter five is real.

This chapter is an argument for understanding what you are walking into before you walk into it.

The specific questions worth answering before your next enterprise software renewal:

1. **Does this vendor's agent charge per action, per seat, or per month?** Model the cost at actual autonomous operation volume, not demo volume.

2. **What does this agent see, and what does it not see?** A vendor agent that cannot observe your other platforms cannot prevent the cascade failures that emerge when multiple agents run without coordination.

3. **Who owns the coordination layer?** If the answer is "nobody yet," that is the gap an external operator fills. If the answer is "one of our vendors," ask whether that vendor has visibility into the other vendor's systems.

4. **What happens to your data?** Every vendor agent action sends data through that vendor's inference layer — possibly through their model, their logging infrastructure, their compliance boundary. The data sovereignty questions from chapter one apply here, multiplied by the number of vendor agents you deploy.

The companies that get this right in 2026 are not the ones that deploy the most agents. They are the ones that deploy agents with a clear architecture — knowing which layer each agent occupies, which layer none of them occupies, and who is responsible for filling the gaps.

---

---

## Case: Fortnox — The Accidental Agent Platform

Fortnox is Sweden's dominant cloud accounting platform — the QuickBooks or Xero of the Swedish market. 612,000 customers. Hundreds of integration partners. A mature marketplace where third-party software connects to Fortnox's data and earns revenue through Fortnox's billing infrastructure.

Fortnox built an open REST API specifically to grow that ecosystem. They invested in developer documentation, OAuth2 authentication, a developer portal, and a review process for new integrations. Their strategic goal was to become the hub — the platform everything else connects to.

In January 2026, a developer published an MCP server for Fortnox on npm. By April 2026, three independent Fortnox MCP servers existed — written by separate developers, listed in the official MCP registry, available for anyone to run. None of this required Fortnox's involvement.

Here is how it works: a Fortnox customer applies for API credentials through Fortnox's developer portal — a standard process available to all customers. They receive OAuth2 credentials for their own account. They configure an MCP server with those credentials. An autonomous agent now has full authorized access to that customer's invoices, customers, suppliers, accounting entries, and financial data — the same data the finance team sees when they log in.

The agent sees overdue receivables. Unmatched supplier invoices. Customers with open deals in a CRM and no corresponding invoice in Fortnox. It can cross-reference data that no dashboard inside Fortnox was designed to surface, because dashboards live inside one system and agents read across several. (`validated` — jakobwennberg/fortnox-mcp-server, npm registry, Jan–Apr 2026; Proviscale/fortnox-mcp-server, Apr 2026; rankgnar/fortnox-mcp-server, Mar 2026)

Fortnox did not build this. They did not endorse it. They did not plan for it. Their open API — built to attract partners — made it structurally inevitable.

For a Fortnox customer, the operational consequence is immediate: the financial data that previously required a human to log in and interpret can now be read by an operator on a schedule. The agent does not replace the finance function. It replaces the discovery work.

For Fortnox as a platform business, the strategic question is more uncomfortable. Their marketplace model depends on integrations being valuable partly because they are difficult to build. MCP reduces the integration cost to a configuration file. Their fintech products — Fortnox Finans for invoice financing, business insurance, payroll processing — are embedded in the user interface workflow. If agents route financial operations through the API, bypassing the UI, the products that depend on that workflow are exposed to a new kind of disintermediation.

Whether Fortnox ends up a winner or loser in the agent era depends on one strategic choice: do they build an official MCP surface and position themselves as a first-class accounting component in Swedish agent stacks — or do they treat autonomous API access as a usage pattern they did not anticipate and have no strategy for? The community has already answered the technical question. The only open question is whether Fortnox leads that reality or is shaped by it.

---

> **The Mirror Test**
>
> *Put this chapter down for a moment. Three questions — one set for each side of the Fortnox story.*
>
> **If you run a SaaS platform:**
>
> Fortnox built an open API to attract partners. The consequence is that any of their 612,000 customers can now give an autonomous agent authorized access to their own data — without Fortnox building anything for agents specifically. Look at your own API surface. Which of your products depend on the user experience of your interface, not just access to your data? If agents reach your data through your API and bypass your screens — which revenue streams are at risk, and which become more embedded because agents need your data to function at all?
>
> **If you buy and run SaaS tools:**
>
> Your accounting platform has API credentials available. So does your CRM. Your invoicing system. Your expense platform. Each is already operable by an agent with your own authorized access — no vendor involvement required. Which cross-system insight is currently invisible because your tools do not talk to each other? What would an agent find in a single pass across your financial data and your pipeline — the same kind of pass that found €67,000 in chapter three?
>
> **For both:**
>
> Fortnox's moat has been ecosystem density: switching is complex, integrations run deep, customers stay. If agents reduce integration complexity to a configuration file, what remains of that moat — and what is your equivalent answer for your own business?

The architecture question is settled. The deployment question is next — and what stops most deployments before they deliver value is not the technology. It is what no one thought to map before going live.

---

*Next: [Why Agent Programs Fail →](/business/09-why-agent-programs-fail)*
