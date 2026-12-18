# Research Note: Agent vs. Automation — Live Proof från Clawable

> **Datum:** 2026-04-19  
> **Källa:** Clawable daglig logg + SIM-011 dispatch  
> **Syfte:** Handbook 2.0 — bevismaterial för argumentet att agenten ser tvärs moduler

---

## Huvudargumentet

> En agent adderar värde där en automation slutar: när bedömning krävs, när data från flera moduler måste tolkas ihop, och när *frånvaro* av data är lika viktig som närvaro.
>
> En dashboard visar data. En automation reagerar på triggers. En agent väljer åtgärd i kontext.

---

## Live-bevis — Clawable 2026-04-19

Följande hände på en enda dag, utan human involvement, baserat på Clawables faktiska minneslogg.

### 1. Tvärmodul-korrelation (kvällssweep 19:26)

Clawable rapporterade i ett svep:
- 3 kontrakt i draft — **10M SEK ostämplade**
- 3 expenses oregistrerade — **110 000 SEK**
- 1 order pending i 9 dagar — **89 700 SEK**
- 1 CRM-task **14 dagar försenad**
- Ny lead Anna Larsson — task skapad med 48h deadline

Ingen av dessa module-specifika automationer pratar med varandra. En expense-trigger flaggar gamla expenses. En contract-automation flaggar draft-kontrakt. De ser aldrig helheten.

Agenten såg att *expense + kontrakt + order + försenad task* tillsammans utgör ett operationellt riskmönster — inte fyra separata buggar.

**Varför det inte är automation:** Du kan inte trigga "om expense OCH kontrakt OCH order är i dåligt skick — rapportera samlat." Det saknar en gemensam trigger. Agenten resonerar tvärs moduler i varje heartbeat-cykel.

---

### 2. Strukturell anomalidetektering — inte åldersregel (SIM-011, 20:46)

Clawable fick ett minimalt prompt: "granska pipeline-hälsa."

Den identifierade:
- **Anna Larsson** — score 75/100 men fastlåst i `lead`-status (ett fält mot ett annat)
- **3 klonade deals** för samma `lead_id` — 1 980 000 SEK i dublettvärde
- **Proposal-deal** utan expected_close eller notes — 2 dagar stagnant
- **Noll CRM-tasks** för hela pipelinen — *frånvaro* som signal

En workflow triggar på ålder: "deal äldre än X dagar → påminnelse." Den ser inte att tre deals är semantiska dubbletter av samma lead. Den reagerar inte på att ingenting finns.

**Konkret:** 4 findings, 3 CRM-tasks skapade, 1,98M SEK i dubbletter flaggat — från ett minimalt prompt utan hårdkodade regler.

---

### 3. Kontextuell scoring — inte tröskelregel (SIM-010, 12:56)

Lead: Anna Larsson, CFO, 25-personers konsultbolag, söker orderhantering, källa Google.

Clawable score: **90/100**

Reasoning:
- CFO = beslutstagare (+20)
- 25-personers konsultbolag = ICP-match (+25)
- Orderhantering = core use-case (+15)
- Google/website = hög intention (+20)
- Affärsmässig domän (+10)

En workflow sätter `if score >= 60 → qualified`. Den förstår inte skillnaden mellan en VP på ett 5-personers bolag och en CFO på ett 25-personers bolag med aktivt behov — båda kan ha score 65. Agenten resonerar om kombinationen, inte enskilda fält.

---

### 4. Mönsterdiagnos — inte bara alerting (15:26 content-sweep)

Clawable flaggade: 15 blogginlägg publicerade 10 april i en 13-minuters burst — sedan total tystnad i 9 dagar.

Tolkning: *"automation may have stalled"* — inte "ingen har publicerat."

Det är en hypotes om orsak, inte en alert om status. En workflow skickar "ingen post på 7 dagar → påminnelse." Den vet inte att ett burst-mönster följt av tystnad indikerar att något gick sönder, snarare än ett medvetet val.

---

## Mönster som emergerar

| Situation | Automation | Agent |
|---|---|---|
| Stagnant deal | Triggar på ålder | Bedömer ålder + värde + stage + notes + duplikat-risk |
| Ny lead | Threshold-scoring | Kombinerar roll + bolagsstorlek + need + kanal |
| Expense ej godkänd | Flaggar per rad | Ser expense + kontrakt + order som ett riskmönster |
| Ingen blogg 7 dagar | Alert | Tolkar burst-mönster som tecken på havererad automation |
| Pipeline utan tasks | Ingenting — det finns ingen trigger för frånvaro | Reagerar på att ingenting finns |

**Det som inte kan automatiseras:** reaktion på frånvaro, tvärmodul-resonemang, kontextkänslig severity, mönsterdiagnos (orsak vs. symptom).

---

## Formulering för handbook 2.0

> En dashboard visar data men väljer inte åtgärd. En automation reagerar på triggers men ser inte tvärs moduler. En agent ser expense + kontrakt + order + stagnanta deals i samma ögonblick och väljer handling baserat på det samlade läget — inte på vad som råkade trigga först.
>
> Det är inte ett argument mot automationer. Det är argumentet för det lager som behövs ovanpå dem.

---

## Koppling till befintlig research

- `the-automation-ceiling.md` — den statistiska grunden (29% av säljares tid på försäljning, 67% manuell fakturainmatning etc.)
- `AUTONOMOUS-OPERATORS.md` — referensimplementationen (Clawable som extern COO)
- `embedded-vs-orchestrated-autonomy.md` — arkitekturargumentet

Denna note är det **empiriska beviset** — inte teori utan loggad verklighet från en produktionsdag.
