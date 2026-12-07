# K10-træningsgitter (tom skabelon)

> Træningsmateriale til K10 lavet af studerende – ikke klinisk rådgivning, ikke SDU's eksamen eller officielt undervisningsmateriale, og kan indeholde fejl. Følg altid gældende instruks (FAM/Region Syddanmark, NBV). Sidst fagligt tjekket: 2. december 2026 (stikprøve). Fremskridt gemmes kun i din egen browser – ingen server, ingen login, ingen analytics.

Et tomt overblik over dine egne træningscases i de 35 K10-temaer. Det indeholder ingen scorer, cases, navne, facit eller diagnoser fra andre.

## 1. Prompt til din egen AI (valgfri)

````
Du er min træningsmakker til K10. Tal dansk.
Jeg har vedlagt «K10-træningsgitter». Læs README.md, data/schema.json og data/tomt-gitter.json.
Den kørbare side er index.html (gemmer kun i min browser).

1. Brug gitteret som overblik over cases, jeg har trænet, og temaer jeg ikke har trænet endnu.
2. Efter hver case, jeg selv har scoret: registrér forsøget efter skemaet, opdatér Leitner-boksen, og giv mig den opdaterede JSON til «Importér».
3. Skriv aldrig facit eller diagnose ind på en case, jeg ikke har trænet.
4. Citér aldrig brødtekst fra lærebøger – henvis kun til titel og sider.
5. Find aldrig på doser, tærskler eller tidsvinduer. Mærk ⚖️ (kilderne er uenige), 🔍 (ikke verificeret), 🧪 (simulationsantagelse).
````

## 2. Indhold

| Fil | Hvad det er |
|---|---|
| `index.html` | Selvstændig side. Virker offline og gemmer i `localStorage` under `k10:traeningsgitter-v1`. |
| `data/schema.json` | JSON-skema, version 1. |
| `data/tomt-gitter.json` | Starttilstand: 35 temaer, ingen cases. |
| `data/eksempeldata.json` | Tydeligt **opdigtede** EKSEMPEL A/B-cases, der kun viser, hvordan siden ser ud med tal. |

## 3. Brug

1. Åbn `index.html` i en browser.
2. Tom tilstand: «Ingen forsøg endnu – log din første case». Gennemsnit vises som «—», aldrig 0 % eller NaN.
3. **Tilføj forsøg** efter en case. Du vælger selv score, max og domæner (fx anamnese, undersøgelse, plan, kommunikation).
4. **Eksportér JSON** / **Importér JSON** flytter dine data mellem enheder. **Nulstil** (med bekræftelse) sletter dine data i browseren.
5. Filtre: Alle · Kørt · Ikke kørt · Alvorlig fejl · Forfaldne.

Et forsøg kan markeres som *foreløbigt*, *ugyldigt*, *afbrudt* eller med en *alvorlig fejl*, dvs. en patientsikkerhedsfejl, du selv har noteret.

## 4. Datamodel (kort)

Et forsøg i `cases[].attempts[]`: `dato`, `score`, `max`, `alvorlig_fejl`, `alvorlig_fejl_aarsag`, `provisional`, `ugyldig`, `afbrudt`, `note`, `svagheder` [{t, tag}], `domains` [[navn, score, max]]. Svaghedstags: B, S, A, P, D, O, T, K, F (se `tags`).

## 5. Spaced repetition (Leitner)

Intervaller 3, 7, 15, 30 og 60 dage (boks 1–5).

| Hændelse | Boks |
|---|---|
| Under 50 %, alvorlig fejl eller ugyldigt | 1 (om 3 dage) |
| 50–69 % | 2 (om 7 dage) |
| 70–84 % | 3 (om 15 dage) |
| 85–94 % | 4 (om 30 dage) |
| ≥ 95 % | 5 (om 60 dage) |
| Bedre forsøg | én boks op |
| Dårligere, men ≥ 50 % | én boks ned |

Afbrudte eller uscorede forsøg flytter ikke boksen.

## 6. Kvalitetsregler

- Kildeprioritet: FAM akutmedicin Odense/Region Syddanmark → nationale retningslinjer (NBV, DSI, DCS, SST) → lærebøger som pensumbase (kun titel og sider).
- Ingen brødtekst fra bøger, ingen facit og ingen andres scorer.

## 7. Licens

- Koden foreslås under MIT-licens.
- Der er intet indhold fra LITFL (CC BY-NC-SA) i dette sæt. BodyParts3D er ikke relevant for gitteret.
