# Handbook v2 — sammanfattning av riktning och innehåll

Status: intern syntes för nästa handbook-version.
Syfte: samla allt vi redan tänkt, testat och beslutat innan kapitelrewrites.

---

## 1) Kärnskifte i version 2

Handbook v2 byter primär berättelse från **inbyggd agent först** till **extern operatör först**:

- Från: FlowPilot/AQ som startpunkt
- Till: Stock OpenClaw som opererar SaaS via exponerade skills/MCP (Scenario B)

Det här är en omordning av narrativet, inte en motsägelse:
- **Scenario B** blir pedagogisk entry point (snabbast att förstå och reproducera)
- **Scenario A** (embedded) blir fördjupning/optimeringslager med tydliga tradeoffs

---

## 2) Övergripande tes för boken

Agentic AI flyttar SaaS från klickbaserat arbete till utfallsstyrd drift.

Ny huvudtes i v2:
- En SaaS blir "Operator-Ready" när domänhandlingar exponeras som stabila skills/protokoll
- Konkurrensfördel flyttar från stängda API:er till domänlogik, governance, minne, kvalitet i utförande och integrationsflywheel
- Framtiden är sannolikt hybrid:
  - Vertikala interna agenter (embedded)
  - Horisontella externa operatörer (cross-system)

---

## 3) Scenario-ramverk (A/B)

### Scenario B — extern operatör (v2 first)
- OpenClaw (`clawthree`) kör utanför FlowWink via MCP
- Samma kontrakt som externa integrationer använder
- Fokus: business operations, audit, cross-funktionell koordinering, innehåll från live data

### Scenario A — embedded operatör (v2 second)
- FlowPilot i SaaS-kärnan med djup intern kontext
- Fokus: låg latens, intern hook-depth, tight produktintegration
- Kostnad: högre koppling, högre komplexitet i produkt/maintainability

### Viktigt
A och B positioneras som **komplementära lager**, inte "vinnare/förlorare".

---

## 4) Evidensläge att bygga v2 på

Redan verifierat i underlag:
- ClawThree MCP-audit med bred verktygsyta och verifierad write-path
- Autonomt business-innehåll genererat från live signaler
- Simramverk i ClawStack evals för processdriven validering
- Tydlig processyta i FlowWink (ERP-liknande moduler) för realistiska operatörsscenarion

Evidensdisciplin i v2:
- Märk claims som `validated`, `partial` eller `hypothesis`
- Separera agentutfall från infra/deploy-fragilitet
- Undvik marknadsabsoluter utan primärkällor

---

## 5) Hypoteser inför v2 (att explicitgöras i text)

- **H1:** Extern OpenClaw-operatör kan matcha eller överträffa embedded operatör i operativa/business workflows
- **H2:** Scenario B ger snabbare upplevt affärsvärde genom lägre integrationsfriktion och tydligare processobservability

Mätområden:
- Task completion reliability
- Datagrundad beslutskvalitet
- Recovery vid tool/API-fel
- Time-to-action och time-to-verification
- Safety/compliance i write operations
- Business utility (begriplighet och handlingsbarhet för verksamhet)

---

## 6) Operator-Ready SaaS blueprint (v2 kärnmodell)

Kravmönster som gör en SaaS agent-opererbar:
- Domänmoduler exponerade som komponerbara skills
- Stabil auth med scoped access
- Idempotenta writes + spårbar observability
- Låsning/konkurrenskontroll
- Brygga för asynk koordination (A2A/event/bridge)

Mognadsram rekommenderad i v2:
- L1-L4 för att undvika överclaims och tydliggöra vad som är bevisat i FlowWink kontra generaliserat

---

## 7) ClawStack-rolltopologi i v2

Planerad multi-agent driftmodell:
- Operatör (COO)
- Visitor/Customer-aktör
- QA-auditor
- Sales-aktör

Roller har separata identiteter, lane/lock-regler och tydliga handoff-gränser via A2A/bridge.

---

## 8) Scenarioportfölj som driver bokens bevis

V2 ska visa processfamiljer, inte bara tekniska demos:
- Marketing pipeline (research/proposal/blog/newsletter)
- Lead lifecycle (capture/qualify/nurture/convert)
- Revenue lifecycle Q2C (quote/order/invoice/payment)
- Service delivery (booking/capacity/utilization)
- Finance/compliance (expenses/VAT/accounting)

För varje scenario i bokens underlag:
- Business objective först
- Baslinje + förväntad operatörsaktion
- Evidensartefakter
- Värde för SaaS-operatör

---

## 9) Föreslagen kapitelstruktur för handbook v2

### Part I — Operativ grund (B-first, strategisk)
- Varför agentic AI ändrar SaaS-drift
- OpenClaw som accelerationshändelse
- Vertikala vs horisontella agenter
- Evidens från genomförda scenarion

### Part II — Praktisk implementation
- Exponera SaaS-moduler som skills/MCP
- Köra roller via ClawStack
- Designa och utvärdera scenarion
- Guardrails: auth, idempotency, observability, verifieringsloopar

### Part III — Embedded modell (A) och när den behövs
- När embedded är rätt val
- Arkitekturvinster och kostnader
- FlowPilot/AQ som djupreferens

### Part IV — Beslutsram och adoption
- External vs embedded vs hybrid-matris
- Governance/säkerhet/felhantering
- Ledningsperspektiv: 2-kvartals roadmap, KPI-styrning

---

## 10) Ton- och skrivprinciper i v2

- Inled starkt: detta är makt- och operativt skifte, inte feature release
- Håll claims evidensdrivna, operatörsnära och icke-hype
- Flytta tidiga djupdyk i intern implementation till senare delar/appendix
- Behåll kontinuitet mot legacy-kapitel via tydliga narrative bridges

---

## 11) Risker vi redan identifierat

- Narrativ drift mellan research-dokument
  - Motåtgärd: en canonical source note + konsekvent terminologi
- Övergeneralisering från en miljö
  - Motåtgärd: mognadsnivåer + evidensmärkning
- Missförstånd att embedded är "ute"
  - Motåtgärd: explicit "When embedded is right"-sektion
- Legacy FlowPilot-språk krockar med B-first
  - Motåtgärd: bridge-intros i kapitel innan full rewrite

---

## 12) Vad som ska vara klart innan kapitelproduktion

- Hypoteser + KPI-matris explicit och accepterad
- Minst en strukturerad A-vs-B jämförelse (separerade körningar)
- Operator-Ready blueprint tillräckligt konkret för återanvändning utanför FlowWink
- Handbook impact map klar med källhänvisningar
- Narrativ ryggrad (B-first -> A -> hybrid) beslutad
- Evidensetiketter applicerade på nyckelclaims

---

## Källunderlag (huvudspår)

- `.kilo/plans/1776457768556-jolly-garden.md`
- `research/2026-04-17-project-vision-scenario-b-b2b-sims.md`
- `research/2026-04-17-clawthree-mcp-audit-blog.md`
- `research/clawstack/PRD.md`
- `research/clawstack/openclaw-full-operator.md`
- `research/clawstack/skills-taxonomy-saas-vs-agent.md`
- `research/flowwink/making-saas-agent-ready.md`
- `../clawstack/evals/README.md` + scenariofiler

Denna fil är avsedd som startpunkt för faktisk chapter-rewrite i handbook v2.
