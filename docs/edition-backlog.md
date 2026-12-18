# Edition Backlog — Material Awaiting a Future Edition

From the exhaustive 12-month inbox sweep (July 2026, ~1,075 threads,
frostiemails@gmail.com). Ranked findings that passed triage but were held
out of the July launch edition for pacing/energy reasons. All are
newsletter-reported — verify primary sources before use, per evidence
discipline.

**Woven into the July edition already:** Meta-Harness (builder ch 35,
verified against arXiv 2603.28052), agent cost governance / FT cost-capping
(business ch 11 + budget boundary in ch 14), Capgemini trust decline
(ch 14), MIT warm-negotiator tournament (ch 14), Anthropic April platform
cutoff (ch 7), BCG AI at Work 2026 (chs 11, 15), all-four-payment-giants
(ch 13).

> **Book 3 material does not belong in this file.** *The Learning Operator*
> has its own home: `docs/book3-inbox.md`. This backlog is for the two
> published editions only.

## For December 2026 (watch item — do NOT weave before the facts settle)

D1. **The operator nobody wrote a mandate for (Nvidia, November 2026)** → business
    ch 14, under "The Human Analogy". Architecture lesson only, the way ch 7
    handled the June model events. Verified and safe to use: Jensen Huang
    resigned as President, CEO and director effective immediately on
    2026-11-12 (Nvidia press release + 8-K, no reason given); CFO Colette Kress
    interim CEO; no successor had been prepared; the board appointed its
    FIRST-EVER chair (Harvey C. Jones) only afterwards. The lesson: capability
    without a mandate layer and without a replaceable seat is the same failure
    in a human operator as in an agent — pairs with ch 8's exit test ("can the
    operator leave?").
    **Rules:** (a) personal conduct, the intelligence allegations and the
    chip-diversion investigations stay OUT of the book — partly unverified
    claims about a named person, and not needed for the lesson; (b) never
    frame it as "agents are more trustworthy because they have no emotions" —
    the book's claim is mandate + log + human gate, and models are measurably
    persuadable (Wharton, 126,000 conversations: 35.3% → 51.3% compliance
    under persuasion tactics); (c) re-check before weaving: board meeting
    2026-11-18, FT comeback report 2026-11-15, congressional interview
    2026-12-01 — if he returns, the lesson still holds but the wording changes.
    Candidate line: "We write a mandate for the agent and call it governance.
    We rarely write one for our most capable human, and call that trust."
    Supporting stat (secondary sources, verify PwC original): ethical lapses
    were the top reason for forced CEO exits in 2018 (39%).
    LinkedIn version drafted 2026-11-16 (deep link to ch 14 #the-human-analogy).

D2. **A second live proof, from a real client engagement (autumn 2026)** →
    candidate for business ch 3 (a replication of the April 19 sweep, this
    time not a simulation) or ch 11; LinkedIn post first. Generalised on
    purpose — rounded figures, no industry, no names; the insight does not
    depend on the exact numbers:
    - **The mess:** roughly a thousand emails with invoice PDFs (some scanned,
      no text layer), an accounting system with a few thousand vouchers and
      well over a thousand invoices, and an ERP — none of it joined up.
    - **What the agents built from it:** a reconciliation (does the material
      match the books?), a cost view across about a hundred projects and some
      fifty customers, and a briefing for the COO every weekday morning. The
      agent wrote the briefing's script and schedule itself.
    - **What surfaced:** a few dozen invoices the earlier manual compilation
      had missed; after that, more than nine tenths of the cost tied to a
      project. First morning briefing: about a million SEK overdue by nearly
      four months, and about a million SEK not yet invoiced on orders already
      past delivery.
    - **The mandate, visible:** accounting access read-only by construction,
      report fields a person had locked that the agent could not change,
      nothing written without a clear instruction.
    **Rules:** keep it at this level of generality (exact figures stay in the
    editor's local notes); the sums are the agent's own, so `partial` until
    confirmed; never "objective / no emotions" — the agent also miscounted and
    the publish check caught it. Tireless and checkable, not infallible.

- **D3 — DONE 2026-11-18: skill count 500+ → 600+, dispatch pair → trio.**
    Recounted from the shipped artifact (674 module-owned skills, 68 modules)
    and swept; Builder ch 12 now documents `read_skill`. Still open from the
    same read of the FlowWink docs — platform features the book does not
    describe yet, candidates only, each needs a mapped question first:
    - **FlowWork** (Aug 2026): a third consumer of the same skill catalog —
      the human's chat surface, read-only and fail-closed, running the same
      dispatch tools. "One catalog, three consumers" would extend ch 15.
    - **Connected agents** (Oct 2026): one key, one agent, one owner — "an
      agent never reaches further than its owner". A platform-level mandate
      rule; natural fit for Business ch 14's two-layer paragraph.
    - FlowWink's own docs disagree on the module count (README says 66 in
      one place and 68 in another, docs/README says 70; the code has 68).
      Their drift, not ours — tell the flowwink session.

- **D4 — Business ch 10, one phrase to check against the log.** The
    follow-up test says the orchestrator sent the finance operator a note
    "confirming the hold". The run log of May 10 has that note as generic
    (verify the invoice is paid; no new commitments on unpaid debt). Found
    during the ch 14 audit of 2026-11-18; ch 14 is corrected, ch 10 is not.

- **D5 — /claws gallery, first entry candidate.** The gallery planned for
    August was never built. A film an agent directed in AgentTake, 55 logged
    steps, meets the logged-operation rule (the making-of is the proof — the
    film's own content is a staged demo with a fictional company). Needs a
    stable public address and a corrected cut before it is linked.

- **D6 — One model, three harnesses: Shipholm Studio's builder agent
    (logged 2026-12-12 → 14).** Source: `docs/harness.md`, section
    "5. Trials", in the private `shipholm-studio` repo, written by the
    shipwright session from Studio's turn records. Shipholm may be named in
    the book (Magnus, 2026-12-14); tenant ids and account names never.

    *What ran.* Shipholm Studio lets a person describe an app and an agent
    build it. The builder was Hermes over ACP. Twelve fixed build tasks
    (`docs/tasks.md`) were run through three agents behind the same seam and
    the same proxy model: Hermes, **zerostack** (an open-source Rust agent,
    run 2026-12-12) and **shipwright**, an agent of Shipholm's own (Go, one
    ~7 MB binary, first version 2026-12-13, written from what the zerostack
    run showed). The agent is switched per account with one setting.

    *The strongest round* — night of 2026-12-13/14, three rounds of twelve
    per agent, 72 turns, every one of the 946 model calls answered by the
    same model:

    | Per round of twelve (mean of three) | shipwright 0.2.8 | Hermes 0.23.3 |
    |---|---|---|
    | Tokens | 3.07 M | 4.89 M |
    | Seconds | 1,801 | 2,529 |
    | First sign of life (median) | 3–5 s | 22–24 s |
    | Passed Studio's turn checks | 29 of 36 | 16 of 36 |
    | Agent's memory per project | 6–11 MB | ~375 MB gateway + ~215 MB viewer |

    *The counterweight — travels with the numbers or the numbers do not
    go in.* Opened in a browser, 2 of shipwright's 21 apps had a runtime
    error, none of Hermes' 21; the behaviour checks read 119 passed / 31
    failed for shipwright against 129 / 24 for Hermes. The agents ran after
    each other, not side by side. zerostack as it stood lost: 5.72 M tokens
    on its one round (Hermes 4.69 M), more rule misses, no attached pictures
    — it became the requirement list, not the replacement.

    *Where it would go.*
    - **Builder ch 5b (The Harness)** — the measured case for the chapter's
      thesis: same model, different harness, 37 % fewer tokens. Candidate
      tags: the cost, time and memory figures `validated` (logged turn
      records, repeatable with the task file); "a specialised harness beats
      a general runtime" stays `hypothesis` until quality is level.
    - **Business ch 8 (the exit test)** — the builder agent was replaced for
      one account with one setting because everything crosses ACP. The exit
      test, passed by the agent itself.
    - **Builder ch 6** — at most one line on ZeroClaw. It is NOT the agent
      that was trialled: in Studio it is "read, not run" (candidate list,
      2026-11-24). It is a deployable template in AgentHotel since
      2026-11-24 (public README: "deployed with pairing on, since the image
      ships with it off"). zerostack ≠ ZeroClaw — do not merge them.
    - **Builder ch 33 sync check:** AgentHotel's README now says seven
      runtimes plus templates; verify the chapter's list when this is woven.

    *Author reflection (Magnus, 2026-12-14 — frame it as his, not as a
    finding).* Writing your own ReAct loop in 2026 looks mad with this much
    open source around. But specialisation can pay: a general runtime's
    gateway does a great deal a builder never uses, and that weight is what
    counts when the target is 5,000 studios open at once.

    *Our arithmetic on the measured figures, not a measurement at scale:*
    about 560 MB of a 700 MB active project was Hermes; 5,000 of those is
    ~2.8 TB for the agent alone, against 30–55 GB at shipwright's 6–11 MB.
    The preview server (~130 MB each) is the same either way.

    *Gate.* Hold until (a) Shipholm decides which agent is the default,
    (b) the two are level on apps that work when opened, or the gap is
    stated, and (c) there is a second day of data — everything above is
    from three days. The incident-to-component story is Book 3 material and
    sits in `docs/book3-inbox.md`, not here.

    *Watch log.*
    - **2026-12-15** (harness.md, PR 167; shipwright 0.2.9 → 0.3.3). Gate:
      (a) no decision; (b) no new browser comparison — the 2-of-21 against
      0-of-21 still stands; (c) not met — the new rounds are the same
      night, one round per version. New measured facts:
      - *Cost is now read from the calls, not estimated.* Per round of
        twelve, in the proxy's own units: shipwright 0.2.8 0.0301 (mean of
        three), Hermes 0.0497 (mean of three). About 96 % of input was read
        from the provider's cache at an eighteenth of the price, so a round's
        cost was 51 % output, 28 % cached input, 21 % new input. The source's
        own sentence: tokens are a poor measure of cost. **If this is woven,
        lead with cost and seconds, not with "37 % fewer tokens".**
      - *The margin narrowed after 0.2.8.* Single rounds: 0.2.9 4.16 M
        tokens / 2,436 s / 0.0393; 0.3.0 3.66 M / 2,030 s / 0.0323; 0.3.1
        4.04 M / 2,064 s / 0.0357 (Hermes 4.89 M / 2,529 s / 0.0497). Model
        calls rose from 156 (level with Hermes) to 171–196. The render check
        and the server tool cost something. The source says a change in cost
        needs three rounds to show, so these are not yet a new headline —
        but the 0.2.8 figures are the best case, not the current one.
      - *Studio's checks:* 10, 11, 11 of 12 on those single rounds (Hermes
        mean 5.3). One of the misses was the check's own fault, see below.
      - *A second model, for the first time.* Ten calls of one turn fell
        over to another model; that turn cost 0.0203 where the same task
        cost 0.0034, and the round 0.0545 instead of about 0.034. The source
        records the cost only — it does not say whether that model's tool
        calls came out right. Rule it draws: a round's cost is comparable
        only when one model answered all of it.
      - *A false alarm in the yardstick.* Studio's `server` check read one
        file; the model splits a long server into modules, as the rules ask,
        so the check failed a correct app in three of four rounds. Corrected
        and merged 2026-12-15 (not live when read). The "passed checks" row
        above is therefore slightly unfair to shipwright from 0.3.1 on.
    - **2026-12-16** (harness.md, PR 171; shipwright 0.3.4 → 0.3.6). Gate:
      (a) no decision; (b) no new browser comparison; (c) moved halfway —
      2026-12-15 is a second day of measured rounds, but for shipwright
      only. Hermes was not run again, so the comparison itself is still one
      night old. New measured facts:
      - *0.3.4 against 0.3.2, same model edition.* Six of the twelve tasks
        (the ones that vary between rounds), three rounds against two.
        Summed means: model calls 116 → 93, tokens 2.75 M → 2.07 M, cost
        0.0250 → 0.0202 — about a fifth lower. Seconds 1,531 → 895, but the
        source says plainly that the seconds are not the agent's: the model
        answered almost twice as fast that day. Turns with every check
        passed: 7 of 12 → 8 of 14, i.e. level.
      - *How the change was chosen:* the failed sessions were read first,
        and two of the session's own guesses did not hold. Method worth a
        line if this is woven — measure, read, then change.
      - *The model is part of the measurement.* A first try that day was
        stopped after five turns because the proxy's automatic route served
        a different model (249 s a call, then the fallback at about six
        times the price). Rule the source draws: check which model is being
        served in the first minutes of a run and stop if it is not the one
        the comparison was made with.
      - **Not yet in harness.md — reported in the shipwright session only,
        treat as `partial` until logged:** the provider published a new
        edition of the same model. 0.3.6 on it, same six tasks: cost per
        set 0.020 → 1.19 (about sixty times), tokens 2.07 M → 5.06 M, model
        calls 93 → 131; turns with every check passed 8 of 14 → 13 of 18,
        and all 18 turns finished. The price per token is twelve times
        higher and hidden reasoning is billed as output; the session flags
        that the price entry at the proxy may be wrong and has asked Magnus
        before going on.
      - **Consequence for D6:** every Hermes figure above was measured on
        the old edition. If the new edition becomes the default, the
        comparison has to be run again for both agents before any number
        here is used. This also makes the fourth gate explicit: (d) both
        agents measured on the model that will actually be served.
    - **2026-12-17** (harness.md, PRs 182–187; shipwright 0.3.7 → 0.3.12).
      Gate: (a) no decision; (b) no browser comparison — every new round
      says "no browser", and two turns recorded as `done` left an app that
      did not work (below); (c) two more days of rounds (16 and 17 Dec),
      shipwright only; (d) further away, not nearer — since 2026-12-16 the
      calls go through a new gateway to a model on the owner's own cluster,
      and Hermes has not been run there at all. New measured facts:
      - *Yesterday's `partial` is now logged:* 0.3.6 on the provider's new
        edition, 18 of 18 turns done, 13 of 18 with every check passed, the
        six tasks 1.19 against 0.02. Most of the output was reasoning nobody
        saw (11–26 k tokens visible, 57–107 k billed). 0.3.7 added a
        reasoning setting; its effect on a whole task is "not measured".
      - *A gateway that did not keep up.* First run on the new gateway,
        with other accounts building: one of four turns ended inside the
        runner's 25 minutes, median call 16–29 s against about 5, three
        turns dead on a timeout. Same gateway that evening, alone: six of
        six done, median call 3.2 s. **The first evidence on the
        5,000-studios question, and it points at the gateway, not the
        agent's memory** — keep it beside the arithmetic above.
      - *One round each of six tasks on that gateway* (its own unit, not
        comparable with the figures above): 0.3.8 0.058 / 2.30 M tokens;
        0.3.10 0.073 / 3.46 M; 0.3.11 0.080 / 3.66 M. The source says the
        spread between rounds is as large as the differences.
      - *"Done" with an app that did not work, twice.* 0.3.10: a game whose
        last build was never run (the token ceiling cut the turn after a
        repair); the record said `done`, build passed. 0.3.11: a quiz whose
        server answered 404 to everything; the agent told the person it was
        ready. Both became components the same night (Book 3 inbox). These
        are shipwright's own findings about itself, without a browser — so
        gate (b) is now known to be open in two more ways than the 2 of 21.
      - *The checks cost.* The quiz task took 697 k tokens on 0.3.10 and
        1.78–1.82 M on 0.3.11–0.3.12, stopped by the ceiling each time.
        The 0.2.8 figures in the table above are now nine versions old.
      - *A recordings fault found across the account's projects:* 18 of 197
        (83 with recordings) asked for sound files they did not have. The
        check that finds it (0.3.9) named four correct projects in its
        first version and one more in a live round; 0.3.10 corrected that.
      - **Editor's read:** the story has changed shape. It is no longer
        "a specialised harness is 37 % cheaper"; it is "each thing the
        agent called done and was not became a check, and the checks are
        what the tokens now go to". That is a Book 3 story first. For ch 5b
        nothing here is usable until Hermes is run again on the same
        gateway, same model, same tasks, and both are opened in a browser.
    - **2026-12-18** (harness.md, PRs 188–194; shipwright 0.3.13 → 0.3.15,
      and **pi** run for the first time). Gate: (a) no decision; (b) moved
      a little — the browser checks were run again and said the same for
      shipwright and pi, but Hermes was not in that run and no runtime-error
      count is given; (c) one more day; (d) unchanged — one Hermes turn was
      started on the new gateway and ended on a timeout at start, not
      counted. New measured facts:
      - **pi beside shipwright — the test of "did it need to be built from
        scratch".** pi 1.10.0, open source, unchanged, behind the same seam,
        same model, six tasks once each, one after the other (night of
        2026-12-17/18):

        | Six tasks, one round | shipwright 0.3.14 | pi | shipwright 0.3.15 |
        |---|---|---|---|
        | Model calls | 84 | 57 | 95 |
        | Tokens | 2.20 M | 0.87 M | 2.80 M |
        | Seconds | 1,469 | 1,297 | 1,507 |
        | Turns that failed a check | 1 of 6 | 5 of 6 | 1 of 6 |

        Why, in the source's words: pi is cheap because its calls are small
        (median input 15 k tokens against 28 k; first call about 4 k against
        about 9–10 k), not because it does less per call. And it does less
        of what the rules ask: everything through the shell, the share card
        left out, 8 spoken lines of 12, two servers over the length limit.
        Caveat the source states: the two did not carry the same rules the
        same way (shipwright has them whole in its prompt, pi read them with
        one shell command); a second pi round with the rules named in its
        prompt is listed as left to do. One round each.
      - **What this does to the claim.** The cost advantage no longer
        belongs to the home-built agent: an unchanged minimal open one used
        about 40 % of the tokens. What shipwright has, measured, is rule
        adherence (1 of 6 against 5 of 6). So the defensible sentence, if
        this is ever woven, is narrower still than "specialisation": *the
        loop is cheap to get anywhere; what the specialised harness buys is
        the checks.* Do not write "37 % fewer tokens" anywhere.
      - *0.3.13, the quiz read call by call:* about thirty of 89 model
        calls repaired something the tools could have taken or said at
        once. After the changes, three quizzes: 13–16 calls and 281–315 k
        tokens (42–47 calls, 1.8 M before); seven of seven turns done,
        every check passed. But a full round the same night had the quiz at
        1,270 k in 34 calls, and over five quizzes 10–34 calls. The source:
        "shipwright's numbers move a lot between runs".
      - *Times that morning say nothing about the agent:* the gateway wrote
        20–35 tokens a second against about 130 in the night.
      - **Editor's read:** two honest results in two days cut against the
        simple story (checks cost tokens; pi is cheaper). That is what makes
        it worth a chapter later — and why nothing goes in now. Still
        missing for ch 5b: Hermes on the current gateway, pi with the same
        rules, and a person opening the apps.

## Editorial read of the business track, 2026-11-18 (fresh-reader pass)

Read foreword–ch 15 end to end against the editorial map and the reading
stats. Stats are small after the foreword (4–30 views per chapter), so treat
depth figures as directional.

**Status: applied the same day** (Magnus: "kör förordet och kapitel 3 först
sedan resten") — E1, E2 (light version: numbers preview + Act IV tightened,
no 03b), E3, E4 (11 + 11b "The CFO Case"), E5, E6, E8, E9, E10 and the small
fixes. **Still open:** E7's measured number for the workhorse (only the two
table rows were removed); ch 9's "1997 internet" section is a second analogy
and was left standing; ch 11 is still ~5,200 words; the TL;DR appendix still
carries "USB-C for AI" (now its only home). Watch the foreword → ch 1
continuation rate and ch 3 depth for two weeks to see whether E1/E2 worked.
Deep links to anchors that moved from ch 11 to 11b (four days, workhorse,
accountability, findings-to-value) now land at the top of ch 11.

**Structure / energy**
- **E1 Foreword order.** 205 views, average depth 41%, 15% continue to ch 1.
  "Why I Built This" (the trust anchor) starts at ~60% depth, below edition
  metadata, the scenario disclaimer and "who this is for". Lead with the
  story; move the housekeeping down.
- **E2 Ch 3 loses readers at 34% depth** — where the five-moment walk-through
  starts. The 18.3x cascade is at the end. Options: preview the numbers table
  right after Act I; compress Act IV's three bug passages (one-bug rule); or
  give Act IV its own page (03b).
- **E3 Ch 4 anticlimax.** After €1.1M and 3 MSEK, the superpowers are priced
  at €30–54K a year, and "the agent does not create new value" contradicts
  ch 3's new customer and ch 11's revenue ranking. Cut or move the estimates.
- **E4 Ch 11 is three chapters** (7,600 words, two question boxes, three
  analogies). The four-days story — retell #1 in the editorial map — sits at
  ~75% depth. Split 11 / 11b (the CFO case).

**The clock**
- **E5** ~35 lines pin urgency to calendar 2026 ("in 2026", "from the
  sidelines in 2027", ch 11's "It is 2027. Your competitor deployed eighteen
  months ago"). From January these read as "you missed it" — the opposite of
  the invisible thread. Re-anchor to relative time. Also ch 1's "already
  behind" and its description ("will regret it by next quarter").

**World moved**
- **E6 Ch 7 "exactly one mature option".** Autumn 2026: always-on agents are
  shelf products, the project's own hotel runs three runtimes, Book 3 is on
  Hermes. Reframe path three as "an open runtime you can move" (ch 8's folder
  test + the AGENTS.md standard); OpenClaw stays as what the proofs ran on.
- **E7 Ch 11 fixed-cost workhorse** names mid-2026 model families and has no
  logged proof, while the project's own fleet now runs on owned hardware.
  Needs one measured number (token volume through the own gateway). The
  human-vs-operator table's "mood" and "sick days" rows contradict the
  2026-11-16 rule (never "agents are better because they have no emotions").
- **E8 Ch 9 observability section has no evidence.** Candidate: Kore.ai,
  June 2026, 70% of IT leaders report an agent failure their teams could not
  trace (vendor survey → `partial`; verify before use).
- **E9 EU AI Act.** High-risk deadline moved from Aug 2026 to Dec 2027
  (Digital Omnibus, in force 2026-07-27). The book mentions the Act once.
  Candidate line for ch 15's agenda: the date moved, the work did not.
- **E10 Dated names.** "Einstein Copilot" (chs 5, 8, 10 — ch 11 already says
  Agentforce), "ChatSpot", Copilot Studio pricing, readiness table "as of May
  2026".

**Small fixes found on the way**
- April 19 trigger: foreword says heartbeat, no prompt; ch 1 says "one
  instruction", ch 2 "a single open prompt" (that is the April 22 test).
- Ch 9 says "three things" and then covers six plus one unnumbered; two
  near-duplicate sentence pairs near the end.
- Analogy budget exceeded in ch 2 (horse + USB-C), ch 9 (motor + 1997
  internet + surgeon), ch 11 (excavator + solar panels + windows).
- Huang quoted as authority in ch 1 and ch 2; after November the ch 2
  closing quote is the one to drop.
- Ch 5 describes FlowPilot in the past tense. Ch 13 ends by announcing
  "your role" but the next chapter is the mandate layer. Ch 8 says the agent
  is "trained" on your business; it accumulates memory.

## For August (strongest candidates)

0b. ~~The named harness (H1–H11) + the Trace~~ **WOVEN 2026-08-13** into Builder
    chs 5/11/14 — see the field report. Remaining: nothing for Builder; the
    "every incident becomes a harness component" line is Book 3's spine. flowwink-local named and mapped
    the harness the same day this session added the harness bridge to Builder
    ch 5 — independently. Weavable now: the component map as the concrete
    instantiation of "harness = control plane"; the ruling that the harness is
    a platform primitive (not a module feature) consumed by internal AND
    external agents; "the harness is model-agnostic — swapping the model
    changes the engine, not the chassis"; "every incident becomes a harness
    component, permanently"; and H6 — objectives close on evidence from the
    activity log, never on model prose (verify-don't-trust as architecture).
    Hold the Trace as `partial` (data layer shipped, product surface next) and
    the H11 double-fire war story for ch 14's follow-through section.
    See `docs/fieldreport-harness-and-evidence-2026-08.md`.

0d. ~~Organizational readiness — the broken nerve thread~~ **JUDGED & WOVEN 2026-08-21.** Three of five passages taken (ch 9 the mirror, ch 6 the CSO parallel + embryo ordering, ch 7 the shadow-AI cure); the nerve-thread image DROPPED as a fourth telling of what chs 2/5/8 already own. No new chapter. Draft deleted once spent — the decision is recorded in the changelog and the full text remains in git history. Original entry below for the record:

0c. **The evidence ledger — the third gate.** Trust levels gate the *call*,
    approval requests gate the *action*, the evidence ledger gates the
    *claim*. Typed observations priced in one reviewable table
    (`human.entered` 0.95 → `model.inference` 0.25, `contradiction` 0) and the
    rule that makes it work: **no self-graded confidence** — "a model asked to
    grade its own certainty will, and it will be wrong in the direction that
    makes it look useful." Motivating bug is perfect drift-frame material
    (enrichment overwriting a rep's notes with an `og:description`, a verified
    phone with a regex hit). **GATED: proposed, no code written** — weave when
    it ships, or tag `hypothesis` explicitly. Also the substantive reply to
    the Olaf Paap authority/Sub-Origin thread (write-path half only).

0a. ~~The two tiers of tool metadata~~ **WOVEN 2026-07-22** (Builder ch 15
    "The Two Tiers of Tool Metadata" + ch 9/19 pointers) — round 3 verified
    the ending same day. Remaining for Book 3: the incident retold as a
    full operator-loop story (guess → challenge → log → fix → guardrail).
    Detail now lives in `docs/book3-inbox.md` (item 1); intake file deleted once spent.

00. **EXPERIMENT — Live Proof II: the seams between vendors.** The book's
    strongest remaining proof to produce. The April 19 finding was
    cross-MODULE (seams inside one platform, one data model — ch 8 now
    frames this honestly: "consider what vendor boundaries hide between
    five"). The cross-system equivalent is a prediction the book makes —
    and it is runnable, not just arguable: point Clawable at FlowWink
    PLUS a second live surface simultaneously (Fortnox via the community
    MCP servers named in ch 8, or any real second system) and log the
    first true cross-vendor finding — e.g. an unpaid invoice in system A
    correlated with a stalled deal in system B. Wider, darker seams, no
    shared schema → expect the finding to be larger, not smaller. Natural
    order to flowwink-local session once the proof week ends (~Jul 22);
    operator infra already running. Homes: ch 3 gets a fifth act or ch 8
    gets its closing proof; TL;DR + canonical numbers updated if a
    headline figure emerges. Until run: everything stays hypothesis-tagged.

0. **FlowPilot 2.0 proof weeks** — a 10-day production monitoring of
   FlowPilot running live at www.liteit.se (flowwink-local session,
   started ~Jul 12). First real longitudinal data on an embedded operator
   in production: follow-through completion rate, composite-pipeline runs,
   Curator proposals accepted/rejected, hollow-turn rate. Natural homes:
   builder ch 14 (2.0 section gets its production numbers), business ch 11
   (the value equation gets embedded-operator evidence). This is the
   book's own verification-funnel answer: don't claim it — log it.
   **Day-1 intake landed:** `docs/fieldreport-flowpilot-proofweek-2026-07.md`
   — findings 1–6 accepted for the August pass (Curator's first live cycle
   with the rejection-note-feeds-next-round beat; lived-in memory/175 rows;
   self-audit 404 — gated on closing the fix loop; dial inheritance proof;
   hollow-turn 2/3+1 → 5/5+0; fleet security sweep). Finding 7 (naming as
   drift) held, sidebar at most. Await days 2–10 before weaving.
1. **Sierra's monolith counterargument** — "if you want a multi-agent
   system so each team can own an agent, you're shipping your org chart."
   The builder track (ch 33 AgentHotel) presents swarms without this
   counterweight; adding the tension makes the swarm argument stronger.
   Also: outcome-based pricing for high-value agent work.
2. **The verification funnel / evaluation gap** (MIT Sloan/Demirer via FT
   + VentureBeat "evaluation gap", Carl Franzen, Jul 10 2026): +300% output →
   +30% outcomes; human review is the choke point. NBER: ~90% of firms
   report zero measurable AI productivity impact over 3 years. VB Pulse
   (Jun 2026, n=157, directional): 50% shipped an agent that passed internal
   evals yet caused a customer-facing failure; 66% moving to zero-human
   deployment while only 5% fully trust the evals that would gate it; big
   enterprises fastest AND failing most (70%/54%). Article's prescriptions
   (autonomy expands by risk not ambition; earned zero-human; every incident
   becomes a regression test) = ch 14's mandate layer + the 2.0 Curator,
   independently arrived at. Quantifies the auditability flex. Candidates:
   business ch 8/12/14, builder ch 30. URL:
   venturebeat.com/orchestration/enterprise-ai-is-entering-an-evaluation-gap-agents-are-gaining-autonomy-faster-than-companies-can-verify-them
3. **Singapore IMDA agentic governance framework** — govern at the tool
   layer, not the prompt layer; measure the *override rate* (too low =
   rubber-stamping); logs must live where the agent cannot edit them.
   Business ch 14 / builder governance.
4. **Ramp's legibility pattern** — finance rejected codegen as black box;
   agent biased toward Excel formulas because the output is inspectable by
   the human who owns the number. Plus shadow-mode → review-agent →
   promotion deployment ladder. Builder loop-engineering material.
5. **Clean-ERP advantage** (AIM/Gartner): disciplined master data = 6–12
   months ahead on agentic deployment; successful AI orgs invest 4x more
   in data quality; the "context layer" land grab (Celonis/Ikigai, SAP
   Signavio). External validation of the FlowWink premise + knowledge
   hygiene thread. Business ch 6/12.
6. **NVIDIA SLM-fleet paper** — fine-tuned 1.5–10B models match LLMs on
   narrow agent tasks at 10–30x less compute; right-sizing per task as an
   economics argument (distinct from sovereignty). Builder ch 7/19.
7. **Shadow-agent sprawl** (Menlo/RecOS/ModelOp): 68% of employees use
   free-tier AI via personal accounts, 57% paste sensitive data; govern by
   workflow (green/amber/red), not by tool. Business ch 8/14.
8. **Management = routing + sensemaking + accountability** (Sisney):
   automate routing, keep sensemaking human, keep accountability
   individual; "AI-native" companies that cut management cut sensemaking by
   mistake. Business ch 9/15.
9. **Deep-agents pattern language** — living-runbook prompt, planning tool,
   role-carded sub-agents, filesystem as shared memory. OpenClaw already
   embodies it; the builder track could teach it as named vocabulary.
10. **"Most agent failures are workflow failures"** (INVENEW) — the
    permission gradient ("create a draft" < "send the email") and the
    tolerance question: can this workflow tolerate what the agent gets
    wrong? Builder ch 30/31.

7. **The agent web gets an economy** (Cloudflare pay-per-request bot
   traffic, via The Atlas Jul 10; + JPMorgan on-prem AI via Bussmann
   briefing Jul 11): machine traffic becomes a paying customer class —
   pairs with ch 13's payment giants and the agent-readable thesis;
   JPMorgan on-prem = sovereignty proof for ch 11's reflection and
   ch 15's data question. Also: Microsoft/AWS "FDE" (forward-deployed
   engineers) = the market naming loop-engineering-adjacent work.

## Standing patterns to watch

- Agent **unit economics** is the market's biggest blind spot → the
  handbook now leads on it (ch 11/14); keep extending.
- **Verification as bottleneck** — accumulating quantitative support.
- **Operational context as moat** — market converging on the FlowWink
  thesis; claim it loudly before it becomes conventional wisdom.
- **Monolith vs swarm** — live debate; builder track should host it.
