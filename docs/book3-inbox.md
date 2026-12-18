# Book 3 — *The Learning Operator* · the standing inbox

> **If you have material for the third handbook, this is the file. Add it at the
> bottom under "Untriaged inbox" and stop there — someone will place it.**
> Everything about Book 3 that is worth keeping lives here or is linked from
> here. Nothing else needs to be searched.

**Status:** in research, no manuscript. Announced in both closings
(Business ch 15, Builder ch 36 — "coming 2027").

---

## What the book is

**The one question:** *once the operator is running well, what do you do with
everything it has learned?* Not whether to deploy — Books 1 and 2 settled that.
This one starts the morning after it works.

**The thesis, from ch 15's own framing:** a system that gets better without
being retrained — it notices a pattern nobody pointed at, builds a skill from
it, tests it against real data, and adds it to its own repertoire. Built on
**Hermes Agent** (NousResearch), where the learning loop is native rather than
bolted on.

**The spine, in one line** (from the harness work, Aug 2026):

> **Every incident becomes a harness component, permanently.**

That is the whole book compressed: a system whose failures turn into
architecture instead of patches, so it hardens with age instead of decaying.

**The reader:** someone already operating an agent in production. Not
persuading, not deploying — compounding. Books 1 and 2 have the persuasion and
the build; this one has no obligation to repeat either.

---

## Material collected (source · status)

| # | Material | Source | Status |
|---|---|---|---|
| 1 | **The two-tiers incident, as a full operator-loop story.** An operator asked the agent for a blog post referencing an external site; it published 24 seconds later, fluent and entirely from memory — the activity log showed one row, no search, no fetch. Challenged with one question (*"did you read the site, or is this from memory?"*) the agent admitted it had not looked. Round two: a grounding rule added to the skill's *instructions* — it guessed again, identically. The log explained why: instructions load lazily, after the model has already chosen its path. Round three moved one sentence into the *description*, where the model reads before deciding: `search_web` 17:01:13 → `write_blog_post` 17:01:41, post grounded, source cited. Nothing else changed. The loop closes with a CI guardrail asserting the cue exists in every copy, so the silent version of this failure cannot recur. Ends on *"the lesson wasn't that the agent was wrong — it's that verification found the architecture."* | Builder ch 15 has the principle and the log; flowwink commit `e721f407` has the fix | **Ready to write.** The principle shipped; the *narrative* is unused and belongs here. |
| 2 | **The evidence ledger** — no self-graded confidence ("a model asked to grade its own certainty will, and it will be wrong in the direction that makes it look useful"); typed observations priced in one reviewable table; the third gate: trust levels gate the *call*, approvals gate the *action*, the ledger gates the *claim*. | `fieldreport-harness-and-evidence-2026-08.md` | **Held — proposed, no code.** Write when it ships; the epistemics are the chapter either way. |
| 3 | **The Curator** — human-gated learning loop: evidence from failures and human-rejected approvals → drafted instruction improvements → staged for approval → applied by follow-through. Bounded (≥3 failures to qualify, 3 proposals/run, 14-day cooldown); skill self-modification pinned to `approve` by policy. | FlowPilot 2.0 (Builder ch 14 has the summary) | **Ready** as mechanism; needs accumulated real corrections to have a *story*. |
| 4 | **Rejection notes as next-round evidence** — the beat where a human's "no, because…" becomes the input that improves the next proposal. The learning loop's most human moment. | Curator design | **Watch** — needs a real logged instance. |
| 5 | **Hardening by simulation** — hollow turns, search counted as work, content amnesia: three operator-quality gaps found by fast-forwarding a week of operation before living it. | FlowPilot 2.0 sim pass | **Ready.** Fits "how do you test a system that changes itself?" |
| 6 | **Proof-week production data** — the 10-day monitored run at a real company. | `fieldreport-flowpilot-proofweek-2026-07.md` | **Pending maturity.** |

---

## Reader demand (measured, not assumed)

From the end-of-book survey, as of August 2026: **three readers who finished the
book said yes to a third handbook.** Requested focus: use cases (2), ROI (1).
Small numbers, but they are the only direct signal we have — and they say the
third book should stay concrete rather than theoretical. Re-check
`book_survey` before outlining.

---

## How material gets here

Two sessions feed this file:

- **The field session** (flowwink-local, or any operator session) appends raw
  entries under *Untriaged inbox* below — no formatting rules, no permission
  needed. A dated heading and what you saw is enough. Larger evidence still
  goes in a `docs/fieldreport-*.md` and gets linked from here.
- **The editor session** triages: moves entries into the table above with a
  source and a status, or rejects them against the kill criteria in
  `editorial-map.md`.

The gate that already earned its keep: **material with an unverified ending
waits.** The two-tiers section shipped only after the third round's log
confirmed the fix. A book about learning from evidence does not get to skip
that step.

---

## Untriaged inbox

*(Append below. Newest at the bottom. Nothing here is committed to the book.)*


### 2026-08-21 — Kapitelutkast "Att operera med rätt förutsättningar" · **TRIAGED OUT**

Not Book 3: it answers what must be true *before* an operator can run, which is Business
Edition material (chs 6, 9, 12). Moved with full triage notes to
`docs/fieldreport-nerve-thread-2026-08.md`. Two open questions there need Magnus:
client confidentiality, and weave-vs-new-chapter.

*The inbox worked as intended — material arrives here, gets placed, and leaves.*

### 2026-08-22 — A day of silent half-successes: five findings from the FlowWink fleet

Nine parallel agents, one platform, one day. The findings kept rhyming, and the rhyme
is probably the chapter.

**1. The error was written for a model. It reached a human.**

An admin asked the in-app agent chat to build a page. The agent proposed it, the human
approved, and nothing happened. The write had failed fail-closed with an excellent
message: *"missing required field [title] … Fix the named fields and retry — nothing was
written."*

That sentence is addressed to a model. And in the platform's own autonomous loop it works
perfectly — the error comes back as a tool result and the model fixes it on the next turn.
But the approval gate ends the loop. By the time the write executes, the model has left
the building. The self-correcting instruction arrived at a person, after the decision,
in a `<p className="text-xs">`, and vanished on reload.

*Same error. Self-correcting in a loop, terminal behind a gate.*

The fix wasn't a better message — the message was already good. It was moving the
bounce **in front of** the human, so the model gets its turn back. A gate that a human
stands in front of must not be the first place reality speaks.

*Ending: verified. The page built on the next attempt.*

**2. Tools versus senses.**

The user asked a sharper question than he knew: how can an external agent (me, in a
coding harness) build a whole website when the platform's own operator can't — aren't
they the same skills?

Not the same skills, but that isn't the difference. Four asymmetries, none of them
intelligence: I read the renderer's source, it reads a *description* of the renderer.
I re-run and see the error dozens of times a minute, it gets one turn. I hold the whole
repo, it holds ~25 scored skills. And the one that decides it: **I opened the page in a
browser and read it. It never sees what it built.**

The agent writes blind. Not a knowledge problem — a *sense* problem.

Which reframes the whole tooling question. A new skill helps the tasks that skill covers.
A sensor helps everything written after it, including skills not built yet. That is why
the render sensor belongs among the platform primitives and not inside the operator
module: senses compound, capabilities don't.

*Ending: unverified. Sensor is being built as this is written.*

**3. A textual rewrite can only correct policies that already express a thought.**

Two previous sweeps had moved every access policy onto the role matrix. Both missed nine
tables in the same family — including one where a customer portal account could read a
competitor's entire signed contract, token included.

The sweeps worked by searching for `is_staff(auth.uid())` and substituting the matrix
call. A policy whose entire expression is `true` contains nothing to substitute. It
passed untouched, twice.

The sweep didn't fail. It measured the wrong population — it corrected every policy that
already had an opinion, and was structurally blind to the ones that had none.

Generalizes past SQL: when you roll a fix out broadly, the question is not *did the sweep
cover everything*. It is **what can this sweep not see**. Ask it before, not after.

Corollary from the same day: the rule adopted after the *previous* incident —
"revoke execute from PUBLIC on every new function" — turned out to be necessary and not
sufficient. The platform's default privileges grant the anonymous role execute on every
new function at creation. Revoking PUBLIC removes the world entry and leaves the explicit
one standing. **The function is born reachable while the migration reads as if it isn't.**
A hardening rule that reads as closed and isn't is worse than no rule, because it stops
people looking.

*Ending: verified. Negative-tested with live tokens on two instances.*

**4. We taught it grammar, not writing.**

Once the agent could write pages correctly, it wrote bad ones: six blocks, two of them
raw prose, no visual element anywhere. Good sentences, wrong artifact.

Everything we had given it was about correctness — which types exist, which fields are
required, what the naming convention is. Nothing said what *good* looks like. It thought
the job was to write, when the job was to build.

The instructive part is what fixed it. Not design advice — a **measurement of the house's
own corpus**. Across eleven shipped templates: 70 hand-built pages, 444 blocks. Plain
prose blocks are 2.9% of everything. Fifty-seven of seventy pages contain none. *Not one
page anywhere contains two* — the agent's page used two of six. And ten of the thirteen
prose blocks are the entire page: privacy policy, terms of service. Prose is what a legal
document is made of, not what a landing page is made of.

So the agent hadn't made a thin landing page. It had made a page in the wrong *genre*,
and about eight blocks too short.

The guidance that came out of that is not "add variety". It is: *if you have written a
paragraph and cannot name which structured block it belongs in, the paragraph has the
wrong shape.* Derived from the artifact, not from taste.

What was deliberately refused is as interesting: no canned skeleton, no
"landing page = hero > stats > features". That would be a hardcoded template wearing
metadata's clothes, and every page would come out identical. Name the smell, not the
recipe.

*Ending: partially verified. The guidance is measured; whether it produces better pages
is not yet observed.*

**5. Evidence that maintains itself.**

The guardrail protecting finding 4 doesn't grep for the phrasing. It **re-counts the
corpus** and asserts that the numbers quoted in the guidance still match reality. Change
the templates and the claim stops being true — and the test says so, on the spot.

Set that beside the same day's other finding: a UI banner rendering a live countdown to
"every day at 06:00", computed client-side from a hardcoded hour. The real schedule was
05:30 in one place and 04:00 in another. The countdown was ticking down to a time that
existed nowhere.

Two ways to state a fact about a system. One decays silently and keeps looking confident.
The other fails loudly the moment it stops being true. The difference is not accuracy at
the time of writing — both were accurate once. It's whether the claim is **wired to the
thing it claims about**.

*Ending: verified.*

**The rhyme.** Every one of these is the same shape: the mechanism was present and the
truth underneath it had moved. A guard whose expression is `true` but whose *name* is
`voicemail_admin_read`. A signature hash computed over an empty line list, under a
certificate stating that a matching hash proves the document unaltered. A skill-sync that
answers "unchanged" because it compared the artifact's checksum instead of the database's
contents, while 251 skills were missing. A revoke that reads as a locked door.

None of these are bugs of *action*. They are bugs of *report*. The system did something
and then described it wrongly — to a user, to an operator, to the next engineer, or to
itself. And a system that reports wrongly to itself cannot learn, which is the part that
should worry an autonomy book most.

### 2026-12-14 — An agent of one's own, nine versions in two days: each incident became a component

Source: `docs/harness.md` ("5. Trials") in the private `shipholm-studio` repo, written by the
shipwright session. Shipholm may be named (Magnus, 2026-12-14). The cost comparison against
Hermes is in `edition-backlog.md` (D6); this entry is only the part that fits the spine line.

Shipwright is the builder agent Shipholm wrote for its Studio (Go, one small binary), first
version 2026-12-13. Its version history reads as the spine line run at speed — incident,
then a component that stays:

| What happened (logged) | What it became |
|---|---|
| The model debugged a server in 58 model calls, changing files with `sed -i` in the shell | 0.1.1: a line in the prompt. It was not enough — four turns later still failed the check — so 0.2.2: the shell tool **refuses** a command that edits a file |
| The model wrote its next tool call into its text, in its own chat template's markup. The agent took it for the answer: turn `done`, build green, the server never written, the person shown the markup | 0.1.2: such a reply is not an answer and is not shown; the model is told to make the call |
| The project's rules were in the prompt in every run, "the model follows them most of the time, and nothing checks" (a card missing, four files too long) | 0.1.3: the rules are checked before a turn ends and what is missing goes back as a tool result |
| Told once about a long file, the model shortened it a little (232 → 218 lines) and ended; nothing looked again | 0.2.6: the files are looked at again after the repair, three times at most |
| A connector handed the model all 25 of its tools, the ones that send and withdraw apps too — 32,000 characters with every call | 0.2.1: only the tools the studio allows are offered or run |
| The agent's own new component caused the next incident: a pruning rule dropped a file's earlier read after one small edit; the model looked for its lines one by one, 53 calls, 1.31 M tokens | 0.2.4: a read is replaced only when the file was written whole after it |
| An app that shows a blank page: build passed, turn `done`, every check silent. The same was found in one of the 21 apps built the night before | 0.2.9: the first screen is rendered once after a green build; it found both blank pages in 41 apps and raised nothing on the 39 that work. It sees the first screen only — a fault after a click still passes |

Three things an editor would keep:

- **Prompt, then check, then refusal.** The same rule moved from a sentence the model may
  follow, to a check that tells it afterwards, to a tool that will not do it. That is the
  Business ch 14 two-layer point (an instruction is not a lock) found again from the
  builder's side, with dates.
- **"Done" and a green build are a report, not a result.** Same shape as the 2026-08-22
  entry above: the mechanism answered, and the truth underneath was a blank page.
- **A harness component can be the incident.** 0.2.3 is the honest row — the fix that broke
  something — and the loop absorbed it the same day.

Open, so it waits (the gate above): Shipholm has not decided that shipwright replaces
Hermes; opened in a browser its apps still fail more often (2 of 21 with a runtime error
against 0 of 21); and all of this is three days old. Also logged, from the other side: a
Hermes turn that went on working after it had ended (28 model calls, 2026-12-01), which the
studio now cancels and records as `unasked`.

**Added 2026-12-15** (harness.md, PR 167; shipwright 0.3.0 → 0.3.3 — four more rows, same
night):

| What happened (logged) | What it became |
|---|---|
| The agent tidied the conversation at every step (old output removed, a superseded result dropped). Each change made the provider read the whole conversation as new input instead of from its cache: six such calls were 8.2 % of a round's cost | 0.3.0: the conversation is changed in batches, when the context is two thirds full. Cache breaks inside a project 6 → 0 |
| The rules said "do not start the server yourself" and gave the model no other way to see that its API works. It started it in the shell anyway: 21 such commands in two projects, one turn of 42 model calls with 12 failed | 0.3.1: a `request` tool that runs the project's server on a port and data folder of its own and returns the answers. In the next round: no server started in the shell, one crash at start caught with file and line and repaired |
| Fifteen test rounds left 150 projects with their installed packages in one sandbox; its 8 GB disk filled. The turn that met it made 37 model calls, 28 of its tool calls failed, 944k tokens, until its steps ran out | 0.3.3: a turn ends at once, without a model call, when a tool says the disk is full; the test runner removes the packages of the projects it made |
| Studio's own `server` check read one file. The model split a long server into modules, as the rules ask, and the check failed a correct app in three of four rounds | The check now reads the files `server.js` imports (merged 2026-12-15, not live when read) |

Two more keeps:

- **A prohibition without an alternative gets worked around.** 0.2.2 was the refusal; 0.3.1
  is the other half — the rule held only once the agent was given a permitted way to do the
  thing the rule had made impossible. Refusal plus a tool, not refusal alone.
- **The yardstick is a harness component too.** The fourth row is an incident in the check,
  not in the agent: a rule ("split long files") and a check ("the database is in `server.js`")
  that could not both be passed. Same family as "a harness component can be the incident".

Not a component, so it does not get a row: 0.3.2 (several files in one reply) showed no
measured gain and was kept unproven — the source says so itself.

**Added 2026-12-16** (harness.md, PR 171, and commits to 0.3.6 — three more rows, 2026-12-15):

| What happened (logged) | What it became |
|---|---|
| The model read a file in parts (lines 1–40, 40–120, the rest), a model call each — also a 229-line file it had written itself. The turn check counted the three reads as going in a circle | 0.3.4: a part asked of a file that fits in one answer comes back as the whole file. No such circle in the next 14 turns |
| A file over 200 lines was only said when the turn ended, after the model had answered the person; it then read its file back in parts and wrote it again | 0.3.4: a write or edit that takes a code file over 200 lines is told with that call |
| Told a file was too long, the model moved lines out with `sed … > new-file.js` — refused by the shell tool (the 0.2.2 refusal), counted as a miss by the check. The source's own note: moving lines without writing them again *is* the cheap way | 0.3.5: the message says "with write and edit". Then 0.3.6: a move tool that puts a range of lines into a new file at no output cost. Reported in the session, not yet in harness.md: twelve moves seen in four sessions, and one turn that used it to move lines into a scrap file to be rid of them — the next incident, no component yet |

Two more keeps:

- **Tell it when the hand is on the file, not at the end.** The same rule, moved in time
  rather than in strength: said at the end it cost a second pass, said with the call it
  costs nothing. A fourth step beside prompt → check → refusal: *when* the check speaks.
- **The model was right about the cheap way.** The refused `sed` was the efficient move;
  the harness had forbidden the method without offering the outcome. Third time in this
  entry (0.2.2 → 0.3.1 → 0.3.6) that a refusal only settled once a tool gave the permitted
  route. That is now a pattern, not an anecdote.

Also from that day, for the "model is part of the harness" thread (session report, `partial`
until it is in harness.md): the provider published a new edition of the same model; the same
six tasks cost about sixty times more and passed more checks. And a run was stopped after
five turns because the proxy's automatic route was serving a different model than the one
the comparison had been made with — the rule that came out of it is to look at what is
being served in the first minutes of a run.

**Added 2026-12-17** (harness.md, PRs 182–187; shipwright 0.3.7 → 0.3.12, 15–17 Dec). The
model-edition result above is now in harness.md, so it is logged, no longer `partial`.

| What happened (logged) | What it became |
|---|---|
| A new edition of the model reasoned unseen and billed it as output: 11–26 k tokens visible, 57–107 k billed; six tasks cost 1.19 where they had cost 0.02 | 0.3.7: the agent can say how much reasoning it wants, per call. Effect on a whole task not measured |
| A measurement was answered by whichever model the route served that hour | 0.3.8: one model can be named for a run and is read when a turn begins |
| A reading exercise recorded the praise phrases and none of the words; the word a child asks to hear was read by the browser's reserve voice. The agent then said the word can be read aloud. Looked for across the account's projects: 18 of 197 had it | 0.3.9: the code's requested recordings are compared with the files before a turn ends. Its first version named four correct projects, and in a live round it had 24 correct recordings made again; 0.3.10 narrowed it. Then three of three live turns called the app finished with no word recorded, were told, and recorded them all |
| The token ceiling cut a turn right after a repair, so the build before "done" never ran. A moved function had left its last `}` behind and a file did not parse. The record said `done`, build passed — an earlier build | 0.3.11: the check runs when steps or tokens run out, with up to six replies for the repair alone; what stays broken is told to the person by the agent, not only by the model. Cached tokens weigh half against the ceiling |
| The move tool (0.3.6) itself: the 33 moves in 20 sessions were played again, and 16 had torn a block apart | 0.3.11: `move` takes the closing brace with it; where it cannot, it says neither file parses |
| A build run through a pipe (`… | tail -8`) counted as passed however it went — the pipe's end exits 0 | 0.3.11: such a build counts only when its output says it was built |
| The new landing check ran the build, found it whole, and told the model "the app builds as it is now". The model told the person the quiz was ready. Its server answered 404 to every route: the ceiling had come between moving the routes to a new file and the line that loads it | 0.3.12: the project's server is started and asked for every address its code declares before a turn ends; a move under way is finished first; and the check's sentence now says that this is all it shows. Run on 65 projects: the fourteen dead routes and one older server that never starts, no false alarm on the other 63 (the first version had one) |

Three more keeps:

- **A check's sentence says more than it knows.** The strongest line in the whole entry, and
  it is the source's own: "the landing holds for the frontend only, and its sentence says
  more than it knows." The check was correct; its *wording* to the model was the fault, and
  the model passed the overstatement on to the person. A component's report needs the same
  scrutiny as an agent's — it sits one step earlier in the same chain as "done is a report,
  not a result".
- **The hole moves one layer down each time.** Blank page → first screen rendered (0.2.9).
  Build never run → check at the ceiling (0.3.11). Build whole, server dead → server asked
  (0.3.12). Each check closed what it looked at and the next incident came from just outside
  it. The spine line holds, with a rider: a component is permanent, its coverage is not total.
- **Limits are where the checks get skipped.** Two of the three "done but broken" turns were
  cut by a ceiling — the safety limit was itself the cause, because it ended the turn before
  the last check. A limit needs a landing, not only a stop.

Counted, since this entry is now long: 21 rows over five days (2026-12-13 → 17). Four of
them are incidents caused by an earlier component (0.2.3's pruning, the server check's false
alarm, `move` tearing blocks, the landing's sentence). About one in five. That ratio is worth a
sentence in the book — it is the honest cost of the spine line.

Still open, said by the source: the quiz task now takes 1.8 M tokens where it took 0.7 M,
stopped by the ceiling every time; and nothing in these rounds was opened in a browser.
(Corrected 2026-12-18: an earlier line here said the shell guard does not stop `>>` into a
source file. The source corrected itself — the guard did refuse those; the check counts the
attempt.)

**Added 2026-12-18** (harness.md, PRs 188–194; shipwright 0.3.13 → 0.3.15, 17–18 Dec):

| What happened (logged) | What it became |
|---|---|
| `edit` with several changes, one of them idle (old and new the same): the whole call was refused. Over all the turns kept, 82 of 108 such refusals threw good changes away | 0.3.13: the idle change is skipped and named, the rest is made |
| `edit` whose old text was not in the file answered "read the file again", and the whole file was read | 0.3.13: the answer shows the nearest lines that are there |
| The template's own server file is 164 lines before the app has a route, so every app with a server passed the 200-line rule and was split afterwards; in one turn the two halves imported each other and never started (ten calls) | 0.3.13: when the template is copied, the answer says to put the app's routes in a file of their own from the start. Three quizzes after: 13–16 model calls where there had been 42–47 |
| Studio's own requests to a runner did not name the account's agent; the runner took that as "the default", and a side request arriving between two projects switched the agent under a measurement | Every request names the agent; one without the name changes nothing |
| 0.3.14 made `move` strict about where a block ends, after two moves had cost about twenty calls of repair. On 0.3.14 six of nine moves in one quiz were then refused for their *form* | 0.3.15: `move` takes the forms the model actually sends |

Two more keeps:

- **Read the turn call by call before changing anything.** About thirty of 89 model calls
  in the dear turns repaired something a tool could have taken or said at once. None of it
  was the model being wrong about the app; it was the tools being stricter or vaguer than
  they needed to be. The cheapest harness work found so far was making refusals smaller.
- **A refusal has a cost, and it is paid in model calls.** 0.2.2 taught "refuse"; 0.3.13 and
  0.3.15 teach the other edge: refuse the *effect*, not the *form*. 82 of 108 refused edits
  were good work thrown away; six of nine refused moves were right in substance.

Count, updated: 26 rows over six days. In seven the cause was the harness itself (pruning,
the server check's false alarm, `move` tearing blocks, the landing's sentence, `edit`
refusing a whole call, the template that made its own rule unmeetable, 0.3.14's strict
form). About one in four.

For the frame, not a row: the same night an unchanged open-source agent (pi) built the same
six apps on about 40 % of the tokens and failed a check in five turns of six against one of
six. Figures in `edition-backlog.md` (D6). For Book 3 it is the cleanest statement yet of
what the incident-built components are *for*: they are not what makes the agent cheap, they
are what makes it keep the rules.
