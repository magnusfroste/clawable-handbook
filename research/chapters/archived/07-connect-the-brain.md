# Chapter 07: Connect the Brain — Setting Up Your First Operator

---

You have chosen your operator. You know what your systems expose. The skill audit is done, the MCP servers are mapped, and somewhere in your head a picture has formed of what this should look like when it actually runs. Now it is time to stop imagining and start connecting. This is the chapter where the theoretical becomes operational, where you take an agent from a GitHub repository to a living process that checks your leads at three in the morning and flags the invoice that should have been paid last week.

This is not a long process. It is also not a trivial one. The distance between "installed" and "autonomous" is about an afternoon of focused work if your skill audit was honest, and about a week of unpleasant surprises if it was not. The difference comes down to whether you actually confirmed that your APIs do what the documentation says they do, or whether you assumed it. We will proceed as if you did the honest version.

---

## What You Need Before You Start

There are four things that must exist before you type a single installation command. If any one of them is missing, you are not ready, and pushing forward will cost you time later.

First, you need a machine that stays on. An operator that sleeps when your laptop closes is not an operator — it is a chatbot with ambition. This can be a VPS on Hetzner for five euros a month, a Raspberry Pi sitting on a shelf, a Mac Mini in a closet, or a cloud instance wherever you prefer. What matters is that it runs continuously, has a stable internet connection, and has enough memory to hold a conversation. Two gigabytes of RAM is enough to start. You are not training a model. You are hosting an agent that calls one.

Second, you need your MCP servers. At least one, connected to at least one real SaaS system. If you completed the skill audit in Chapter 5, you already know which systems have clean API surfaces and which ones need work. Start with the cleanest one. The goal for your first operator is not full-stack automation across six platforms. The goal is one agent, one system, one real business process, running end to end. You add more systems later. You cannot add trust later if the first experience is broken.

Third, you need API credentials for the systems you are connecting. This is not the same as having an account. Your operator needs its own credentials — an API key, an OAuth token, a service account — something that identifies the agent as the agent, not as you logged in on its behalf. This matters for audit trails, for permission scoping, and for the day you need to revoke the agent's access without revoking your own. Give the agent the minimum permissions it needs. If it only reads invoices and creates tasks, it should only have permission to read invoices and create tasks. You can always widen access later. Narrowing it after an incident is damage control.

Fourth, and this is the one most teams forget, you need a clear definition of what success looks like for the first autonomous run. Not "the agent is connected." Not "it can call tools." A specific, observable business outcome. "The agent qualifies every new lead from HubSpot within five minutes of creation and logs the score in the CRM." That is a success condition. "The agent is online" is a status, not a result. Write the success condition down before you begin, because once the agent is running and you are watching it do things, the temptation to declare victory early is enormous.

---

## Installation

You install OpenClaw the way you install most things in 2026: a single command.

```
curl -fsSL https://get.openclaw.ai | bash
```

This pulls the runtime, the gateway, and the CLI onto your machine. On a fresh Ubuntu VPS it takes about ninety seconds. On a Mac with Homebrew it is even faster. The installation does not ask you to create an account, does not require a credit card, and does not phone home to a licensing server. It is open source. It runs on your machine. It talks to the internet only when your agent decides to call a tool or fetch a web page.

Once installed, you verify:

```
openclaw status
```

If you see a version number, a gateway status of "running," and a model connection, everything is in place. If the model connection is missing, you need to configure an LLM provider. OpenClaw supports OpenAI, Anthropic, Google, and any provider accessible through an OpenAI-compatible endpoint. You add your API key to the configuration file and restart the gateway. This takes about two minutes and is the only step that requires a third-party account.

---

## The Three Files

This is the part that surprises people. An OpenClaw operator is defined by three files. Not three hundred lines of configuration. Not a YAML file with forty-seven fields. Three Markdown files that you write in plain language, as if you were writing a job description for a new employee. Because that is exactly what you are doing.

**SOUL.md** is the personality. It tells the agent who it is, how it should speak, what it cares about, and where its boundaries are. This is not decorative. A well-written SOUL.md is what prevents your agent from sending a chirpy follow-up email to a customer whose invoice just went to collections. It is what makes the agent ask before taking an irreversible action instead of barreling ahead. It is what gives the operator enough character to make sensible judgment calls when the situation does not match any rule.

A SOUL.md for a sales operations agent might look like this:

```
You are a sales operations specialist for Acme Corp. Your job is to
keep the pipeline clean, the data accurate, and the sales team focused
on selling — not on admin work.

You are thorough but not aggressive. You flag problems early. You
never modify a deal amount without confirmation. You never contact
a customer directly. You report upward, never outward.

If something looks wrong — a deal with no activity for 30 days, an
invoice unpaid past 60 days, a lead scored high but with no follow-up
— you escalate to the sales director before taking action.
```

Notice what this does. It gives the agent a role, a temperament, and hard boundaries. "Never contact a customer directly" is a constraint that no amount of clever prompting will override if it is written clearly in the SOUL.md. "Escalate to the sales director before taking action" is a decision rule that the agent will follow consistently because it is part of who the agent is, not a conditional instruction it might interpret differently each time.

**AGENTS.md** is the operating manual. It tells the agent how to work — what tools are available, where to find files, how to handle memory, what the rules of engagement are. This is where you specify the practical constraints: read before write, confirm destructive actions, log everything to a specific file, check the CRM before the ERP because the CRM is the source of truth for customer data.

A minimal AGENTS.md might look like this:

```
## Tools
- HubSpot MCP: lead management, email tracking, deal pipeline
- Fortnox MCP: invoices, payments, customer records
- Slack: escalate to #ops-alerts

## Rules
- Always read before writing. Never update a record without 
  confirming its current state first.
- Log every significant action to memory/YYYY-MM-DD.md.
- If a tool call fails twice, stop and escalate. Do not retry 
  indefinitely.
- Daily notes go in memory/. Long-term observations go in 
  MEMORY.md.

## Memory
- You wake up fresh each session. Your files are your continuity.
- Read today's daily file and yesterday's before starting work.
- If in doubt, check MEMORY.md for established patterns.
```

This is not complex. It is not supposed to be. The agent is already capable of reasoning, planning, and recovering from errors. What AGENTS.md provides is the local knowledge that makes that reasoning reliable in your specific context. Which system is the source of truth. Where to write things down. When to stop and ask.

**HEARTBEAT.md** is the schedule. It tells the agent what to do when it checks in periodically, which by default is every thirty minutes. This is the mechanism that turns a reactive chatbot into a proactive operator. Without a heartbeat, the agent only acts when someone talks to it. With a heartbeat, it acts on its own — checking for new leads, scanning for overdue invoices, verifying that processes completed as expected.

A heartbeat for a sales operations agent might look like this:

```
Every heartbeat:
1. Check HubSpot for new leads created since last check. 
   Qualify each one and log the score.
2. Check Fortnox for invoices past due by 30+ days. 
   Cross-reference with HubSpot deal status.
3. If any deal has been in the same stage for 14+ days 
   with no activity, flag it in #ops-alerts.
4. Log what you did to today's memory file.

Skip if nothing has changed since last check.
```

The heartbeat is not a cron job. It is a reasoning process that runs on a schedule. The agent reads the instructions, decides what needs attention, acts on it, and records what it found. If nothing is new, it stays quiet. If something needs human judgment, it escalates. The heartbeat is what makes the operator autonomous rather than merely interactive.

---

## Connecting MCP Servers

With the three files written and the gateway running, you connect your MCP servers. This happens in the OpenClaw configuration, which lives in a YAML file at `~/.openclaw/config.yaml`.

The configuration tells the gateway which MCP servers to start, how to reach them, and what capabilities they expose. For a sales operations agent connecting to HubSpot and Fortnox, it looks like this:

```yaml
mcp_servers:
  hubspot:
    command: "node"
    args: ["hubspot-mcp-server/dist/index.js"]
    env:
      HUBSPOT_API_KEY: "${HUBSPOT_API_KEY}"
  
  fortnox:
    command: "python"
    args: ["fortnox-mcp-server/main.py"]
    env:
      FORNOX_ACCESS_TOKEN: "${FORNOX_ACCESS_TOKEN}"
```

Each entry specifies how to start the MCP server process and what environment variables it needs. The gateway manages the lifecycle — starting the server when the agent needs it, keeping it alive, and restarting it if it crashes. You do not need to run the servers separately or manage their processes yourself.

When the gateway starts, it launches each MCP server, discovers the available tools, and registers them with the agent. The agent now has access to `hubspot.get_lead`, `hubspot.create_deal`, `fortnox.get_invoice`, `fortnox.create_invoice`, and every other tool the servers expose. These are not abstract capabilities. They are callable functions that the agent can invoke during any conversation or heartbeat, with real effects on real systems.

You verify the connection by asking the agent directly. Open the chat interface and type something like: "What tools do you have available?" The agent will list every MCP tool it can reach, along with the parameters each one accepts. If HubSpot shows up with the tools you expect, the connection is live. If it does not, the server logs in `~/.openclaw/logs/` will tell you why.

---

## The First Autonomous Run

This is the moment. The agent is installed, the MCP servers are connected, the three files are written, and the heartbeat is configured. You are about to let an AI operate your business systems without you watching every step. That is a strange feeling, and it should be. Trust is earned in increments.

Start with a controlled test. Create a test lead in HubSpot with a realistic but fake profile. Give it a company name, an email address, and enough detail for the agent to evaluate. Then trigger a heartbeat or send a direct message: "Check for new leads and qualify them."

Watch what happens. The agent should read the lead, evaluate it against the criteria in your SOUL.md and the data available through your MCP tools, assign a score, and log the result. The whole process should take under a minute. If it works, you have just witnessed autonomous operation. The agent saw something, thought about it, made a decision, and recorded that decision without any human instruction beyond the initial trigger.

Now try something harder. Create a scenario where the agent needs to cross systems. Set up a customer with a closed-won deal in HubSpot and an overdue invoice in Fortnox. Ask the agent: "What's the status of this customer?" A good operator will check both systems, notice the discrepancy — a customer who just closed a deal but has not paid a previous invoice — and flag it. That cross-system correlation is the whole point of an external operator. If the agent can do it on the first try, your skill audit was solid and your MCP servers are wired correctly.

The first real autonomous run is the one that happens while you are not watching. This is the heartbeat at three in the morning that qualifies a lead, flags an overdue invoice, or notices a deal that has been stalled for two weeks. When you wake up and check the memory file and see that the agent handled something correctly without your involvement, that is when the operator becomes real. Not when you install it. Not when you test it. When it does useful work while you sleep.

---

## When Things Go Wrong

They will. Not catastrophically, if you set the boundaries correctly, but wrong in the way that all software goes wrong: an API returns an unexpected format, a tool call times out, the agent encounters a situation that does not match any pattern it has seen.

The most common failure mode is the agent attempting to use a tool that does not exist or calling a tool with incorrect parameters. This usually happens when the skill audit was incomplete — the agent assumed a capability existed because the UI offers it, but the API does not expose it. The fix is not to make the agent smarter. The fix is to add the missing tool to the MCP server or adjust the AGENTS.md to make the boundary explicit. "Fortnox does not expose dunning automation. If an invoice is past due by 60 days, escalate to finance rather than attempting to trigger dunning."

The second most common failure is the agent making a correct decision that the human disagrees with. This is not actually a failure. It is a calibration problem. The agent qualified a lead as low priority because it lacked firmographic data. The sales director thinks it should be high priority because they know the company personally. The solution is to update the SOUL.md or AGENTS.md with the additional context — "Leads from companies in the manufacturing sector with more than 50 employees are always high priority regardless of data completeness" — and let the agent incorporate it. Every disagreement is a chance to make the operator more aligned with your business judgment.

The third failure mode is silence. The heartbeat runs, the agent checks its sources, finds nothing new, and logs nothing. This is correct behavior most of the time — the agent should not generate noise just to prove it is alive. But if you suspect the heartbeat is not running, or that the agent is missing events it should catch, check the gateway logs. Every heartbeat execution is logged with a timestamp and a summary of actions taken. If the log shows heartbeats but no actions, the agent is running but finding nothing to do. If the log shows no heartbeats, the gateway needs attention.

---

## Memory and Continuity

An agent that forgets everything between sessions is an assistant, not an operator. OpenClaw solves this with a file-based memory system that the agent reads on startup and writes to during every session.

The daily memory file — `memory/2026-04-20.md`, for today's date — is the agent's scratchpad. It logs what it did, what it found, and what it decided. When the agent wakes up for a new session or a new heartbeat, it reads today's file and yesterday's file to re-establish context. This is not perfect recall, but it is remarkably effective for the kind of operational continuity an agent needs: "I qualified lead X yesterday and flagged it for follow-up. Today I should check whether anyone followed up."

MEMORY.md is the long-term store. It holds patterns, decisions, and observations that persist across days and weeks. An agent that discovers Fortnox invoices sometimes fail to sync with HubSpot deals will write that observation to MEMORY.md, and every future session will have access to it. The memory system is self-maintaining — the agent reviews its daily files periodically, promotes important observations to long-term memory, and prunes information that is no longer relevant.

This is worth understanding because it is different from how most AI tools work. ChatGPT remembers your conversation within a session and forgets it when you close the tab. An OpenClaw operator remembers across sessions because it writes to files that survive restarts. The files are the agent's memory in a literal sense. Delete them, and the agent starts fresh. Protect them, and the agent accumulates institutional knowledge over time.

---

## The Living Operator

After the first week of autonomous operation, something shifts. The operator stops being a tool you configured and starts being a presence you rely on. You check the memory file in the morning instead of checking the CRM, because the agent has already summarized what matters. You trust the escalation alerts because they have been relevant every time. You stop wondering whether the agent is running because the evidence of its work appears in your systems without you asking.

This is the inflection point. It happens faster than you expect. The reason is not that the agent is brilliant — it is that the work it does, the operational hygiene of checking and correlating and flagging, is work that humans are bad at sustaining. A person will check new leads diligently for three days, intermittently for a week, and then forget for a month. An operator checks every thirty minutes, every day, without exception. The consistency, not the intelligence, is what makes it valuable.

From here, you add systems. A second MCP server. A more sophisticated heartbeat. Cross-system correlations that were impossible when the agent only knew one platform. Each addition compounds because the operator can now reason across a wider surface area. The CRM-only agent that qualified leads becomes the CRM-plus-ERP agent that qualifies leads and checks payment history becomes the full-stack operator that sees the entire customer lifecycle.

But that is later. Right now, you have one operator, one system, one process running autonomously. That is enough. That is the proof that the architecture works, that the MCP connection is real, and that an external agent can do useful work in your business today. Not next quarter. Not after the vendor ships the feature. Today.

---

*Next: [Superpowers →](/chapters/08-superpowers)*
