# Tankar inför Handbook Version 2.0

> **Datum:** 2026-04-21  
> **Status:** Arbetsnotat — ej polerat  
> **Syfte:** Samla allt vi lärt oss sedan v1 som bör forma nästa version

---

## Vad version 1 är

Version 1 är en teknisk handbok om hur man bygger och driftsätter autonoma agenter med OpenClaw. Den täcker arkitektur, heartbeat, memory, skills, governance, federation, security. Den är välskriven men den är **inifrån-och-ut** — den förklarar hur systemet fungerar, men den svarar inte på den fråga en läsare egentligen ställer:

> *Varför ska jag bry mig? Vad gör en autonom agent som jag inte redan kan lösa med Zapier?*

Det är hålet version 2 måste fylla.

---

## Det centrala argumentet som saknas

Vi har nu empiriskt bevis — inte teori — för att autonoma agenter fyller ett genuint gap som varken SaaS, dashboards eller klassiska workflows gör.

**Tre lager av bevis:**

### Lager 1 — Statistiken (the-automation-ceiling.md)
- Säljare spenderar 29% av sin tid på försäljning (Salesforce, 5 500 respondenter)
- 67% av AP-team matar in fakturor manuellt trots att ERP finns
- 84% av säljare missade sin kvot 2023
- En utläggsrapport tar 20 minuter och kostar $58 — var femte innehåller fel

Vi har haft SaaS sedan 1999. Vi har haft automations sedan länge. Ändå.

**Slutsatsen:** Automationstaket är verkligt. Det är inte ett implementationsproblem — det är ett strukturproblem. Workflows är deterministiska. Verkligheten är inte det.

### Lager 2 — Det empiriska beviset (2026-04-19-agent-vs-automation-live-proof.md)

Clawable körde en produktionsdag 2026-04-19 och demonstrerade fyra mönster som inte är möjliga med klassisk automation:

**Tvärmodul-korrelation:** I ett svep såg agenten expense + kontrakt + order + försenad task som ett sammanhängande riskmönster — inte fyra separata buggar. Det finns ingen trigger för "om tre moduler är i dåligt skick simultaneously."

**Frånvaroanalys:** "Noll CRM-tasks för hela pipelinen" är en signal. En workflow triggar på vad som *finns*. En agent reagerar på vad som *saknas*.

**Strukturell anomalidetektering:** Tre deals var semantiska dubbletter av samma lead (1,98M SEK i inflated pipeline-värde). En workflow kollar ålder. En agent förstår att tre poster är samma sak.

**Mönsterdiagnos:** 15 blogginlägg publicerade i en 13-minuters burst 10 april, sedan tystnad. Agentens tolkning: "automation may have stalled" — inte "ingen post på 7 dagar." Det är orsaksanalys, inte symptomrapportering.

**Formuleringen som ska in i handboken:**
> En dashboard visar data men väljer inte åtgärd. En automation reagerar på triggers men ser inte tvärs moduler. En agent ser expense + kontrakt + order + stagnanta deals i samma ögonblick och väljer handling baserat på det samlade läget — inte på vad som råkade trigga först.

### Lager 3 — Sim-bevis under uppbyggnad

SIM-016 till SIM-018 är designade specifikt för att addera empirisk tyngd till tre processer:

| SIM | Process | Agent-fördelen |
|---|---|---|
| SIM-016 | Lead → cash (full Q2C) | Agenten väljer line items och navigerar approval-gaten — ett workflow skapar bara en quote |
| SIM-017 | Bankavstämning | Agenten löser de 20% omatchade transaktioner som alla ekonomisystem lämnar till en redovisare |
| SIM-018 | Timesheet → invoice | Agenten fakturerar INTE när kontraktet saknas — en automation hade gjort det |

---

## Det arkitekturella argumentet som bör förstärkas

Embedded vs. Orchestrated (embedded-vs-orchestrated-autonomy.md) är det bästa research-dokumentet vi har. Det bör bli ryggraden i version 2.

**Kärninsikten:** Alla SaaS-vendors embeddar nu AI-agenter. Salesforce har Einstein. SAP har Joule. Oracle har AI Agent. Men varje inbyggd agent är brilliant *inom sitt system* och blind utanför det.

Clawable-experimentet visar den tredje vägen:
- FlowPilot (inbyggd) = djup, proaktiv, transaktionssäker, självläkande
- Clawable (extern) = tvärmodul, jämförande, leverantörsoberoende
- De kompletterar varandra via MCP + A2A — den inbyggda agenten *exponerar sig* som ett MCP-tool som orchestratorn kan delegera till

**Det här är ett arkitekturmönster som varje enterprise kommer att behöva lösa.** Version 2 bör äga det argumentet.

---

## Scenario B — det vi faktiskt bygger

Version 1 skrevs när vi trodde att FlowPilot skulle vara den primära agenten (Scenario A). Vi har sedan pivoterat till Scenario B: FlowPilot är avstängt, Clawable opererar FlowWink externt via MCP.

**Vad det betyder för handboken:**

Scenario B är inte ett nedgraderat alternativ — det är *beviset* att ett externt autonomt system kan ta över en hel affärsplattforms operativa ansvar. Det är starkare som demonstrationscase för externa läsare, för det visar att mönstret fungerar utan interna privilegier.

Version 2 bör skriva om detta som *det primära exemplet*, med FlowPilot/Scenario A som den djupare optionen för de som vill bygga inbyggt.

---

## Struktur-tankar för version 2

Version 1 är organiserad tekniskt (arkitektur → komponenter → deployment). Version 2 bör organiseras kring **affärsfrågor**:

### Del I — Varför
- The Automation Ceiling (nytt kapitel — det saknade argumentet)
- Vad en autonom agent faktiskt gör som workflows inte kan
- Det empiriska beviset: Clawable i produktion

### Del II — Hur man tänker (nuvarande v1 material, omarbetat)
- Embedded vs. Orchestrated — när man väljer vad
- Scenario A: bygg inbyggt (FlowPilot-mönstret)
- Scenario B: anslut externt (Clawable-mönstret)
- Federated specialization: när man gör båda

### Del III — Hur man bygger (nuvarande v1 tekniska kapitel)
- Bevaras i stort sett — men skrivs om med Scenario B som primärt exempel

### Del IV — Bevis (nytt avsnitt)
- SIM-resultaten som löpande evidens
- Agent vs. Automation per affärsprocess
- Findings från live-produktion

---

## Konkreta kapitel-ändringar

### Nytt kapitel: The Automation Ceiling (~kap 2 eller 3)
Källa: `research/the-automation-ceiling.md`  
Placering: Tidigt — före tekniken. Detta är "varför"-kapitlet.  
Status: Draft klar, behöver sättas in och poleras.

### Nytt kapitel (eller sektion): Live Proof
Källa: `research/2026-04-19-agent-vs-automation-live-proof.md`  
Placering: I anslutning till automation ceiling — empirisk förankring av argumentet.  
Status: Klar som research note, behöver bearbetas till kapiteltext.

### Omskrivet kapitel: Embedded vs. Orchestrated
Källa: `research/clawstack/embedded-vs-orchestrated-autonomy.md`  
Nuvarande placering: Finns troligen fragmenterat i kap 25 (federation) och kap 30 (clawstack).  
Ny placering: Eget kapitel tidigt i handboken — det är ett ramverk för alla som fattar designbeslut.

### Uppdaterat kapitel: Digital Employee / Production Patterns (kap 21–22)
Lägg till agent vs. automation-tabellen + live-beviset från Clawable.  
Det saknas idag — kapitlet pratar om vad en digital employee *är* men inte vad den gör som ett workflow inte kan.

### Nytt appendix: SIM-resultat
En löpande tabell med alla körda sims, vad de bevisade och vad de hittade.  
Uppdateras allteftersom SIM-016–018 körs.

---

## Vad vi inte har än

1. **SIM-016–018 körda** — det empiriska beviset för Q2C, bankavstämning och timesheet→invoice saknas. Dessa är de starkaste v2-casena och bör köras innan version 2 låses.

2. **Fas 2 påbörjad** — multi-agent B2B-simuleringarna (Anna, Janne, Levi som autonoma claws) är planerade men ej körda. Om vi hinner demonstrera agent-to-agent-koordination i produktion är det ett nytt kapitel värt.

3. **En tydlig "getting started"-väg** — version 1 förklarar systemet men guiden för "hur kopplar jag en OpenClaw mot mitt SaaS på en dag" saknas. Det borde vara ett appendix eller ett eget snabbreferenskapitel.

4. **Den externa läsarens perspektiv** — version 1 är skriven för den som redan är övertygad om agentic AI. Version 2 måste vinna den skeptiska läsaren som säger "vi har ju Zapier." Automationstakskapitlet är svaret, men det behöver resonera tidigt och kraftfullt.

---

## Tonförändring

Version 1: *"Här är hur det fungerar."*  
Version 2: *"Här är varför det spelar roll — och här är beviset."*

Den tekniska substansen är densamma. Men ordningen och utgångspunkten ändras: börja med affärsproblemet, bevis i mitten, teknik sist.

---

## Källfiler att bearbeta

| Fil | Status | Kap-koppling |
|---|---|---|
| `research/the-automation-ceiling.md` | Draft klar | Nytt kap 2–3 |
| `research/2026-04-19-agent-vs-automation-live-proof.md` | Research note | Lägg in i kap 2–3 eller 21 |
| `research/clawstack/embedded-vs-orchestrated-autonomy.md` | Polerat, klar | Nytt eget kapitel |
| `research/clawstack/AUTONOMOUS-OPERATORS.md` | Klar | Förstärk kap 10 (heartbeat) |
| `research/flowwink/making-saas-agent-ready.md` | Klar | Nytt appendix eller kap |
| `research/2026-04-17-clawthree-mcp-audit-blog.md` | Klar | SIM-appendix |
| `evals/scenarios/SIM-016–018` | Draft | SIM-appendix när körda |
