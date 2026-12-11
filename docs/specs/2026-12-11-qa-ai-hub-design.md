# QA in the AI Era: design webu

*Datum: 2026-12-11 · Stav: schváleno 2026-12-11*

Značení: **[rozhodla jsi]** = tvoje rozhodnutí z rozhovoru. **[můj návrh]** = moje volba, kterou můžeš změnit. **[builder]** = nechávám na tom, kdo bude web stavět.

---

## 1. Záměr a proč

Veřejný anglický web pro QA engineery a QA leady o tom, jak se testování mění s AI. Slouží dvěma účelům **[rozhodla jsi]**:

1. **Pro tebe:** nástroj na učení a sledování oboru. Co si nastuduješ, rovnou publikuješ, a novinky, které sleduješ, se sbírají na jednom místě.
2. **Pro QA komunitu:** důvěryhodný, prakticky zaměřený zdroj s hodně spustitelnými ukázkami kódu. Zároveň buduje tvoje jméno v oboru.

Čím se web liší od existujících zdrojů (Fowler, Ministry of Testing, ISTQB): soustředí se na **AI-assisted testování a testovací agenty**. Klasická témata (pyramida, typy testů, metriky, quality gates) pokrývá vždy s pohledem „co se mění s AI“. Ke všemu jsou ukázky kódu, které skutečně fungují.

## 2. Cíle, ne-cíle, anti-cíle

**Cíle v1**
- Sekce **AI-assisted testování a agenti, kteří testují** jako hlavní obsah **[rozhodla jsi]**.
- Podkladová sekce **Foundations**: pyramida, typy testů, metriky, quality gates **[rozhodla jsi]**.
- Úvodní stránka s **automaticky vyhledávanými novinkami**, které schvaluješ ty **[rozhodla jsi: vyhledávání jako zdroj obsahu je priorita]**.
- Hodně ukázek kódu, které se spouštějí v CI **[rozhodla jsi: hodně příkladů s kódem]**.
- Rychlé fulltextové vyhledávání na webu.

**Fáze 2 (navrhnout tak, aby šla přidat bez přestavby)**
- Sekce **Testing AI agents**: evaly, LLM-as-judge, testování volání nástrojů, red teaming, regrese mezi verzemi modelů **[rozhodla jsi: obojí, A první]**.
- **Sémantické vyhledávání** a „Ask the site“ (odpověď s odkazy na stránky webu) **[rozhodla jsi: obojí, 1 první]**.

**Ne-cíle v1**
- Uživatelské účty, komentáře, newsletter, placený obsah.
- Plně automatické publikování novinek bez tvého schválení.
- Čeština nebo jiné jazyky **[rozhodla jsi: angličtina]**.

**Anti-cíle (selhání, i kdyby web technicky fungoval)**
- Web se změní v agregátor automaticky generovaného šumu („AI slop“).
- Ukázka kódu na webu je rozbitá nebo zastaralá.
- Shrnutí novinek kopírují text článků. Shrnutí musí být vlastními slovy, krátká a s odkazem na zdroj.
- Údržba zabere víc času než psaní obsahu.

## 3. Omezení

- Provoz levný: hosting zdarma, API řádově jednotky dolarů měsíčně.
- Obsah spravuješ přes Git a Markdown. Schvalování novinek probíhá přes pull request.
- API klíče (vyhledávací API, Anthropic) si do GitHub Secrets vložíš sama. Builder je nikdy nevidí ani nezadává.
- Doménu si vybereš a koupíš sama. Do té doby web běží na adrese hostingu.

## 4. Přístupy

| | Přístup | Výhody | Nevýhody |
|---|---|---|---|
| **A** | Statický web (Astro) + GitHub Actions pro novinky a CI | Sedí k webu postavenému na kódu, ukázky z testovaných repozitářů, kurace přes PR, hosting zdarma, snadno rozšiřitelné | Psaní přes Markdown a Git, ne ve vizuálním editoru |
| B | Next.js aplikace + databáze + admin rozhraní | Flexibilní, schvalování v hezkém adminu | Víc kódu, údržby i nákladů, pro v1 zbytečně těžké |
| C | Hotový CMS (Ghost/Notion) + no-code automatizace (n8n/Zapier) | Nejpříjemnější psaní | Slabá podpora kódu, ukázky nejdou spouštět v CI, křehká automatizace |

**Vybrán přístup A [rozhodla jsi].** Důvod: web plný kódu, kurace přes PR je pro QA přirozená, je to levné a fáze 2 se do toho vejde.

## 5. Architektura

Jeden veřejný GitHub repozitář:

```
/                     Astro web
  src/content/pages/  stránky (Markdown/MDX)
  src/content/news/   novinky (1 soubor = 1 novinka, generuje pipeline)
/snippets/            krátké ilustrační úryvky psané jen pro web
/labs.yaml            seznam lab repozitářů a zafixovaných commitů pro úryvky
ROADMAP.md            roadmapa projektu (zdroj i pro stránku /roadmap)
/pipeline/            skript pro hledání a shrnování novinek
  queries.yaml        seznam vyhledávacích dotazů a témat (upravuješ ty)
  seen.json           URL, které už byly zpracovány (deduplikace)
.github/workflows/    deploy, CI ukázek, denní novinky
```

### 5.1 Web
- **Astro** s vlastním designem **[rozhodla jsi v rámci A; bez Starlightu, vlastní layout podle 5.7]**: tmavý režim, zvýraznění kódu (Expressive Code), vyhledávání (Pagefind, statické, zdarma).
- **Hosting:** Cloudflare Pages, automatický deploy při merge do `main` **[můj návrh]**.
- **Analytika:** Cloudflare Web Analytics, bez cookies a bez cookie lišty **[můj návrh]**.
- **Licence:** obsah CC BY 4.0, kód MIT **[můj návrh]**.
- **Autorství a přiznání AI [rozhodla jsi]:** stránky nesou tvoje jméno jako autorky a web má stránku **About** s bio a odkazy. V patičce každé stránky je poznámka „AI-assisted, human-reviewed“ a novinky mají štítek „AI summary“. Front-matter stránek obsahuje `author` a `reviewed` (datum posledního review). Bio a odkazy dodáš ty, do té doby se použije zástupný text.
- **Vzhled:** web **nesmí vypadat jako dokumentace** [rozhodla jsi]. Konkrétní vizuální směr se určí podle mockupů (viz 5.7). Název webu zatím pracovně „QA in the AI Era“ **[k rozhodnutí později, neblokuje stavbu]**.

### 5.2 Struktura obsahu (v1)

**Princip [rozhodla jsi, po review repozitářů]:** web nesmí vynechat mutation testing ani žádný koncept, který už používáš ve svých repozitářích. Tvoje pinned repozitáře jsou **laboratoře webu**. Každá stránka konceptu vysvětlí myšlenku a odkáže na místo, kde ji ukazuješ v reálném kódu („See it in the lab“).

| Repozitář (laboratoř) | Co dokládá |
|---|---|
| `quality-golden-path` | Guide / Gate / Golden Path, risk tiers, mutation gate na změněném kódu, quality gates v CI, dashboard |
| `playwright-ai-qa-workflow` | AI-assisted workflow od požadavků po traceability, review každého kroku AI, Playwright Test Agents, healer |
| `playwright-test-ai-inspector` | AI analýza selhání, flaky detection, trendy, PR summaries, nástrahy AI v testování |
| `qa-agent-mini` | Jak se staví QA agent: smyčka, nástroje, limity v kódu, skills, trace, eval s nastraženými bugy |
| `ai-provenance-action` | Evidence AI-assisted změn, policy gates, audit |
| `prompt-testing` | LLM evaly (promptfoo), LLM-as-judge, hallucination a prompt injection (podklad pro fázi 2) |
| Prezentace *QA Lead case study: Quality when agents write the code* (PDF, 35 slidů) | Strategie QA leada: Prove it before release / Confirm it in production, risk tiers, Definition of Tested, co záměrně nestandardizovat, 4 hlavní metriky, Good or lucky, honest reporting, feedback loop, QA Guild, kompetence, 90 dní, rizika selhání, AI Advisor, PR pravidla podle tieru, supply chain. |

**Home:** výrazná úvodní stránka (ne dokumentace): hlavní myšlenka webu, nejnovější novinky, vstupy do hlavních témat, „labs“ (tvoje repozitáře) a roadmapa.

**1. AI-Assisted Testing** (hlavní sekce)
- Overview: spektrum od autocomplete po autonomního agenta.
- The AI-assisted workflow: requirements → strategie psaná člověkem → AI test plan → generované testy → review log → nastražené bugy → healing → traceability report. *(lab: playwright-ai-qa-workflow)*
- Reviewing AI-written tests: kde AI hádá pravidla, slabé asserce, chybějící hraniční hodnoty, volné lokátory; AI review jako pomoc, ne důkaz.
- Planted bugs: jak ověřit, že testy opravdu chytají chyby (a proč musí být bug nezávislý).
- Self-healing: proč „navrhnout, nepoužít“ a kdy healing maskuje regresi.
- AI after the run: failure analysis, flaky detection, failure trends, PR summaries. *(lab: playwright-test-ai-inspector)*
- Pitfalls of AI in testing: test bloat, false-green testy, nedeterminismus, slopsquatting, prompt injection přes logy, agenti ignorující konvence.

**2. Testing Agents**
- Playwright Test Agents (planner / generator / healer) a Playwright MCP.
- Agentic exploratory testing.
- Building a QA agent: model rozhoduje, kód provádí; nástroje, skills, trace; **limity v kódu, ne v promptu**; bezpečnost (povolené hosty, canary). *(lab: qa-agent-mini)*
- Measuring an agent: eval s nastraženými bugy, opakované běhy, cena a tokeny, specification gaming a kontrola evidence.
- Build vs buy: vlastní smyčka vs LangGraph vs vestavění agenti.

**3. Quality Gates for AI-Written Code**
- The Golden Path: **Guide** (AGENTS.md, CLAUDE.md, skills), **Gate** (co vynucuje CI), **Golden Path** (kde tým začíná). *(lab: quality-golden-path)*
- **Mutation testing:** proč 100 % coverage a zelené testy nestačí, surviving mutants jako důkaz, mutation gate jen na změněném kódu, prahy podle rizika, Stryker v praxi. Samostatná, podrobná stránka.
- Risk-based testing: risk tiers, `risks.yml`, risk coverage, tests named after risks.
- Requirement as source of truth: testy z požadavku, ne z kódu; hraniční hodnoty; property-based testing.
- The CI pipeline: stage (fast → evidence → smoke → e2e), jeden povinný check, detekce docs-only změn podle souborů.
- Guardrail checks: velikost PR, úbytek testů nebo asercí, nové závislosti a slopsquatting, secrets, syntetická data, kontrola PR šablony, CODEOWNERS na quality konfiguraci.
- AI provenance: označování AI-assisted změn, policy gates na AI-dotčeném kódu, audit report. *(lab: ai-provenance-action)*

**4. Foundations** (každá stránka má oddíl „What changes with AI“)
- Test pyramid (a alternativy: trophy, honeycomb).
- Test types: katalog všech typů (ve v1, viz Rozsah v1).
- Testing money and transactions.
- Contract testing.
- SRE for QA: SLO, error budget, synthetic monitoring, canary, incidenty.
- **[rozhodla jsi 11. 12.] Hlavní menu:** News (se štítkem AI + QA, první) · Quality gates · Guides · SRE for QA · Tools radar. **Quality gates** nahradily záložku Test types: přehled gate z golden path, stránka pro každou kontrolu (zatím Mutation testing, ostatní jako plánované) a odkaz na katalog typů testů. Návody sekce quality-gates mají dál adresu `/guides/<slug>`, menu u nich zvýrazní Quality gates. Roadmap a About jsou v patičce. **SRE for QA je samostatná záložka** (`/sre`), protože poroste ve velkou oblast: stránky pro jednotlivé metriky, nástroje, SLO, syntetické kontroly, observabilitu a incidenty. Dokud chybí lab, úvodní stránka ukazuje mapu témat označených jako plánovaná a neodkazuje na neexistující stránky.
- Quality metrics a dashboard (DORA, escape rate, flaky rate, mutation score, risk coverage).
- Quality gates obecně.
- The QA lead in an AI team: standardy, vlastnictví quality konfigurace, metriky, proces.

**5. Testing AI Systems** (fáze 2, v roadmapě jako Later; lab `prompt-testing`). Plné stránky: evaly, „code checks first, LLM judge only where code can't decide“, fake modely testující testy, hallucination, prompt injection, latence a cena jako metriky, chyby API ≠ selhání.

**News:** archiv novinek s filtrem podle kategorie.

**Roadmap:** veřejná stránka webu (viz 5.6).

**Rozsah v1 [rozhodla jsi: zmenšit v1, metriky musí být v1]:** sekce 1–5 výše jsou **cílová mapa webu**, v1 z ní spustí jen vlajkové stránky:
- **Home, About, Roadmap, News** (pipeline novinek běží od začátku).
- **11 vlajkových stránek** (zdroje: laby + prezentace):
  1. **Mutation testing:** coverage vs mutation, 3 kroky (plant, run, score), tabulka `<` vs `<=` z PR 9, proč 80 % a ne 100 %, cena gate a mazání testů, které nezabijí žádný unikátní mutant *(lab: quality-golden-path PR 9 a PR 25)*
  2. **The Golden Path:** Guide / Gate / Golden Path, risk tiers (tabulka Tier 1–3), Definition of Tested (6 standardů), jedna pipeline od PR po produkci, adopce přes shadow mode *(lab: quality-golden-path)*
  3. **Quality metrics & dashboard:** 4 hlavní metriky pro vedení, signály, kterým se vyhnout (coverage %, počet testů, bugy na testera, „AI-written lines“), matice **Good or lucky?**, honest reporting (baseline first, targets on outcomes), DORA, flaky rate *(lab: quality-golden-path dashboard, playwright-test-ai-inspector trends)*
  4. **The AI-assisted workflow** *(lab: playwright-ai-qa-workflow)*
  5. **Reviewing AI-written tests** včetně planted bugs *(lab: playwright-ai-qa-workflow)*
  6. **Pitfalls of AI in testing:** 7 způsobů, jak kód psaný agentem selhává, a check, který každý chytí *(lab: playwright-test-ai-inspector + prezentace)*
  7. **Building a QA agent** *(lab: qa-agent-mini)*
  8. **The test pyramid in the AI era:** pyramida a alternativy, a proč nestanovovat poměr testů, když gate měří, jestli testy chytají bugy
  9. **Leading quality: the QA lead playbook** [můj návrh, nově z prezentace]: Prove it / Confirm it, co záměrně nestandardizovat, feedback loop (Team → Guide → Gate), QA Guild, kompetenční matice, prvních 90 dní, jak by to mohlo selhat. Jde o pohled QA leada, který byl v tvém původním zadání.
  10. **Confirm it in production: SRE for QA** [rozhodla jsi: SRE se chceš naučit]: SLI, SLO a error budget, monitoring a alerting, syntetické kontroly (Playwright journeys proti produkci na syntetickém účtu), canary release a automatický rollback, observabilita (logy, metriky, traces), incidenty a postmortem, business signály („služba odpovídá, ale odmítá každou transakci na limitu“). Psaná jako učební průvodce pro QA, ne pro SRE specialisty. *(lab: smoke/e2e z quality-golden-path, prezentace část 2)*
  11. **Testing money and transactions** [rozhodla jsi]: hraniční hodnoty a „one cent over“, zaokrouhlování a reprezentace částek (nikdy float), měny, časová pásma a půlnoc u denních limitů, idempotence a dvojí odeslání, souběh a race conditions (double spend), atomicita a rollback, invarianty účetní knihy, reconciliation, property-based testy na náhodných vstupech, syntetická data místo reálných *(lab: quality-golden-path, denní limit převodů)*
- **Contract testy [rozhodla jsi: nezapomenout]:** v1 je vysvětluje na stránce Golden Path (Standard 4: kontrakty mezi službami v Tier 1) a zmiňuje u testování transakcí. Samostatná stránka **Contract testing** (consumer-driven kontrakty, Pact, OpenAPI a schema testy, kdy contract a kdy e2e) je **první položka v Next**. Vyžaduje nový malý lab se dvěma službami, protože ten v `quality-golden-path` záměrně chybí.
- **Test types catalog [rozhodla jsi: ve v1, všechny typy s vysvětlením a ukázkou kódu]:** samostatná sekce s přehledovou stránkou (mapa typů podle vrstvy a podle otázky, na kterou odpovídají) a **krátkou stránkou pro každý typ**. Každá stránka typu má stejnou šablonu, aby to bylo zvládnutelné: *co to je → na jakou otázku odpovídá → What changes with AI (2–4 body) → kdy ano / kdy ne → ukázka kódu → nástroje → See it in the lab (pokud existuje)*. **[rozhodla jsi 11. 12.: What changes with AI patří nahoru]**
  - **Functional / non-functional [rozhodla jsi 11. 12.]:** každý typ má `kind`. Přehled typů je dělí na Functional a Non-functional, uvnitř podle vrstvy.
  - **Kde běží [rozhodla jsi 11. 12.]:** pod nadpisem každého typu je pyramida se zvýrazněnou vrstvou a fáze quality gate z `quality-golden-path` (`.github/workflows/quality.yml` na připnutém commitu labu) se zvýrazněnou fází, kde typ běží (`gateJob`). Fáze se čtou z workflow při buildu, takže web ukazuje to, co repo opravdu spouští; neexistující fáze shodí build. Non-functional typy mají pyramidu bez zvýraznění („across layers“), meta typy celou („checks the tests on any layer“). Přehled typů začíná celým gate a u každé fáze odkazuje na typy, které v ní běží.
  - Typy: unit, integration, component, **contract**, API, smoke, end-to-end, visual regression, accessibility, performance/load (k6), stress & soak, security (SAST, DAST, secrets, dependency scanning), property-based, fuzz, mutation, snapshot, regression, acceptance/BDD, exploratory, synthetic monitoring, chaos.
  - Ukázky kódu: kde existuje lab, úryvek z labu. Jinak krátký úryvek v `/snippets/`, který CI aspoň typecheckuje nebo spustí (např. k6 skript proti lokální službě, Pact test, axe-core accessibility test).
  - Každá stránka typu má i blok **Tools**: hlavní framework nebo nástroj, alternativy a kdy sáhnout po které [rozhodla jsi].
  - Contract testy tím mají ve v1 svou stránku typu s ukázkou kódu z `/snippets/`. Rozsáhlá stránka **Contract testing** s vlastním labem zůstává první položkou v Next.
- **Tools & frameworks radar [rozhodla jsi: zmínit frameworky a nástroje; formát můj návrh podle Tech Radaru z tvé prezentace]:** jedna vizuální stránka s nástroji rozdělenými do kruhů **Adopt / Trial / Assess / Hold** a podle oblasti (unit a integrace, e2e, mutation, property-based, contract, výkon, accessibility, security, AI a agenti, evaly). U každého nástroje: k čemu, proč je v daném kruhu a odkazy na stránky webu, kde se používá. Radar je data v jednom YAML souboru, takže se snadno aktualizuje.
- Zbytek mapy jde do `ROADMAP.md` jako **Next**. Přibývá postupně, cílem je zhruba 1 stránka týdně.
- Každá stránka musí **přidat něco navíc oproti README** labu: diagram, srovnání a „kdy použít, kdy ne“.
- Texty připraví Claude jako návrhy v PR, vychází z tvých README a docs. Ty je zrevidujete a mergneš. Nic se nepublikuje bez tvého review.

### 5.3 Ukázky kódu
- **Jazyk a stack [rozhodla jsi]:** ukázky primárně v **TypeScriptu**, s **Playwrightem** (e2e, API, smoke, visual, accessibility, synthetic) a **Vitestem** (unit, integration, component). Doplňkové nástroje ve stejném ekosystému [můj návrh]: Stryker (mutation), fast-check (property-based), Pact JS (contract), k6 (výkon, skripty v JS/TS), @axe-core/playwright (accessibility), MSW (mockování API), Testcontainers (integrace s DB), promptfoo (evaly). Jiný jazyk jen tam, kde v TS rozumný nástroj neexistuje, a vždy s vysvětlením proč.
- **Zdroj [můj návrh, po review repozitářů]:** ukázky kódu se **berou z tvých lab repozitářů**, které už mají CI, testy a funkční kód. Web nemá vlastní demo aplikaci. Na stránce je krátký úryvek se zvýrazněním a odkazem „View in repo“ na konkrétní soubor a řádky.
- **Ukázky nezastarají:** úryvky se při buildu webu stahují z GitHubu podle **zafixovaného commitu** (ne z `main`). Malý skript kontroluje, jestli vyznačené řádky pořád existují. Když zafixovaný commit zastará (lab má novější verzi), CI webu jen upozorní, nic se samo nemění.
- **Kratší ilustrační úryvky** psané jen pro web (např. minimální Stryker konfigurace) leží v `/snippets/` a CI je aspoň typecheckuje.
- Původní nápad s `/demo-app` a workflow „Record fixtures“ odpadá. Ukázky volající LLM žijí v lab repozitářích, které to už řeší (fake modely, self-test).

### 5.4 Pipeline novinek
Spouští ji GitHub Action **každý den v 6:00 UTC** a ručně tlačítkem **[můj návrh]**.

1. **Hledání:** pro každý dotaz z `queries.yaml` zavolá vyhledávací API s omezením na posledních 7 dní. Výchozí volba **Exa** (sémantické hledání, filtr data), za tenkým rozhraním, aby šlo vyměnit za Tavily **[můj návrh]**.
2. **Deduplikace:** podle normalizované URL proti `seen.json` a podle podobnosti titulku v rámci jednoho běhu.
3. **Hodnocení a shrnutí:** Claude (výchozí `claude-sonnet-5-5`, nastavitelné) dostane titulek, URL a úryvek a vrátí strukturovaný výstup: relevance 1–5, kategorii, 2–3 věty shrnutí vlastními slovy a důvod relevance. Projdou jen položky s relevancí ≥ 4. Maximum je 10 položek za běh.
4. **Zápis:** každá položka se uloží jako `src/content/news/YYYY-MM-DD-<slug>.md` s metadaty (titulek, URL, zdroj, datum, kategorie, skóre).
5. **Stav „už viděno“ mimo PR [můj návrh, po recenzi]:** `seen.json` neleží v PR, ale na samostatné větvi `news-state`, kterou workflow aktualizuje přímo hned po zpracování. Zapisují se všechny zpracované URL, i zamítnuté. Smazání položky z PR nebo zavření PR tak nezpůsobí, že se položka druhý den vrátí. (Ve stromu repozitáře výše tedy `pipeline/seen.json` žije na větvi `news-state`.)
6. **Jeden průběžný PR [můj návrh, po recenzi]:** pipeline udržuje jediný otevřený PR „News“ (větev `news/pending`). Každý běh do něj přidá nové položky. Když žádný není otevřený, založí nový. Funguje to stejně dobře při denním i týdenním review a PR se nehromadí ani nekonfliktují. Když nic neprojde, nic se nemění.
7. **Tvoje kurace:** položku smažeš z PR, nebo upravíš text, a pak mergneš. Merge spustí deploy.
8. **Token:** PR otevřené výchozím tokenem workflow nespouštějí CI. Pipeline proto používá fine-grained personal access token (jen pro tento repozitář: contents + pull requests), který si vložíš do GitHub Secrets. Branch protection na `main` vyžaduje zelené CI.

**Kategorie [můj návrh]:** Tools & releases, Agents, Research, Practices & case studies, Testing AI systems.
**Výchozí dotazy:** připraví builder (cca 10–15 témat kolem AI testování, Playwright agentů, self-healing testů, LLM evalů…). Ty je pak ladíš v `queries.yaml`.
**Náklady:** odhad do ~10 USD/měsíc. Builder nastaví limity tak, aby jeden běh nemohl utratit víc než pevný strop.
**Selhání:** když API selže, workflow skončí chybou a GitHub ti pošle e-mail. Web zůstane beze změny.

### 5.5 Vyhledávání na webu
- **v1:** Pagefind, indexuje stránky i novinky.
- **Fáze 2 (nestavět, jen nezavřít cestu):** sémantické vyhledávání nad embeddingy obsahu a „Ask the site“ (Claude odpovídá jen z obsahu webu a cituje stránky). Nejspíš přes serverless funkci na Cloudflare. Obsah v1 proto drž v čistém Markdownu s metadaty (title, description, tags), aby šel později snadno rozdělit a indexovat.

### 5.6 Roadmapa [rozhodla jsi]
- `ROADMAP.md` v kořeni repozitáře ve stejném stylu jako tvoje lab repozitáře: **Done / Next / Later / Left out on purpose**.
- Stejný soubor se vykreslí jako veřejná stránka **/roadmap** s vizuální časovou osou. Čtenáři vidí, kam web směřuje, a ty máš jedno místo na plánování.
- Výchozí obsah: **Done** = v1 (11 vlajkových stránek, katalog typů testů, novinky, vyhledávání) → **Next** = zbývající stránky sekcí 1–4 → **Later** = sekce 5 Testing AI Systems, sémantické vyhledávání, Ask the site, newsletter → **Left out on purpose** = účty, komentáře, plně automatické publikování.

### 5.7 Design a vizuální prvky [rozhodla jsi: hezký design, ne dokumentace]
- **Prezentace je zdroj obsahu, ne vizuální šablona [rozhodla jsi].** Vizuální styl se vybírá z mockupů.
- Web má působit jako **moderní magazín nebo průvodce**, ne jako referenční manuál: výrazná úvodní stránka, karty témat, příjemná typografie pro dlouhé čtení, dostatek prostoru.
- **Vizuální prvky:** interaktivní nebo animované diagramy (testovací pyramida, pipeline quality gates s jednotlivými stage, smyčka agenta, workflow od požadavku po traceability), vizualizace mutation testingu (killed vs survived mutants), karty labů, časová osa roadmapy, kategorie novinek s ikonami.
- Každá stránka konceptu má stejnou čitelnou kostru: **TL;DR → proč na tom záleží → jak to funguje (diagram) → What changes with AI → kód → See it in the lab**. **[rozhodla jsi 11. 12.: What changes with AI patří nahoru]**
- **Vybraný směr: B v2 „tmavý tech s QA identitou“ [rozhodla jsi]**. Referenční mockup je v `docs/design/direction-b-v2.html` a builder ho přenese do design tokenů.
  - **Barvy = stavy CI:** pozadí `#0d100f`, panel `#141917`, linky `#232a27`, text `#e8ece9`, tlumený text `#93a09a`. Pass `#3ddc97`, fail `#ff5c5c`, flaky `#ffb020`, info `#7cc7ff`. Barva vždy nese význam, nepoužívá se jako dekorace a nejsou žádné fialové nebo tyrkysové gradienty.
  - **Písma:** Bricolage Grotesque (nadpisy), Inter (text), JetBrains Mono (kód, štítky, stavové řádky).
  - **Podpisové motivy:** mřížka mutantů (killed/survived) v logu, v pozadí hero a v diagramech; nadpis jako diff (přeškrtnuté červeně, nové zeleně); stavové řádky ve stylu výstupu CI; LED tečky v barvě stavu u štítků; „gate“ lišty (`✗ gate · can this PR merge?`).
  - **Úvodní stránka:** hero s diff nadpisem a stavovým řádkem, pod ním bento mřížka dlaždic (vlajková stránka, test types, novinky, Good or lucky?, SRE).
  - **Stránka konceptu:** levá navigace sekce, breadcrumb v monospace, TL;DR panel, diagram kroků, kód vedle živé vizualizace (např. skóre mutantů s prahem).
  - Tmavý režim je výchozí. Světlý režim je až v Later. Kontrast textu musí splňovat WCAG AA.

## 6. Co je na builderovi
- Výběr konkrétních úryvků z labů pro každou stránku.
- Implementační detaily pipeline (jazyk skriptu, knihovny, prompt pro hodnocení).
- Struktura CI workflow.

## 7. Otevřené (neblokuje stavbu)
- Účty: GitHub máš (`ksycz`), repozitář vznikne pod ním. Cloudflare účet zatím nemáš: založíš si ho (zdarma) až před prvním nasazením. Do té doby se staví a testuje lokálně a v GitHub CI. Secrets (Exa/Tavily klíč, Anthropic klíč, fine-grained PAT) vložíš do GitHubu sama podle návodu v plánu.
- Tvoje bio a odkazy na stránku About.
- Název webu a doména.
- Zda později přidat newsletter (týdenní souhrn novinek).
