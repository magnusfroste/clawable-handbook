# SIM Scenarios — Workflow vs. Agentic AI

> Understanding the difference through concrete examples and metaphors.

---

## The Core Difference

### Workflow/Automation: The Train on Tracks

**Metaphor:** A train that can only go where the tracks lead.

**How It Works:**
```
IF [condition] THEN [action]
```

**Limitations:**
- Can only follow predefined paths
- Can't react to what's missing
- Can't make decisions outside the tracks
- Breaks when tracks end (edge cases)

**Example:** "If new lead created → send welcome email"

---

### Agentic AI: The Helicopter

**Metaphor:** A helicopter that can fly anywhere, see the whole landscape, and land where needed.

**Capabilities:**
- Can see the whole picture (cross-system correlation)
- Can react to absence (noticing what's missing)
- Can make independent decisions (contextual judgment)
- Can self-heal (retry, adapt, recover)

**Example:** "I see 3 contracts in draft, 3 expenses unregistered, 1 order pending, and 1 task overdue. These are connected risks. I'll create tasks and flag the issues."

---

## SIM-001: Lead Qualification

### What a Workflow Does:
```
IF lead.source == "website" THEN score = "medium"
IF lead.source == "referral" THEN score = "high"
```

**Limitation:** Only looks at one field (source). Can't see the full context.

### What an Agent Does:
```
Analyzes: role + company size + need + channel + history
Score: 78/100 (high priority)
Recommendation: "Contact within 2 hours"
```

**Advantage:** Sees the whole picture, makes contextual decisions.

**Metaphor:** 
- **Workflow:** A filter that sorts mail by zip code
- **Agent:** A personal assistant who reads the letter, understands the content, and decides who should receive it

---

## SIM-009: Quote-to-Cash (Q2C)

### What a Workflow Does:
```
IF order.status == "approved" THEN create_invoice
```

**Limitation:** Only triggers on specific conditions. Can't handle edge cases.

### What an Agent Does:
```
1. Finds orders ready for invoicing
2. Selects correct line items
3. Navigates approval gates
4. Creates invoice autonomously
5. Handles exceptions (missing contract, wrong pricing)
```

**Advantage:** Handles the 20% of edge cases that workflows miss.

**Metaphor:**
- **Workflow:** An assembly line that builds the same product
- **Agent:** A craftsman who can adapt to custom requests

---

## SIM-009c: Blog Generation

### What a Workflow Does:
```
IF new_product THEN create_blog_draft
```

**Limitation:** Can't write content, only triggers a template.

### What an Agent Does:
```
1. Reads live business data (sales, products, trends)
2. Chooses relevant topics
3. Writes blog post in COO voice
4. Publishes autonomously
Time: 45 seconds vs. 3-4 hours manual
```

**Advantage:** Creates original content, not just templates.

**Metaphor:**
- **Workflow:** A photocopier (copies existing content)
- **Agent:** A journalist (creates new content from data)

---

## SIM-016: Period-End Close

### What a Workflow Does:
```
IF period_end_date THEN run_close_checklist
```

**Limitation:** Can't handle exceptions (unmatched transactions, missing data).

### What an Agent Does:
```
1. Runs accounting reports (BS + P&L)
2. Detects imbalances
3. Proposes adjusting journal entries
4. Decides whether to lock period
5. Handles edge cases (missing invoices, timing differences)
```

**Advantage:** Makes judgment calls that workflows can't.

**Metaphor:**
- **Workflow:** A checklist that gets ticked off
- **Agent:** An experienced controller who knows when to proceed and when to pause

---

## SIM-017: Bank Reconciliation

### What a Workflow Does:
```
IF bank_transaction.date == accounting_entry.date AND bank_transaction.amount == accounting_entry.amount THEN match
```

**Limitation:** Only matches on exact date/amount. Misses the 20% that don't match perfectly.

### What an Agent Does:
```
1. Runs bank reconciliation check
2. Matches transactions with contextual understanding
3. Identifies 20% unmatched transactions
4. Proposes matching suggestions
5. Reports findings with severity
```

**Advantage:** Understands context (timing differences, legitimate variances).

**Metaphor:**
- **Workflow:** A barcode scanner (exact matches only)
- **Agent:** A detective who pieces together clues to find connections

---

## The Key Differences Summary

| Aspect | Workflow/Automation | Agentic AI |
|--------|---------------------|-------------|
| **Decision-making** | Predefined rules | Contextual judgment |
| **Edge cases** | Fails or skips | Handles with reasoning |
| **Cross-system** | Siloed (one system at a time) | Correlated (sees all systems) |
| **Absence detection** | Can't detect "nothing" | Notices what's missing |
| **Self-healing** | Fails on error | Retries, adapts, recovers |
| **Time to value** | Fast setup, limited scope | Fast setup, unlimited scope |

---

## The Bottom Line

> Workflows are like trains on tracks - reliable but limited to predefined paths.
> Agents are like helicopters - they can see the whole landscape and go where needed.

**For Business Leaders:**
- Workflows automate the easy 80%
- Agents handle the complex 20% that workflows can't touch
- Together, they create a complete automation strategy

**For Builders:**
- Use workflows for deterministic tasks
- Use agents for judgment calls and edge cases
- Combine both for maximum value

---

_Next: Add to memory for future reference_
