# Real-time Agent Loops

> *A workflow runs when triggered. An agent listens while you talk.*

## The Third Modality: Live Consultation

Until recently, every agent interaction followed the same pattern:
1. Human sends a message
2. Agent thinks, acts, replies
3. Human reads, reacts, sends again

**Asynchronous. Turn-based.** Like email with a brain.

The gap was obvious but unsolved: in the real world, decisions don't happen between messages. They happen **while people are talking**. In meetings. On calls. At the stand-up board.

Now agents can too.

## How It Works

Real-time voice loops changed the topology of agent interaction. Instead of text in → reasoning → text out, the loop is:

```
Audio stream → live transcription → agent reasoning → tool calls → structured response → synthesis → audio out
```

The key difference isn't speed. It's **context**. The agent hears the same conversation the human hears — the objections, the hesitations, the things that almost got said but didn't. It reasons on that live context and consults tools while the meeting flows.

Not before. Not after. **During.**

## A Concrete Example: Google Meet

OpenClaw's Google Meet participant plugin (v2026.4.24) demonstrates the pattern:

A product review meeting starts. Three people discuss a stalled deal. The agent:
- **Joins the call** as a participant — not a recorder, not a scribe, a **consultant**
- **Listens** to the full conversation — tone, pace, what's emphasized vs. glossed over
- **Consults tools in real-time** — pulls the deal data, the last three customer interactions, the competitor pricing
- **Chips in** with structured context: *"You mentioned they're pricing-sensitive. Their last renewal was 14% below market — here's the actual number."*
- **Captures decisions** as they're made — not transcribed, **structured** — action items with owners, deadlines, rationale
- **Exports artifacts** — conference records, smart notes, participant attendance, recordings

The human doesn't pause the meeting to ask a question. The agent doesn't wait for a separate follow-up message. It's **there**, in the room, reasoning alongside everyone.

## Why This Matters

### For Business Leaders

This is the difference between "AI that helps me work" and "AI that works with me."

- **Meeting notes → meeting intelligence.** Not just what was said, but what the data says about what was said
- **Action items → autonomous follow-through.** The agent didn't just capture the to-do — it can start the work
- **Cross-meeting pattern detection.** The agent attended yesterday's call too. It noticed the same objection came up. It flags it.

### For SaaS Vendors

This is the "agent-ready" signal enterprises are looking for.

If your product supports MCP tool exposure, an external agent can:
- Listen to how customers talk about your product
- Pull your live data in real-time during the conversation
- Make recommendations grounded in actual usage, not guesses
- Execute actions without the meeting breaking flow

**This is what "operated by an external brain" looks like in practice.** Not a dashboard. Not a report. A participant.

## The Modality Stack

The evolution of agent interaction:

| Modality | Pattern | Example |
|----------|---------|---------|
| **Text** | Async, document-style | Chat, email, tickets |
| **Voice** | Async, voice-note-style | Voice messages, TTS summaries |
| **Real-time** | Live, multi-party | Meetings, calls, stand-ups |

Each layer doesn't replace the one below. It **extends** it. The agent that can handle a meeting can also handle the follow-up email and the ticket it generates. The full stack is the product.

## What This Means for Handbook v2

The previous assumption — "agents are text-based tools" — was a bootstrap limitation, not a fundamental truth. Real-time loops are now possible, and they fundamentally change the value proposition:

- **Before:** "An agent can automate your repetitive tasks"
- **After:** "An agent can sit in your most important meetings and make them better"

The ROI shifts from "hours saved on busywork" to **"quality decisions in real-time."**

---

*Signal source: OpenClaw v2026.4.24 — Google Meet participant plugin, realtime voice loops, DeepSeek V4 integration*
