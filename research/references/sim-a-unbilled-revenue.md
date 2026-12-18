# SIM-A: Unbilled Revenue Audit
**Scenario:** Obifakturerad tid — unbilled timesheet hours across active projects  
**Purpose:** Handbook evidence for cross-module revenue integrity finding  
**MCP endpoint:** `https://rzhjotxffjfsdlhrdkpj.supabase.co/functions/v1/mcp-server`  
**Date:** 2026-04-24

---

## Part 1 — Game Master Briefing (Claude as GM)

> *Seed FlowWink with stage data that creates a realistic unbilled-revenue scenario. The goal is plausible B2B data — not obviously fake. Use Swedish company names and realistic consulting rates.*

### Stage data to create

**Projects (4 total):**

| Project | Client | Status | Logged hours | Invoice status |
|---------|--------|--------|-------------|----------------|
| Digital Transformation Phase 2 | Göteborg Logistics AB | Active | 47h @ 1,800 SEK/h | No invoice generated |
| Q1 Reporting Automation | Malmö Finans Group | Active | 23h @ 2,200 SEK/h | No invoice generated |
| Website Redesign | Karlstad Retail AB | Completed | 31h @ 1,600 SEK/h | Invoice sent ✓ (clean) |
| ERP Integration Support | Sundsvall Tech | On hold | 12h @ 2,000 SEK/h | No invoice — client on hold |

**CRM state:**
- Göteborg Logistics AB: active deal in pipeline, stage "Proposal" — relationship warm
- Malmö Finans Group: no active deal — last contact 6 weeks ago
- Karlstad Retail AB: marked "Customer" — project complete
- Sundsvall Tech: deal marked "On hold" — pending client budget confirmation

**Invoices:**
- One invoice exists for Karlstad Retail AB (paid)
- No other invoices linked to the above projects

**Expected finding:**
- 2 active unbilled projects with hot/warm client relationships → immediate invoicing action
- 1 on-hold project worth flagging for AM review before invoicing
- Total unbilled estimate: ~70h+ → ~130,000–150,000 SEK

---

## Part 2 — Clawable Assignment

### Option A: Whisper (direct one-time prompt)

Paste directly into Clawable's chat interface or via OpenResponses API:

```
You are operating FlowWink on behalf of the business owner.

Run a full unbilled revenue audit. Your objective:

1. Find all projects that have logged timesheet hours with no corresponding invoice generated.
2. For each unbilled project: identify the client, total logged hours, applicable rate if available, and estimated unbilled value in SEK.
3. Cross-reference each client against the CRM: is there an active deal or recent contact? Is the relationship warm, cold, or on hold?
4. Flag any project where billing has been delayed beyond 14 days since last timesheet entry.
5. Summarize total unbilled exposure across all projects.

Return your findings as a structured report:
{
  "unbilled_projects": [
    {
      "project": "...",
      "client": "...",
      "unbilled_hours": N,
      "estimated_value_sek": N,
      "crm_status": "active | cold | on_hold",
      "days_since_last_entry": N,
      "recommended_action": "..."
    }
  ],
  "total_unbilled_hours": N,
  "total_estimated_value_sek": N,
  "summary": "..."
}
```

### Option B: Heartbeat Objective (via create_objective)

Add as a standing objective in Clawable's operating context:

```
OBJECTIVE: Weekly Unbilled Revenue Sweep

Every Monday at 08:00, run a full timesheet-to-invoice reconciliation:
- Find all projects with logged hours and no linked invoice in the last 30 days
- Cross-reference client CRM status (active / cold / on hold)
- Flag any unbilled amount >50,000 SEK as HIGH priority finding
- Flag any client with cold CRM status + unbilled hours as RELATIONSHIP RISK
- Report via openclaw_report_finding with severity and recommended action
- Do not invoice automatically — surface for human approval only
```

---

## Part 3 — Evidence Capture

When Clawable returns findings, record:

### Timing log
- Assignment sent: `HH:MM:SS`
- First finding returned: `HH:MM:SS`
- Full report complete: `HH:MM:SS`
- Total elapsed: `Xs`

### Finding log (fill in from actual output)

```
Finding 1:
  Project: _______________
  Client: _______________
  Unbilled hours: ___h
  Estimated value: ___ SEK
  CRM status: _______________
  Agent recommendation: _______________

Finding 2:
  [...]

Total unbilled exposure: ___ SEK
Cross-system connections made: ___ (timesheet ↔ invoicing ↔ CRM)
```

### What to capture for the handbook

Three things that make this publishable:
1. **The number** — total unbilled SEK found in a single pass (the headline)
2. **The cross-module proof** — agent read timesheets AND invoices AND CRM in one context
3. **The relationship nuance** — did it distinguish between "invoice now" and "hold pending client status"? That distinction requires reasoning, not just threshold-checking.

---

## Part 4 — Handbook Integration

This SIM is designed for **Business Edition Ch03 addendum** or a new **Ch03-bis: The Second Pass**.

If the finding is strong (>100,000 SEK unbilled, clear cross-module reasoning), it can stand as a second proof point in Ch03 — reinforcing the structural argument with a different business domain (services revenue vs deal integrity).

Draft framing for the handbook:
> *"A second pass, a different domain. The same operator, the same instruction style — one open prompt, no checklist. This time: revenue that had been earned but never invoiced."*

---

*Run this SIM, log the findings, and report back for handbook integration.*
