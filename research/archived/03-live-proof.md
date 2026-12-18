# Live Proof: Agent vs. Automation — What Clawable Actually Did

> **Date:** 2026-04-19  
> **Source:** Clawable daily log + SIM-011 dispatch  
> **Purpose:** Handbook 2.0 — evidence that agents see across modules

---

## The Core Argument

> A dashboard shows data but doesn't choose action. An automation reacts to triggers but doesn't see across modules. An agent sees expenses + contracts + orders + stagnant deals in the same moment and chooses action based on the combined state — not on what happened to trigger first.
>
> This is not an argument against automations. It's the argument for the layer needed above them.

---

## Live Evidence — Clawable 2026-04-19

The following happened on a single day, without human involvement, based on Clawable's actual memory log.

### 1. Cross-Module Correlation (Evening Sweep 19:26)

Clawable reported in a single sweep:
- 3 contracts in draft — **10M SEK unbooked**
- 3 expenses unregistered — **110,000 SEK**
- 1 order pending for 9 days — **89,700 SEK**
- 1 CRM task **14 days overdue**
- New lead Anna Larsson — task created with 48h deadline

None of these module-specific automations talk to each other. An expense-trigger flags old expenses. A contract-automation flags draft contracts. They never see the whole picture.

The agent saw that *expense + contract + order + overdue task* together constitute an operational risk pattern — not four separate bugs.

**Why this isn't automation:** You can't trigger "if expense AND contract AND order are in bad shape — report collectively." There's no common trigger. The agent reasons across modules in every heartbeat cycle.

---

### 2. Structural Anomaly Detection — Not Age Rule (SIM-011, 20:46)

Clawable received a minimal prompt: "review pipeline health."

It identified:
- **Anna Larsson** — score 75/100 but locked in `lead` status (one field against another)
- **3 cloned deals** for the same `lead_id` — 1.98M SEK in duplicate value
- **Proposal-deal** without expected_close or notes — 2 days stagnant
- **Zero CRM tasks** for the entire pipeline — *absence* as signal

A workflow triggers on age: "deal older than X days → reminder." It doesn't see that three deals are semantic duplicates of the same lead. It doesn't react to nothing existing.

**Concrete:** 4 findings, 3 CRM tasks created, 1.98M SEK in duplicates flagged — from a minimal prompt without hard-coded rules.

---

### 3. Contextual Scoring — Not Threshold Rule (SIM-010, 12:56)

Lead: Anna Larsson, CFO, 25-person consulting firm, seeking order management, source Google.

Clawable score: **90/100**

Reasoning:
- CFO = decision maker (+20)
- 25-person consulting firm = ICP match (+25)
- Order management = core use-case (+15)
- Google/website = high intent (+20)
- Business domain (+10)

A workflow sets `if score >= 60 → qualified`. It doesn't understand the difference between a VP at a 5-person firm and a CFO at a 25-person firm with active need — both could have score 65. The agent reasons about the combination, not individual fields.

---

### 4. Pattern Diagnosis — Not Just Alerting (15:26 content sweep)

Clawable flagged: 15 blog posts published on April 10 in a 13-minute burst — then total silence for 9 days.

Interpretation: *"automation may have stalled"* — not "no one has published."

This is a hypothesis about cause, not an alert about status. A workflow sends "no post for 7 days → reminder." It doesn't know that a burst pattern followed by silence indicates something broke, rather than a conscious choice.

---

## Emerging Patterns

| Situation | Automation | Agent |
|---|---|---|
| Stagnant deal | Triggers on age | Judges age + value + stage + notes + duplicate risk |
| New lead | Threshold scoring | Combines role + company size + need + channel |
| Expense not approved | Flags per row | Sees expense + contract + order as a risk pattern |
| No blog for 7 days | Alert | Interprets burst pattern as sign of stalled automation |
| Pipeline without tasks | Nothing — no trigger for absence | Reacts to the absence itself |

**What cannot be automated:** reaction to absence, cross-module reasoning, context-sensitive severity, pattern diagnosis (cause vs. symptom).

---

## Connection to Existing Research

- `the-automation-ceiling.md` — the statistical foundation (29% of salespeople's time on selling, 67% manual invoice entry, etc.)
- `AUTONOMOUS-OPERATORS.md` — the reference implementation (Clawable as external COO)
- `embedded-vs-orchestrated-autonomy.md` — the architecture argument

This note is the **empirical evidence** — not theory but logged reality from a production day.

---

## What This Proves

Clawable is not a demo. It's a live operator. On 2026-04-19, it:

1. **Saw what automations couldn't** — cross-module patterns that have no single trigger
2. **Judged what rules can't** — contextual scoring that weighs multiple signals
3. **Acted on absence** — detected when nothing happened when something should have
4. **Diagnosed patterns** — distinguished between "automation broke" vs "conscious choice"

This is the automation ceiling in action. And this is how you break through it.
