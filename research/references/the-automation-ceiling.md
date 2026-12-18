# Kapitelutkast: The Automation Ceiling

> **Status:** Research draft — klar för inarbetning i handboken  
> **Placering:** Förslag kring kapitel 21–22 (Digital Employee / Production Patterns)  
> **Syfte:** Motivera varför agentic AI är nästa nödvändiga lager — efter 20+ år av SaaS

---

## Kapiteltitel (förslag)

**"The Automation Ceiling — Why SaaS Alone Isn't Enough"**  
*eller på svenska: "Taket vi inte sett"*

---

## Narrativ båge

```
SaaS lovade allt
  → Vi digitaliserade, strukturerade, automatiserade
    → Ändå: 65–70% av arbetstiden fortfarande på administration
      → Varför? Automationstaket
        → Lösningen: Agentic AI som operatör
          → Bevis: SIMs (Clawable i aktion)
```

---

## Kapitelutkast

### SaaS löste ett verkligt problem

För tjugo år sedan körde de flesta SMB-företag sin verksamhet i Excel-ark, lokala servrar och pappershögar. Salesforce, HubSpot, Odoo, Fortnox och deras gelikar förändrade det. Plötsligt fanns strukturen. Data var sökbar. Processer var dokumenterade. Det var ett genuint språng framåt.

Men titta på vad forskningen säger om var vi faktiskt hamnade.

---

### Fakta: Var är vi idag?

**Säljaren** — den roll som borde tillbringa all sin tid på kunder och affärer:

> *Säljare spenderar bara 29% av sin arbetsvecka på faktisk försäljning.*  
> — Salesforce State of Sales, 5 500 säljare i 27 länder

Resten äts upp av CRM-inmatning, statusmöten, offerter, uppföljnings-emails och — ja — utläggsrapporter. 43% av säljare lägger 10–20 timmar per vecka på administration. Det är ett halvt jobb.

Konsekvensen: 84% missade sin säljkvot 2023.

**Ekonomifunktionen** — som borde ha koll på likviditet och lönsamhet:

> *67% av AP-team matar in fakturor manuellt i sitt ERP. 75% lägger mer än en arbetsvecka per månad på faktura- och betalningsadmin.*  
> — Stampli industry survey

En enskild faktura tar i snitt 14,6 dagar att behandla manuellt. En automatiserad process gör det på en bråkdel av den tiden. Skillnaden? 23 333 fakturor per år vs 6 082 — per heltidstjänst.

**Utläggsrapporten** — en av de mest symbolladdade tidstjuvarna:

> *Att fylla i en utläggsrapport för en övernattning kostar $58 och tar 20 minuter. Var femte rapport innehåller fel — varje sådant fel kostar ytterligare $52 och 18 minuter att rätta.*  
> — GBTA research

Ett medelstort bolag lägger 3 000 timmar per år på att rätta fel i utläggsrapporter. Inte skapa värde — rätta fel.

**Kunskapsarbetaren generellt:**

> *60% av anställda tror att de skulle kunna spara 6+ timmar per vecka om repetitiva moment automatiserades.*  
> — Smartsheet survey

Det är nästan en hel arbetsdag. Per vecka. Per person.

---

### Varför fixade inte SaaS detta?

Det är den viktiga frågan. Vi har haft Salesforce sedan 1999. HubSpot sedan 2006. Vi har webhooks, triggers, Zapier, Make, n8n. Vi har "automations" i nästan varje SaaS-produkt. Och ändå.

Svaret är **automationstaket** — den naturliga gränsen för regelbaserade system.

Ett workflow kan:
- Trigga en påminnelse när fakturan är 7 dagar förfallen
- Skicka ett email när en deal ändrar status
- Skapa en uppgift när ett formulär fylls i

Ett workflow kan **inte**:
- Avgöra om den här kunden bör få en mjuk eller hård påminnelse baserat på relationshistoriken
- Förstå att en deal är stagnant för att beslutsfattaren är på föräldraledighet, inte för att affären är död
- Se att tre separata indikationer — en försenad faktura, ett stängt support-ärende och en utebliven förnyelse — tillsammans pekar på en kund i riskzonen
- Agera på ett undantag som aldrig förutsetts i regeluppsättningen

Regel-baserad automation är deterministisk. Verkligheten är inte det.

---

### Agentic AI: operatören som aldrig går hem

Det agentic AI tillför är inte fler regler. Det är omdöme.

En autonom agent som opererar ett affärssystem:
- **Observerar** systemtillståndet kontinuerligt, inte bara när en trigger triggas
- **Resonerar** kring vad den ser — korskopplar leads, fakturor, deals och supportärenden i ett sammanhang
- **Väljer** en proportionerlig åtgärd baserat på kontext, inte en hårdkodad regel
- **Eskalerar** när situationen kräver ett mänskligt beslut — och vet *när* det är
- **Lär sig** — uppdaterar sitt eget beteende baserat på utfall

Det är skillnaden mellan ett satt flöde och en erfaren operatör. En operatör som aldrig tröttnar, aldrig glömmer att följa upp, och aldrig missar en faktura för att det var fredag eftermiddag.

---

### Vi bevisar det — en process i taget

Detta är inte en vision. Det är ett experiment med öppna kort.

Clawable är en autonom agent som opererar Flowwink — ett fullständigt B2B SaaS med CRM, ekonomi, support, e-handel och innehåll — via samma publika MCP-API som vilken extern integration som helst. Inga interna privilegier. Inga genvägar.

Vi designar realistiska scenarier — exakt de situationer som existerar i varje Odoo- eller Salesforce-installation i dag — och låter Clawable agera utan handledning. Sedan mäter vi:

- Vad detekterades?
- Vad åtgärdades?
- Vad hade ett workflow missat?

**SIM-011: Stale Deal Reactivation**  
3 deals som fastnat i pipeline — utan en trigger, utan en regel som täcker dem. Clawable identifierar dem, bedömer varför de stannat, och skapar rätt nästa steg per deal.

**SIM-012: Dunning Cascade**  
Förfallna fakturor i tre stadier. En strategisk partner behandlas annorlunda än en ny kund. Upptrappningen är proportionerlig — inte schablonmässig.

**SIM-013: Support Ticket Auto-Triage**  
Oassignerade tickets med varierande innehåll. Agenten förstår meningskontexten, inte bara nyckelord — och flaggar KB-luckor som ett mänskligt workflow aldrig skulle se.

Resultaten publiceras löpande. Öppet. Med faktiska API-anrop, faktiska findings och faktiska avvikelser mot vad ett klassiskt workflow hade gjort.

---

### Konsekvensen

SaaS löste strukturen. Workflows löste det uppenbara. Det som återstår — undantagen, kontexten, omdömet — är precis vad agentic AI är byggt för.

Taket är inte SaaS-systemet. Taket är att vi fortfarande kör dem som om de vore avancerade Excel-ark, fast med webhooks.

Det behöver inte vara så.

---

## Källor

Se `SOURCES.md` → *B2B Process Admin Burden — Research (April 2026)*

## Nästa steg

- [ ] Inarbeta i handboken (kapitel 21 eller nytt kapitel ~20.5)
- [ ] Länka till SIM-resultat när de är klara (SIM-011–013)
- [ ] Lägg till ett konkret "före/efter"-diagram (workflow vs agent per process)
