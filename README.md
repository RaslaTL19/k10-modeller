# K10-træningssider

Træningsmateriale til K10 (medicinstudiet), lavet af studerende: en samlet, statisk hjemmeside med blodgas-træning, diagnostik-træning og organsider i 3D.

> **Ikke lægelig rådgivning.** Siderne er ikke klinisk beslutningsstøtte, ikke SDU's eksamen og ikke officielt undervisningsmateriale, og de kan indeholde fejl. Følg altid gældende instruks (FAM/Region Syddanmark, NBV). Alle patienttal er syntetiske – der er ingen rigtige patienter i materialet.
>
> **Ikke-kommercielt.** Materialet må kun bruges ikke-kommercielt (se [Licens](#licens-og-kreditering)).

Mærker brugt på siderne: ⚖️ bog og guideline er uenige · 🔍 ikke verificeret · 🧪 simulationsantagelse · 🎓 fra undervisning.

## Indhold

| Gruppe | Sider |
|---|---|
| Syre-base og A-gas | `agas-kort/` (100 flashkort), `agas35/` (lyntræning), `agas-loeber/` (spil) |
| Akut diagnostik og kardiologi | `livestream/`, `aks/` (3D-hjerte og EKG), `anamnesespiral/`, `gitter/` (tomt træningsgitter) |
| Organsider i 3D | `lunge/`, `abdomen/`, `cns/`, `nyre/`, `systemiske/` |

Forsiden er `index.html`. Alt er almindelige filer: ingen build, ingen afhængigheder, ingen eksterne kald (ingen CDN, skrifttyper eller analytics). Fremskridt og valgt tema gemmes kun i din egen browser (localStorage, præfiks `k10:`).

Fælles udseende ligger i `ui.css`. Lyst/mørkt tema følger som udgangspunkt systemets indstilling; knappen øverst til højre skifter, og valget huskes. Topmenuen og forsidens indholdsfortegnelse er statisk HTML, så siderne kan findes, selv hvis et script ikke kører.

## Kør lokalt

Kræver Node ≥ 22.18 og ingen installation.

1. Sæt miljøvariablen `NOTES_ACCESS_CODE` til en værdi, du selv vælger – enten i din terminal eller i en fil `.env.local` i roden (filen er gitignoreret og må aldrig committes).
2. `node scripts/local-dev.mjs` (port 3210; en anden port kan gives som argument).
3. Åbn <http://127.0.0.1:3210/> og log ind med et vilkårligt brugernavn og din egen værdi som kodeord.

`scripts/local-dev.mjs` kører den rigtige `middleware.ts` foran en lille statisk filserver og anvender headerne fra `vercel.json`.

### Adgangskontrol

Når siden hostes på Vercel, ligger `middleware.ts` foran alle stier og kræver HTTP Basic Auth. Kodeordet læses kun fra `NOTES_ACCESS_CODE`; det står ingen steder i repoet. Mangler variablen, eller er den tom, får alle `401` (fail-closed). Alle svar får `X-Robots-Tag: noindex, nofollow, noarchive`, `Referrer-Policy: no-referrer` og `Cache-Control: private, no-store`.

## Brug materialet med din egen AI

Repoet er lavet, så du kan klone det og lade din egen AI-assistent arbejde i det:

```
git clone https://github.com/RaslaTL19/k10-modeller.git
cd k10-modeller
```

- Åbn mappen i din AI-kodeassistent, og bed den læse denne README først. `gitter/README.md` har en færdig prompt til at bruge træningsgitteret som makker.
- Data, der er nemme at arbejde videre med: `agas-kort/deck-data.js` (100 syntetiske blodgasser), `anamnesespiral/spiral-data.js` (anamnesespørgsmål og likelihood ratios med kilde) og `gitter/data/` (skema og tom skabelon).
- De øvrige sider er færdigbyggede bundter (`<mappe>/index.html`); ret udseende i `ui.css` og menuen i `scripts/apply-chrome.mjs` i stedet for i bundterne.
- Bed din AI om aldrig at finde på doser, tærskler eller tidsvinduer, om at mærke usikkerhed med ⚖️/🔍/🧪, og om ikke at lægge patientdata, eksamensopgaver eller ophavsretsbeskyttet tekst ind.
- Deler du en ændret udgave, gælder licensen nedenfor: ikke-kommercielt, med kreditering og på samme vilkår.

## Kontrol før du deler en ændring

Kør disse, mens `scripts/local-dev.mjs` kører (kræver Google Chrome; ingen afhængigheder):

- `node scripts/check-render.mjs` – åbner alle 13 sider i headless Chrome i både lyst og mørkt tema og fejler, hvis en side mangler indhold, menuen eller GitHub-knappen, hvis temaskiftet ikke virker eller ikke huskes, eller hvis forsiden ikke viser alle sider med JavaScript slået fra. Adgangskoden læses fra miljøet og udskrives aldrig.
- `node scripts/verify-agas-deck.mjs` – kontrolregner de 100 flashkort (skal give 100/100).
- `node scripts/apply-chrome.mjs --check` – tjekker, at alle sider har samme topmenu og temascript (uden `--check` skrives de ind).

## Licens og kreditering

Se [`LICENSE`](LICENSE). Kort fortalt:

- **Indholdet på siderne deles på [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.da):** kun ikke-kommerciel brug, med kreditering, og ændrede udgaver skal deles på samme vilkår.
- **EKG-billeder (`aks/img/`):** 32 billeder, alle med kilde og licens under billedet og i `aks/img/LICENSES.json`. 24 er fra **LITFL ECG Library** (Burns & Buttner, [litfl.com](https://litfl.com/ecg-library/)), CC BY-NC-SA 4.0, beskåret og nedskaleret fra originalen; 8 er open access CC BY (casereports). Det er derfor, hele materialet er ikke-kommercielt og share-alike.
- **Røntgenbilleder (`lunge/img/`):** Wikimedia Commons, CC0 / CC BY-SA 3.0 / 4.0 – se `lunge/img/LICENSES.json`. CC BY-SA-billeder deles videre på samme vilkår.
- **3D-modeller:** BodyParts3D © DBCLS, CC BY 4.0 (forenklet og tilpasset; genererede hjælpeformer er mærket 🔍).
- **Skrifttype (indlejret i `livestream/`):** Luckiest Guy, SIL Open Font License. **React** (indlejret i bundterne): MIT.
- Ingen EKG-kurver er AI-genererede; de skematiske 12-aflednings-billeder er tegnet i koden og mærket «skematisk». Casebøger citeres kun med sidetal.

Filerne `aks/img/LICENSES.json` og `lunge/img/LICENSES.json` skal følge med, hvis du deler materialet videre.
