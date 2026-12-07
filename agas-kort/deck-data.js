/* A-gas flashkort – data (100 syntetiske, opdigtede blodgasser til træning).
   Én fil, ét array. Tal og tekster her er det eneste, deck.js viser.
   Efter enhver ændring: kør  node scripts/verify-agas-deck.mjs  (skal give 100/100 PASS).
   Mærker: 🔍 ikke verificeret tommelfingerregel · ⚖️ kilder er uenige. */
window.AGAS_DECK = [
 {
  "id": "K001",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.2,
   "pCO2": 2.6,
   "pO2": 14.6,
   "HCO3": 7.5,
   "BE": -18.4,
   "sO2": 97,
   "Na": 136,
   "K": 5.4,
   "Cl": 101,
   "Ca": 1.29,
   "glukose": 31,
   "laktat": 1.9,
   "Hb": 10.2,
   "COHb": 1.3,
   "MetHb": 0.4,
   "AG": 27.5
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.57,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 7,5 + 8) / 7,5 = 2,57 kPa (± 0,3). Målt pCO₂ 2,6 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 27.5,
    "korrigeret": null,
    "delta": 0.94,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (101 + 7,5) = 27,5 mmol/l (normal 8–12). Δ-ratio 🔍 = (27,5 − 12) / (24 − 7,5) = 0,94 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diabetisk ketoacidose (DKA)",
    "Alkoholisk ketoacidose",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Uræmi / svær nyreinsufficiens",
    "Methanolforgiftning",
    "Salicylatforgiftning"
   ],
   "faldgrube": "Kalium er ofte højt ved acidose, men kroppen mangler kalium; det falder under behandling."
  }
 },
 {
  "id": "K002",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.25,
   "pCO2": 8,
   "pO2": 8.4,
   "HCO3": 26,
   "BE": -0.6,
   "sO2": 87,
   "Na": 139,
   "K": 4.5,
   "Cl": 102,
   "Ca": 1.28,
   "glukose": 6.6,
   "laktat": 0.8,
   "Hb": 9.4,
   "COHb": 0.8,
   "MetHb": 0.8,
   "AG": 11
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 26,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 26,0 mmol/l (± 2). Målt HCO₃⁻ 26,0 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (102 + 26,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 10,
    "gradient": 1.6,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 8,0 × 1,25 = 10,0 kPa. A-a-gradient = 10,0 − 8,4 = 1,6 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Opioid-overdosis",
    "Benzodiazepin-/sedativaforgiftning (ofte med alkohol)",
    "Postoperativ restsedation eller restrelaksering",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk",
    "Guillain-Barré / myasten krise (neuromuskulært svigt)",
    "Postiktal fase / status epilepticus"
   ],
   "faldgrube": "Normal A-a-gradient + højt pCO₂ = ren hypoventilation; lungerne fejler ikke nødvendigvis noget."
  }
 },
 {
  "id": "K003",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.6,
   "pH": 7.01,
   "pCO2": 7.5,
   "pO2": 12,
   "HCO3": 14,
   "BE": -15,
   "sO2": 90,
   "Na": 140,
   "K": 5.3,
   "Cl": 100,
   "Ca": 1.38,
   "glukose": 11.2,
   "laktat": 11,
   "Hb": 8.4,
   "COHb": 1.4,
   "MetHb": 0.9,
   "AG": 26
  },
  "back": {
   "primaer": "Metabolisk acidose (højt AG) + respiratorisk acidose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.87,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 14,0 + 8) / 7,5 = 3,87 kPa (± 0,3). Målt pCO₂ 7,5 kPa: højere end forventet → samtidig respiratorisk acidose."
   },
   "aniongap": {
    "ag": 26,
    "korrigeret": null,
    "delta": 1.4,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (100 + 14,0) = 26,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (26,0 − 12) / (24 − 14,0) = 1,40 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Hjertestop / svært shock: laktat + hypoventilation",
    "Svært lungeødem: laktat + CO₂-retention",
    "Opioid-/sedativaforgiftning med aspiration eller shock",
    "Svær astma: udtrætning + laktat (β₂-agonist)",
    "KOL-patient med sepsis (laktat oven i CO₂-retention)"
   ],
   "faldgrube": "Kombineret respiratorisk og metabolisk acidose giver meget lav pH og er et kritisk fund."
  }
 },
 {
  "id": "K004",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.29,
   "pCO2": 3.9,
   "pO2": 13.3,
   "HCO3": 14,
   "BE": -11.2,
   "sO2": 97,
   "Na": 138,
   "K": 3,
   "Cl": 114,
   "Ca": 1.27,
   "glukose": 5.1,
   "laktat": 1.4,
   "Hb": 9.9,
   "COHb": 1.1,
   "MetHb": 0.7,
   "AG": 10
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.87,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 14,0 + 8) / 7,5 = 3,87 kPa (± 0,3). Målt pCO₂ 3,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (114 + 14,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diarré",
    "Højt output fra ileostomi / tyndtarmsfistel",
    "Distal renal tubulær acidose (type 1)",
    "Proksimal renal tubulær acidose (type 2)",
    "Acetazolamid / topiramat",
    "Ureterosigmoideostomi / ileal conduit"
   ],
   "faldgrube": "Normal-AG-acidose + hypokaliæmi: diarré eller RTA type 1/2."
  }
 },
 {
  "id": "K005",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.33,
   "pCO2": 7.8,
   "pO2": 8.2,
   "HCO3": 30.6,
   "BE": 4.8,
   "sO2": 89,
   "Na": 140,
   "K": 4,
   "Cl": 100,
   "Ca": 1.28,
   "glukose": 5.5,
   "laktat": 1,
   "Hb": 10.8,
   "COHb": 1.9,
   "MetHb": 0.8,
   "AG": 9.4
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 30.6,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 30,6 mmol/l (± 2). Målt HCO₃⁻ 30,6 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.4,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (100 + 30,6) = 9,4 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Adipositas-hypoventilation (OHS)",
    "Bronkiektasier / cystisk fibrose (sent stadium)",
    "Kyfoskoliose / thoraxdeformitet",
    "ALS / anden kronisk neuromuskulær sygdom",
    "Søvnapnø med overlap til KOL"
   ],
   "faldgrube": "Næsten normal pH trods højt pCO₂ betyder, at tilstanden har stået på i dage."
  }
 },
 {
  "id": "K006",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.54,
   "pCO2": 3.3,
   "pO2": 14.8,
   "HCO3": 21,
   "BE": -1.2,
   "sO2": 99,
   "Na": 139,
   "K": 3.4,
   "Cl": 108,
   "Ca": 1.12,
   "glukose": 6.6,
   "laktat": 1.1,
   "Hb": 8.3,
   "COHb": 1.1,
   "MetHb": 0.6,
   "AG": 10
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,0 mmol/l (± 2). Målt HCO₃⁻ 21,0 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (108 + 21,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 15.8,
    "gradient": 1,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 3,3 × 1,25 = 15,8 kPa. A-a-gradient = 15,8 − 14,8 = 1,0 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Angst / panikanfald (hyperventilation)",
    "Smerte",
    "Feber",
    "Salicylatforgiftning, tidlig fase",
    "Tidlig sepsis",
    "Lungeemboli"
   ],
   "faldgrube": "Paræstesier og karpopedalspasmer skyldes lavt ioniseret calcium ved alkalose. Udeluk organisk årsag før «angst»."
  }
 },
 {
  "id": "K007",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.48,
   "pCO2": 6.5,
   "pO2": 10.4,
   "HCO3": 36,
   "BE": 11.9,
   "sO2": 96,
   "Na": 138,
   "K": 2.9,
   "Cl": 90,
   "Ca": 1.22,
   "glukose": 5.2,
   "laktat": 1.1,
   "Hb": 10.1,
   "COHb": 0.4,
   "MetHb": 0.9,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "8",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.45,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (36,0 − 24)) / 7,5 = 6,45 kPa (± 0,7) 🔍. Målt pCO₂ 6,5 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (90 + 36,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Opkastninger",
    "Ventrikelsonde på sug",
    "Pylorusstenose / ventrikelretention",
    "Bulimi (skjulte opkastninger)",
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Volumendepletering (kontraktionsalkalose)"
   ],
   "faldgrube": "U-klorid < ca. 20 mmol/l 🔍 taler for kloridresponsiv alkalose (opkast, tidligere diuretika, volumenmangel)."
  }
 },
 {
  "id": "K008",
  "tag": "resp_alk_kron",
  "moenster": "Kronisk respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 3.9,
   "pO2": 13.5,
   "HCO3": 19.8,
   "BE": -3.7,
   "sO2": 98,
   "Na": 140,
   "K": 3.7,
   "Cl": 109,
   "Ca": 1.23,
   "glukose": 4.4,
   "laktat": 1.5,
   "Hb": 6.9,
   "COHb": 1.1,
   "MetHb": 0.4,
   "AG": 11.2
  },
  "back": {
   "primaer": "Kronisk respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_kron",
    "maalt": "HCO3",
    "forventet": 19.8,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ falder ca. 4 mmol/l pr. 1,33 kPa pCO₂ under 5,3 ⚖️ → forventet ≈ 19,8 mmol/l (± 2). Målt HCO₃⁻ 19,8 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 11.2,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (109 + 19,8) = 11,2 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Graviditet (fysiologisk, kronisk)",
    "Leversvigt / cirrose",
    "Ophold i højden",
    "Svær anæmi",
    "Tyreotoksikose"
   ],
   "faldgrube": "Kronisk respiratorisk alkalose er den eneste simple forstyrrelse, hvor pH kan blive helt normal."
  }
 },
 {
  "id": "K009",
  "tag": "met_alk_cl_resistent",
  "moenster": "Metabolisk alkalose, kloridresistent",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.47,
   "pCO2": 6.2,
   "pO2": 11.1,
   "HCO3": 33.5,
   "BE": 9.4,
   "sO2": 97,
   "Na": 145,
   "K": 2.8,
   "Cl": 101,
   "Ca": 1.23,
   "glukose": 5.4,
   "laktat": 1.4,
   "Hb": 8.8,
   "COHb": 0.9,
   "MetHb": 0.3,
   "AG": 10.5,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "45",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresistent",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.22,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (33,5 − 24)) / 7,5 = 6,22 kPa (± 0,7) 🔍. Målt pCO₂ 6,2 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 10.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 145 − (101 + 33,5) = 10,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Primær hyperaldosteronisme (Conn)",
    "Cushings syndrom / høj-dosis steroid",
    "Stort lakridsindtag",
    "Nyrearteriestenose / reninproducerende tilstand",
    "Bartter-/Gitelman-syndrom",
    "Igangværende diuretikabehandling (U-Cl højt mens den virker)"
   ],
   "faldgrube": "U-klorid > ca. 20 mmol/l 🔍 taler for kloridresistent alkalose: mineralokortikoid-overskud, aktuel diuretika eller svær kaliummangel."
  }
 },
 {
  "id": "K010",
  "tag": "resp_acid_akut_paa_kron",
  "moenster": "Akut-på-kronisk respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.23,
   "pCO2": 10,
   "pO2": 7.8,
   "HCO3": 31,
   "BE": 3.8,
   "sO2": 84,
   "Na": 137,
   "K": 4.8,
   "Cl": 96,
   "Ca": 1.28,
   "glukose": 5.6,
   "laktat": 1.1,
   "Hb": 10.3,
   "COHb": 1.9,
   "MetHb": 0.9,
   "AG": 10
  },
  "back": {
   "primaer": "Akut-på-kronisk respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 36.4,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 36,4 mmol/l (± 2). Målt HCO₃⁻ 31,0 mmol/l: lavere end kronisk forventet → akut forværring oven i kronisk retention eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (96 + 31,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL-eksacerbation",
    "KOL med for meget ilt (CO₂-retention)",
    "KOL + pneumoni",
    "OHS eller KOL + sovemedicin/opioid",
    "Lungeødem"
   ],
   "faldgrube": "HCO₃⁻ ligger mellem akut og kronisk forventet: tænk akut forværring hos en kronisk retinerende."
  }
 },
 {
  "id": "K011",
  "tag": "tripel",
  "moenster": "Tripel forstyrrelse",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 3.2,
   "pO2": 12.8,
   "HCO3": 16,
   "BE": -7.3,
   "sO2": 98,
   "Na": 138,
   "K": 3.2,
   "Cl": 92,
   "Ca": 1.21,
   "glukose": 6,
   "laktat": 3,
   "Hb": 7.6,
   "COHb": 1.2,
   "MetHb": 0.6,
   "AG": 30
  },
  "back": {
   "primaer": "Højt-AG-acidose + metabolisk alkalose + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.27,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 16,0 + 8) / 7,5 = 4,27 kPa (± 0,3). Målt pCO₂ 3,2 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 30,
    "korrigeret": null,
    "delta": 2.25,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (92 + 16,0) = 30,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (30,0 − 12) / (24 − 16,0) = 2,25 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Alkoholoverforbrug: ketoacidose + opkastninger + hyperventilation (abstinens/leversygdom)",
    "Leversvigt: laktat + hyperventilation + diuretika/opkastninger",
    "Salicylatforgiftning med opkastninger",
    "DKA + opkastninger + pneumoni/sepsis-hyperventilation",
    "Sepsis: laktatacidose + respiratorisk alkalose"
   ],
   "faldgrube": "Δ-ratio > 2: HCO₃⁻ er højere, end AG-stigningen forklarer → samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
  }
 },
 {
  "id": "K012",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.41,
   "pCO2": 3.2,
   "pO2": 11,
   "HCO3": 15,
   "BE": -8.6,
   "sO2": 96,
   "Na": 137,
   "K": 4.2,
   "Cl": 100,
   "Ca": 1.24,
   "glukose": 8.4,
   "laktat": 6.5,
   "Hb": 7.4,
   "COHb": 0.6,
   "MetHb": 0.8,
   "AG": 22
  },
  "back": {
   "primaer": "Metabolisk acidose (højt AG) + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.07,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 15,0 + 8) / 7,5 = 4,07 kPa (± 0,3). Målt pCO₂ 3,2 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 22,
    "korrigeret": null,
    "delta": 1.11,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (100 + 15,0) = 22,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (22,0 − 12) / (24 − 15,0) = 1,11 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Sepsis: laktatacidose + respiratorisk alkalose",
    "Salicylatforgiftning (resp. alkalose + AG-acidose)",
    "Leversvigt: hyperventilation + laktat",
    "Massiv lungeemboli med shock",
    "Tarmiskæmi"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K013",
  "tag": "normal",
  "moenster": "Normal gas",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.39,
   "pCO2": 5.3,
   "pO2": 12.5,
   "HCO3": 24,
   "BE": -0.5,
   "sO2": 97,
   "Na": 138,
   "K": 3.9,
   "Cl": 104,
   "Ca": 1.25,
   "glukose": 6.6,
   "laktat": 1.4,
   "Hb": 8.8,
   "COHb": 0.8,
   "MetHb": 0.9,
   "AG": 10
  },
  "back": {
   "primaer": "Normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (104 + 24,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Normal syre-base-status",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Lungeemboli (kan have helt normal A-gas)",
    "Symptomer uden gasforandring (fx angst uden aktuel hyperventilation)",
    "CO-forgiftning (kræver COHb – pO₂ er normal)"
   ],
   "faldgrube": "Normal gas udelukker hverken lungeemboli, CO-forgiftning eller tidlig sepsis."
  }
 },
 {
  "id": "K014",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.27,
   "pCO2": 3.5,
   "pO2": 12.4,
   "HCO3": 12,
   "BE": -13.3,
   "sO2": 96,
   "Na": 139,
   "K": 4.9,
   "Cl": 99,
   "Ca": 1.27,
   "glukose": 7.2,
   "laktat": 9.5,
   "Hb": 7.8,
   "COHb": 0.8,
   "MetHb": 0.9,
   "AG": 28
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.47,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 12,0 + 8) / 7,5 = 3,47 kPa (± 0,3). Målt pCO₂ 3,5 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 28,
    "korrigeret": null,
    "delta": 1.33,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (99 + 12,0) = 28,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (28,0 − 12) / (24 − 12,0) = 1,33 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Tarmiskæmi",
    "Metformin-associeret laktatacidose",
    "Stor blødning / hypovolæmisk shock",
    "Kardiogent shock",
    "Cyanid / brandrøg"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K015",
  "tag": "hypoksaemi",
  "moenster": "Hypoksæmi (A-a-gradient)",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.42,
   "pCO2": 5,
   "pO2": 7.2,
   "HCO3": 23.8,
   "BE": -0.3,
   "sO2": 88,
   "Na": 137,
   "K": 4.1,
   "Cl": 102,
   "Ca": 1.27,
   "glukose": 7.3,
   "laktat": 1.8,
   "Hb": 8.9,
   "COHb": 1.3,
   "MetHb": 0.8,
   "AG": 11.2
  },
  "back": {
   "primaer": "Hypoksæmi med forhøjet A-a-gradient (type 1), normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 11.2,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (102 + 23,8) = 11,2 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 13.7,
    "gradient": 6.5,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 5,0 × 1,25 = 13,7 kPa. A-a-gradient = 13,7 − 7,2 = 6,5 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Svær pneumoni",
    "Lungeemboli",
    "Lungeødem",
    "Atelektase / slimprop",
    "Interstitiel lungesygdom / lungefibrose",
    "Viral pneumoni"
   ],
   "faldgrube": "Lungeemboli udelukkes ikke af gassen; brug klinisk score og billeddiagnostik."
  }
 },
 {
  "id": "K016",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 4.5,
   "pO2": 12.7,
   "HCO3": 17,
   "BE": -8,
   "sO2": 97,
   "Na": 143,
   "K": 3.9,
   "Cl": 117,
   "Ca": 1.29,
   "glukose": 6.2,
   "laktat": 1.3,
   "Hb": 6.9,
   "COHb": 0.8,
   "MetHb": 0.3,
   "AG": 9
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.47,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 17,0 + 8) / 7,5 = 4,47 kPa (± 0,3). Målt pCO₂ 4,5 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 143 − (117 + 17,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)",
    "DKA i behandlingsfasen (ketoner udskilt, klorid tilført)",
    "Diarré",
    "Kronisk nyresygdom (tidligt: normal AG)",
    "Efter langvarig hyperventilation (posthypokapnisk)"
   ],
   "faldgrube": "Hyperkloræmisk acidose efter NaCl er som regel forbigående; skift til balanceret væske."
  }
 },
 {
  "id": "K017",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.21,
   "pCO2": 9.3,
   "pO2": 6.9,
   "HCO3": 27.5,
   "BE": 0.3,
   "sO2": 77,
   "Na": 142,
   "K": 4.7,
   "Cl": 105,
   "Ca": 1.32,
   "glukose": 7.6,
   "laktat": 1.3,
   "Hb": 9.4,
   "COHb": 0.6,
   "MetHb": 0.6,
   "AG": 9.5
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 27,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 27,0 mmol/l (± 2). Målt HCO₃⁻ 27,5 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (105 + 27,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 8.3,
    "gradient": 1.4,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 9,3 × 1,25 = 8,3 kPa. A-a-gradient = 8,3 − 6,9 = 1,4 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Benzodiazepin-/sedativaforgiftning (ofte med alkohol)",
    "Opioid-overdosis",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk",
    "Svær hypokaliæmi / hypofosfatæmi (respirationsmuskelsvaghed)",
    "Fremmedlegeme / øvre luftvejsobstruktion",
    "Guillain-Barré / myasten krise (neuromuskulært svigt)"
   ],
   "faldgrube": "Normal A-a-gradient + højt pCO₂ = ren hypoventilation; lungerne fejler ikke nødvendigvis noget."
  }
 },
 {
  "id": "K018",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 2.4,
   "pO2": 14.4,
   "HCO3": 12,
   "BE": -11,
   "sO2": 98,
   "Na": 140,
   "K": 3.4,
   "Cl": 104,
   "Ca": 1.23,
   "glukose": 4.8,
   "laktat": 2.2,
   "Hb": 8.6,
   "COHb": 1.3,
   "MetHb": 0.7,
   "AG": 24
  },
  "back": {
   "primaer": "Metabolisk acidose (højt AG) + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.47,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 12,0 + 8) / 7,5 = 3,47 kPa (± 0,3). Målt pCO₂ 2,4 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 24,
    "korrigeret": null,
    "delta": 1,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (104 + 12,0) = 24,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (24,0 − 12) / (24 − 12,0) = 1,00 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Salicylatforgiftning (resp. alkalose + AG-acidose)",
    "Sepsis: laktatacidose + respiratorisk alkalose",
    "Leversvigt: hyperventilation + laktat",
    "Alkoholoverforbrug: ketoacidose + opkastninger + hyperventilation (abstinens/leversygdom)",
    "Massiv lungeemboli med shock"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K019",
  "tag": "co_methb",
  "moenster": "CO / methæmoglobin",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.39,
   "pCO2": 5.1,
   "pO2": 12.8,
   "HCO3": 23,
   "BE": -1.4,
   "sO2": 72,
   "sO2type": "målt, CO-oximetri",
   "Na": 142,
   "K": 4.1,
   "Cl": 108,
   "Ca": 1.27,
   "glukose": 5.7,
   "laktat": 2.1,
   "Hb": 8.7,
   "COHb": 27,
   "MetHb": 1,
   "AG": 11,
   "ekstra": [
    {
     "navn": "SpO₂ (pulsoximeter)",
     "vaerdi": "99",
     "enhed": "%",
     "ref": ""
    }
   ]
  },
  "back": {
   "primaer": "Normal syre-base-status og normalt pO₂ – men højt COHb",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (108 + 23,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Kulilteforgiftning (brand, defekt fyr, udstødning)",
    "Kulilte ved grill/generator i lukket rum",
    "Cyanid / brandrøg",
    "Storryger (COHb op til ca. 10 %) 🔍",
    "Svær hæmolyse (let forhøjet COHb)"
   ],
   "faldgrube": "Pulsoximeter og beregnet sO₂ er falsk normale ved CO – kun CO-oximetri (målt COHb) afslører det."
  }
 },
 {
  "id": "K020",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.33,
   "pCO2": 8.6,
   "pO2": 6.8,
   "HCO3": 33.7,
   "BE": 7.7,
   "sO2": 83,
   "Na": 142,
   "K": 4,
   "Cl": 97,
   "Ca": 1.3,
   "glukose": 7.9,
   "laktat": 1.2,
   "Hb": 10.9,
   "COHb": 1.3,
   "MetHb": 0.6,
   "AG": 11.3
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 32.7,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 32,7 mmol/l (± 2). Målt HCO₃⁻ 33,7 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 11.3,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (97 + 33,7) = 11,3 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 9.2,
    "gradient": 2.4,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 8,6 × 1,25 = 9,2 kPa. A-a-gradient = 9,2 − 6,8 = 2,4 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Adipositas-hypoventilation (OHS)",
    "KOL med kronisk CO₂-retention",
    "Søvnapnø med overlap til KOL",
    "Kyfoskoliose / thoraxdeformitet",
    "ALS / anden kronisk neuromuskulær sygdom"
   ],
   "faldgrube": "Næsten normal pH trods højt pCO₂ betyder, at tilstanden har stået på i dage."
  }
 },
 {
  "id": "K021",
  "tag": "venoes",
  "moenster": "Venøs gas",
  "atypisk": false,
  "front": {
   "prove": "V",
   "fio2": 0.21,
   "pH": 7.36,
   "pCO2": 6.1,
   "pO2": 5,
   "HCO3": 25.5,
   "BE": 0.5,
   "sO2": 69,
   "Na": 143,
   "K": 4.2,
   "Cl": 108,
   "Ca": 1.26,
   "glukose": 6.6,
   "laktat": 1.4,
   "Hb": 8.4,
   "COHb": 0.6,
   "MetHb": 0.8,
   "AG": 9.5
  },
  "back": {
   "primaer": "V-gas: normal syre-base-status efter omregning",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "Omregnet til A-estimat 🔍: pH 7,36 + 0,05 = 7,41 og pCO₂ 6,1 − 0,6 = 5,5 kPa. Efter omregning ligger pH, pCO₂ og HCO₃⁻ alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 143 − (108 + 25,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Normal syre-base-status (V-gas rækker til at udelukke større forstyrrelse)",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Let dehydrering / langvarig stase ved prøvetagning",
    "Kontrolprøve hos kendt patient",
    "Lungeemboli (kan have helt normal A-gas)"
   ],
   "faldgrube": "V-gas kan bruges til pH, HCO₃⁻, laktat og kalium. pO₂ i V-gas kan ikke bruges."
  }
 },
 {
  "id": "K022",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.49,
   "pCO2": 3.9,
   "pO2": 8.2,
   "HCO3": 22.2,
   "BE": -0.8,
   "sO2": 93,
   "Na": 141,
   "K": 3.6,
   "Cl": 107,
   "Ca": 1.23,
   "glukose": 5.8,
   "laktat": 1.6,
   "Hb": 9.6,
   "COHb": 0.5,
   "MetHb": 0.6,
   "AG": 11.8
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21.9,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,9 mmol/l (± 2). Målt HCO₃⁻ 22,2 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 11.8,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (107 + 22,2) = 11,8 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 15.1,
    "gradient": 6.9,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 3,9 × 1,25 = 15,1 kPa. A-a-gradient = 15,1 − 8,2 = 6,9 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Lungeemboli",
    "Pneumoni (hypoksi-drevet hyperventilation)",
    "Astmaanfald, tidlig fase",
    "Hjertesvigt med let lungestase",
    "Tidlig sepsis"
   ],
   "faldgrube": "Lungeemboli udelukkes ikke af gassen; brug klinisk score og billeddiagnostik."
  }
 },
 {
  "id": "K023",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.12,
   "pCO2": 2.1,
   "pO2": 15.1,
   "HCO3": 5,
   "BE": -21.9,
   "sO2": 96,
   "Na": 141,
   "K": 4.9,
   "Cl": 102,
   "Ca": 1.32,
   "glukose": 5.6,
   "laktat": 2,
   "Hb": 9.3,
   "COHb": 0.6,
   "MetHb": 0.8,
   "AG": 34
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.07,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 5,0 + 8) / 7,5 = 2,07 kPa (± 0,3). Målt pCO₂ 2,1 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 34,
    "korrigeret": null,
    "delta": 1.16,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (102 + 5,0) = 34,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (34,0 − 12) / (24 − 5,0) = 1,16 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Methanolforgiftning",
    "Ethylenglykolforgiftning",
    "Salicylatforgiftning",
    "Uræmi / svær nyreinsufficiens",
    "Pyroglutaminsyre (langvarig paracetamol hos svækket patient)",
    "Diabetisk ketoacidose (DKA)"
   ],
   "faldgrube": "Højt AG uden forklaring i laktat, ketoner eller nyrefunktion: mål osmolalitet og beregn osmolalt gap."
  }
 },
 {
  "id": "K024",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.46,
   "pCO2": 6.1,
   "pO2": 11,
   "HCO3": 32,
   "BE": 7.9,
   "sO2": 97,
   "Na": 136,
   "K": 3.2,
   "Cl": 93,
   "Ca": 1.24,
   "glukose": 5.8,
   "laktat": 0.8,
   "Hb": 8.2,
   "COHb": 1.4,
   "MetHb": 0.4,
   "AG": 11,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "12",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.08,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (32,0 − 24)) / 7,5 = 6,08 kPa (± 0,7) 🔍. Målt pCO₂ 6,1 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (93 + 32,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Opkastninger",
    "Volumendepletering (kontraktionsalkalose)",
    "Ventrikelsonde på sug",
    "Laksantiamisbrug"
   ],
   "faldgrube": "Metabolisk alkalose vedligeholdes af volumen-, klorid- og kaliummangel – ret alle tre."
  }
 },
 {
  "id": "K025",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.27,
   "pCO2": 3.5,
   "pO2": 13.7,
   "HCO3": 12,
   "BE": -13.3,
   "sO2": 97,
   "Na": 136,
   "K": 2.6,
   "Cl": 113,
   "Ca": 1.2,
   "glukose": 5,
   "laktat": 0.9,
   "Hb": 8.3,
   "COHb": 1.2,
   "MetHb": 1,
   "AG": 11,
   "ekstra": [
    {
     "navn": "U-pH",
     "vaerdi": "6,8",
     "enhed": "",
     "ref": ""
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.47,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 12,0 + 8) / 7,5 = 3,47 kPa (± 0,3). Målt pCO₂ 3,5 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (113 + 12,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Distal renal tubulær acidose (type 1)",
    "Toluen (limsnifning)",
    "Diarré",
    "Højt output fra ileostomi / tyndtarmsfistel",
    "Ureterosigmoideostomi / ileal conduit"
   ],
   "faldgrube": "Ved normal-AG-acidose skelner urin-anion-gap mellem tarm (negativt) og nyre (positivt) 🔍."
  }
 },
 {
  "id": "K026",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.41,
   "pCO2": 8,
   "pO2": 8,
   "HCO3": 38,
   "BE": 12.8,
   "sO2": 91,
   "Na": 138,
   "K": 3,
   "Cl": 90,
   "Ca": 1.25,
   "glukose": 6.9,
   "laktat": 1.2,
   "Hb": 10.3,
   "COHb": 2.7,
   "MetHb": 0.7,
   "AG": 10
  },
  "back": {
   "primaer": "Kronisk respiratorisk acidose + metabolisk alkalose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 31.1,
    "tolerance": 2,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 31,1 mmol/l (± 2). Målt HCO₃⁻ 38,0 mmol/l: højere end forventet → samtidig metabolisk alkalose."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (90 + 38,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med CO₂-retention + diuretika/steroid",
    "OHS + diuretika",
    "Posthyperkapnisk alkalose (KOL efter NIV/respirator)",
    "Opkastninger + opioid/sedativa (hypoventilation)",
    "KOL-eksacerbation"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K027",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.29,
   "pCO2": 4.2,
   "pO2": 12,
   "HCO3": 15,
   "BE": -10.2,
   "sO2": 96,
   "Na": 138,
   "K": 6.2,
   "Cl": 101,
   "Ca": 1.04,
   "glukose": 5,
   "laktat": 1.2,
   "Hb": 6.1,
   "COHb": 1.2,
   "MetHb": 0.3,
   "AG": 22,
   "ekstra": [
    {
     "navn": "Kreatinin",
     "vaerdi": "780",
     "enhed": "µmol/l",
     "ref": "45–105"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.07,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 15,0 + 8) / 7,5 = 4,07 kPa (± 0,3). Målt pCO₂ 4,2 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 22,
    "korrigeret": null,
    "delta": 1.11,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (101 + 15,0) = 22,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (22,0 − 12) / (24 − 15,0) = 1,11 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Uræmi / svær nyreinsufficiens",
    "Rhabdomyolyse",
    "Pyroglutaminsyre (langvarig paracetamol hos svækket patient)",
    "Metformin-associeret laktatacidose",
    "Ethylenglykolforgiftning"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K028",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.4,
   "pH": 7.28,
   "pCO2": 7.2,
   "pO2": 14,
   "HCO3": 25,
   "BE": -1.1,
   "sO2": 97,
   "Na": 143,
   "K": 3.6,
   "Cl": 108,
   "Ca": 1.28,
   "glukose": 9.1,
   "laktat": 1.9,
   "Hb": 9,
   "COHb": 1.2,
   "MetHb": 1,
   "AG": 10
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 25.4,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 25,4 mmol/l (± 2). Målt HCO₃⁻ 25,0 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 143 − (108 + 25,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 29,
    "gradient": 15,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,40 × 95 − 7,2 × 1,25 = 29,0 kPa. A-a-gradient = 29,0 − 14,0 = 15,0 kPa (FiO₂ er et skøn 🔍; gradienten er usikker på ilttilskud)."
   },
   "note": null,
   "diagnoser": [
    "Livstruende astma (udtrætning)",
    "Svær pneumoni",
    "Lungeødem",
    "Pneumothorax (stor eller tryk)",
    "Fremmedlegeme / øvre luftvejsobstruktion",
    "KOL-eksacerbation"
   ],
   "faldgrube": "Normalt eller stigende pCO₂ ved astma er et faresignal (udtrætning), ikke et godt tegn."
  }
 },
 {
  "id": "K029",
  "tag": "resp_alk_kron",
  "moenster": "Kronisk respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.49,
   "pCO2": 3.3,
   "pO2": 12.9,
   "HCO3": 18.5,
   "BE": -4.2,
   "sO2": 98,
   "Na": 142,
   "K": 3.5,
   "Cl": 114,
   "Ca": 1.24,
   "glukose": 4.3,
   "laktat": 1.9,
   "Hb": 6.8,
   "COHb": 1.4,
   "MetHb": 0.8,
   "AG": 9.5
  },
  "back": {
   "primaer": "Kronisk respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_kron",
    "maalt": "HCO3",
    "forventet": 18,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ falder ca. 4 mmol/l pr. 1,33 kPa pCO₂ under 5,3 ⚖️ → forventet ≈ 18,0 mmol/l (± 2). Målt HCO₃⁻ 18,5 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (114 + 18,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Leversvigt / cirrose",
    "Graviditet (fysiologisk, kronisk)",
    "CNS-sygdom (apopleksi, meningitis, encefalitis)",
    "Ophold i højden",
    "Tyreotoksikose"
   ],
   "faldgrube": "Kronisk respiratorisk alkalose er den eneste simple forstyrrelse, hvor pH kan blive helt normal."
  }
 },
 {
  "id": "K030",
  "tag": "met_alk_cl_resistent",
  "moenster": "Metabolisk alkalose, kloridresistent",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.45,
   "pCO2": 6,
   "pO2": 11.7,
   "HCO3": 31,
   "BE": 6.8,
   "sO2": 97,
   "Na": 143,
   "K": 3,
   "Cl": 100,
   "Ca": 1.21,
   "glukose": 5.4,
   "laktat": 1.2,
   "Hb": 8,
   "COHb": 1.2,
   "MetHb": 0.6,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "60",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresistent",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 5.99,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (31,0 − 24)) / 7,5 = 5,99 kPa (± 0,7) 🔍. Målt pCO₂ 6,0 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 143 − (100 + 31,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Igangværende diuretikabehandling (U-Cl højt mens den virker)",
    "Bartter-/Gitelman-syndrom",
    "Primær hyperaldosteronisme (Conn)",
    "Stort lakridsindtag",
    "Svær kaliummangel"
   ],
   "faldgrube": "U-klorid > ca. 20 mmol/l 🔍 taler for kloridresistent alkalose: mineralokortikoid-overskud, aktuel diuretika eller svær kaliummangel."
  }
 },
 {
  "id": "K031",
  "tag": "tripel",
  "moenster": "Tripel forstyrrelse",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.42,
   "pCO2": 2.5,
   "pO2": 10.2,
   "HCO3": 12,
   "BE": -11.2,
   "sO2": 95,
   "Na": 134,
   "K": 4.3,
   "Cl": 84,
   "Ca": 1.23,
   "glukose": 34,
   "laktat": 2.3,
   "Hb": 10.4,
   "COHb": 1,
   "MetHb": 0.4,
   "AG": 38
  },
  "back": {
   "primaer": "Højt-AG-acidose + metabolisk alkalose + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.47,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 12,0 + 8) / 7,5 = 3,47 kPa (± 0,3). Målt pCO₂ 2,5 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 38,
    "korrigeret": null,
    "delta": 2.17,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 134 − (84 + 12,0) = 38,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (38,0 − 12) / (24 − 12,0) = 2,17 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "DKA + opkastninger + pneumoni/sepsis-hyperventilation",
    "Alkoholoverforbrug: ketoacidose + opkastninger + hyperventilation (abstinens/leversygdom)",
    "Salicylatforgiftning med opkastninger",
    "Leversvigt: laktat + hyperventilation + diuretika/opkastninger",
    "DKA med mange opkastninger"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K032",
  "tag": "normal",
  "moenster": "Normal gas",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.41,
   "pCO2": 5,
   "pO2": 11.8,
   "HCO3": 23.5,
   "BE": -0.7,
   "sO2": 97,
   "Na": 141,
   "K": 4,
   "Cl": 108,
   "Ca": 1.27,
   "glukose": 6,
   "laktat": 1,
   "Hb": 8,
   "COHb": 0.5,
   "MetHb": 0.8,
   "AG": 9.5
  },
  "back": {
   "primaer": "Normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (108 + 23,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Normal syre-base-status",
    "Symptomer uden gasforandring (fx angst uden aktuel hyperventilation)",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Allerede behandlet tilstand (fx efter ilt, væske eller inhalation)",
    "Lungeemboli (kan have helt normal A-gas)"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K033",
  "tag": "hypoksaemi",
  "moenster": "Hypoksæmi (A-a-gradient)",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.6,
   "pH": 7.46,
   "pCO2": 4.3,
   "pO2": 8,
   "HCO3": 22.5,
   "BE": -0.9,
   "sO2": 92,
   "Na": 139,
   "K": 4.1,
   "Cl": 107,
   "Ca": 1.2,
   "glukose": 8.2,
   "laktat": 1.9,
   "Hb": 6.9,
   "COHb": 1,
   "MetHb": 0.4,
   "AG": 9.5
  },
  "back": {
   "primaer": "Svær hypoksæmi trods høj FiO₂ + let akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 22.5,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 22,5 mmol/l (± 2). Målt HCO₃⁻ 22,5 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (107 + 22,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 51.6,
    "gradient": 43.6,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,60 × 95 − 4,3 × 1,25 = 51,6 kPa. A-a-gradient = 51,6 − 8,0 = 43,6 kPa (FiO₂ er et skøn 🔍; gradienten er usikker på ilttilskud)."
   },
   "note": null,
   "diagnoser": [
    "ARDS",
    "Shunt (ARDS, lobær pneumoni, intrakardial)",
    "Svær pneumoni",
    "Lungeødem",
    "Lungeemboli",
    "Atelektase / slimprop"
   ],
   "faldgrube": "Hypoksæmi, der ikke retter sig på høj FiO₂, taler for shunt."
  }
 },
 {
  "id": "K034",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 4.7,
   "pO2": 12.6,
   "HCO3": 18,
   "BE": -7,
   "sO2": 97,
   "Na": 136,
   "K": 4,
   "Cl": 88,
   "Ca": 1.3,
   "glukose": 28,
   "laktat": 1.6,
   "Hb": 10.3,
   "COHb": 0.7,
   "MetHb": 0.6,
   "AG": 30
  },
  "back": {
   "primaer": "Metabolisk acidose (højt AG) + metabolisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.67,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 18,0 + 8) / 7,5 = 4,67 kPa (± 0,3). Målt pCO₂ 4,7 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 30,
    "korrigeret": null,
    "delta": 3,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (88 + 18,0) = 30,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (30,0 − 12) / (24 − 18,0) = 3,00 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "DKA med mange opkastninger",
    "Alkoholisk ketoacidose med opkastninger",
    "Uræmi med opkastninger eller diuretika",
    "Laktatacidose hos patient i diuretikabehandling",
    "Salicylatforgiftning"
   ],
   "faldgrube": "Δ-ratio > 2: HCO₃⁻ er højere, end AG-stigningen forklarer → samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
  }
 },
 {
  "id": "K035",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.34,
   "pCO2": 6.8,
   "pO2": 8.5,
   "HCO3": 27.4,
   "BE": 2,
   "sO2": 90,
   "Na": 141,
   "K": 4.2,
   "Cl": 102,
   "Ca": 1.29,
   "glukose": 6.3,
   "laktat": 0.9,
   "Hb": 10.9,
   "COHb": 2.8,
   "MetHb": 0.6,
   "AG": 11.6
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 27.9,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 27,9 mmol/l (± 2). Målt HCO₃⁻ 27,4 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 11.6,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (102 + 27,4) = 11,6 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 11.5,
    "gradient": 3,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 6,8 × 1,25 = 11,5 kPa. A-a-gradient = 11,5 − 8,5 = 3,0 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Adipositas-hypoventilation (OHS)",
    "Bronkiektasier / cystisk fibrose (sent stadium)",
    "Interstitiel lungesygdom / lungefibrose",
    "Kyfoskoliose / thoraxdeformitet"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K036",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.61,
   "pCO2": 2.6,
   "pO2": 15.5,
   "HCO3": 19.4,
   "BE": -1.8,
   "sO2": 99,
   "Na": 141,
   "K": 3.7,
   "Cl": 111,
   "Ca": 1.08,
   "glukose": 5.2,
   "laktat": 1.2,
   "Hb": 8.2,
   "COHb": 1.3,
   "MetHb": 0.8,
   "AG": 10.6
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 19.9,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 19,9 mmol/l (± 2). Målt HCO₃⁻ 19,4 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 10.6,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (111 + 19,4) = 10,6 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 16.7,
    "gradient": 1.2,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 2,6 × 1,25 = 16,7 kPa. A-a-gradient = 16,7 − 15,5 = 1,2 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Angst / panikanfald (hyperventilation)",
    "Smerte",
    "Salicylatforgiftning, tidlig fase",
    "CNS-sygdom (apopleksi, meningitis, encefalitis)",
    "Feber"
   ],
   "faldgrube": "Paræstesier og karpopedalspasmer skyldes lavt ioniseret calcium ved alkalose. Udeluk organisk årsag før «angst»."
  }
 },
 {
  "id": "K037",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 4.7,
   "pO2": 12.1,
   "HCO3": 18,
   "BE": -7,
   "sO2": 96,
   "Na": 135,
   "K": 6.1,
   "Cl": 107,
   "Ca": 1.3,
   "glukose": 8.8,
   "laktat": 1.1,
   "Hb": 7.6,
   "COHb": 1,
   "MetHb": 0.5,
   "AG": 10
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.67,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 18,0 + 8) / 7,5 = 4,67 kPa (± 0,3). Målt pCO₂ 4,7 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 135 − (107 + 18,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "RTA type 4 / hypoaldosteronisme",
    "Kaliumbesparende diuretika / ACE-hæmmer / NSAID (type 4-billede)",
    "Binyrebarkinsufficiens (Addison)",
    "Kronisk nyresygdom (tidligt: normal AG)",
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)"
   ],
   "faldgrube": "Normal-AG-acidose + hyperkaliæmi: tænk type 4/hypoaldosteronisme og medicinliste."
  }
 },
 {
  "id": "K038",
  "tag": "resp_acid_akut_paa_kron",
  "moenster": "Akut-på-kronisk respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.25,
   "pCO2": 9,
   "pO2": 6.2,
   "HCO3": 29.5,
   "BE": 2.7,
   "sO2": 74,
   "Na": 142,
   "K": 4.7,
   "Cl": 102,
   "Ca": 1.33,
   "glukose": 8.2,
   "laktat": 1.5,
   "Hb": 10.1,
   "COHb": 2.1,
   "MetHb": 0.4,
   "AG": 10.5
  },
  "back": {
   "primaer": "Akut-på-kronisk respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 33.7,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 33,7 mmol/l (± 2). Målt HCO₃⁻ 29,5 mmol/l: lavere end kronisk forventet → akut forværring oven i kronisk retention eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 10.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (102 + 29,5) = 10,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL-eksacerbation",
    "KOL + pneumoni",
    "OHS eller KOL + sovemedicin/opioid",
    "Pneumothorax (stor eller tryk)",
    "KOL med for meget ilt (CO₂-retention)"
   ],
   "faldgrube": "HCO₃⁻ ligger mellem akut og kronisk forventet: tænk akut forværring hos en kronisk retinerende."
  }
 },
 {
  "id": "K039",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.52,
   "pCO2": 7,
   "pO2": 9.6,
   "HCO3": 42,
   "BE": 18,
   "sO2": 96,
   "Na": 134,
   "K": 2.4,
   "Cl": 78,
   "Ca": 1.19,
   "glukose": 5,
   "laktat": 1.2,
   "Hb": 10.2,
   "COHb": 0.9,
   "MetHb": 0.8,
   "AG": 14,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "5",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 7.01,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (42,0 − 24)) / 7,5 = 7,01 kPa (± 0,7) 🔍. Målt pCO₂ 7,0 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 14,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 134 − (78 + 42,0) = 14,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Pylorusstenose / ventrikelretention",
    "Opkastninger",
    "Ventrikelsonde på sug",
    "Bulimi (skjulte opkastninger)",
    "Volumendepletering (kontraktionsalkalose)"
   ],
   "faldgrube": "Metabolisk alkalose vedligeholdes af volumen-, klorid- og kaliummangel – ret alle tre."
  }
 },
 {
  "id": "K040",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.25,
   "pCO2": 3.1,
   "pO2": 14,
   "HCO3": 10,
   "BE": -15.4,
   "sO2": 97,
   "Na": 134,
   "K": 4.6,
   "Cl": 97,
   "Ca": 1.31,
   "glukose": 9.8,
   "laktat": 1.4,
   "Hb": 9.7,
   "COHb": 0.9,
   "MetHb": 0.7,
   "AG": 27,
   "ekstra": [
    {
     "navn": "Ketoner (blod)",
     "vaerdi": "5,8",
     "enhed": "mmol/l",
     "ref": "< 0,6"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.07,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 10,0 + 8) / 7,5 = 3,07 kPa (± 0,3). Målt pCO₂ 3,1 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 27,
    "korrigeret": null,
    "delta": 1.07,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 134 − (97 + 10,0) = 27,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (27,0 − 12) / (24 − 10,0) = 1,07 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Euglykæmisk ketoacidose (SGLT2-hæmmer)",
    "Diabetisk ketoacidose (DKA)",
    "Alkoholisk ketoacidose",
    "Sultketose",
    "Salicylatforgiftning"
   ],
   "faldgrube": "Normal glukose udelukker ikke ketoacidose – mål ketoner."
  }
 },
 {
  "id": "K041",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.24,
   "pCO2": 3,
   "pO2": 13.4,
   "HCO3": 9.5,
   "BE": -16,
   "sO2": 96,
   "Na": 138,
   "K": 3.1,
   "Cl": 109,
   "Ca": 1.3,
   "glukose": 5.9,
   "laktat": 5,
   "Hb": 10,
   "COHb": 0.7,
   "MetHb": 0.8,
   "AG": 19.5
  },
  "back": {
   "primaer": "Metabolisk acidose: højt AG + normalt AG samtidig",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.97,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 9,5 + 8) / 7,5 = 2,97 kPa (± 0,3). Målt pCO₂ 3,0 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 19.5,
    "korrigeret": null,
    "delta": 0.52,
    "deltaTolkning": "lav",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (109 + 9,5) = 19,5 mmol/l (normal 8–12). Δ-ratio 🔍 = (19,5 − 12) / (24 − 9,5) = 0,52 → under 0,8: samtidig normal-AG-acidose."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diarré med hypovolæmi og laktat",
    "DKA under behandling med meget NaCl",
    "Nyresvigt: blandet høj-AG- og normal-AG-acidose",
    "Septisk shock efter stor NaCl-resuscitation",
    "RTA type 4 / hypoaldosteronisme"
   ],
   "faldgrube": "Δ-ratio < 0,8: HCO₃⁻ er faldet mere, end AG forklarer → samtidig normal-AG-acidose."
  }
 },
 {
  "id": "K042",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.18,
   "pCO2": 10.6,
   "pO2": 9.5,
   "HCO3": 29,
   "BE": 1.2,
   "sO2": 89,
   "Na": 142,
   "K": 4.3,
   "Cl": 104,
   "Ca": 1.31,
   "glukose": 5.6,
   "laktat": 1.3,
   "Hb": 9.5,
   "COHb": 0.7,
   "MetHb": 0.8,
   "AG": 9
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 28,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 28,0 mmol/l (± 2). Målt HCO₃⁻ 29,0 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (104 + 29,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Guillain-Barré / myasten krise (neuromuskulært svigt)",
    "Svær hypokaliæmi / hypofosfatæmi (respirationsmuskelsvaghed)",
    "Opioid-overdosis",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk",
    "ALS / anden kronisk neuromuskulær sygdom",
    "Thoraxtraume (flail chest, smertebetinget hypoventilation)"
   ],
   "faldgrube": "pO₂ skal vurderes i forhold til ilttilskuddet – «normalt» pO₂ på ilt er ikke normalt."
  }
 },
 {
  "id": "K043",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.3,
   "pCO2": 4.1,
   "pO2": 13,
   "HCO3": 15,
   "BE": -10.1,
   "sO2": 97,
   "Na": 140,
   "K": 3.5,
   "Cl": 113,
   "Ca": 1.26,
   "glukose": 9,
   "laktat": 1.1,
   "Hb": 8.7,
   "COHb": 1.3,
   "MetHb": 0.4,
   "AG": 12,
   "ekstra": [
    {
     "navn": "Ketoner (blod)",
     "vaerdi": "0,4",
     "enhed": "mmol/l",
     "ref": "< 0,6"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.07,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 15,0 + 8) / 7,5 = 4,07 kPa (± 0,3). Målt pCO₂ 4,1 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (113 + 15,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "DKA i behandlingsfasen (ketoner udskilt, klorid tilført)",
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)",
    "Diarré",
    "Kronisk nyresygdom (tidligt: normal AG)",
    "Proksimal renal tubulær acidose (type 2)"
   ],
   "faldgrube": "Hyperkloræmisk acidose efter NaCl er som regel forbigående; skift til balanceret væske."
  }
 },
 {
  "id": "K044",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.29,
   "pCO2": 3.9,
   "pO2": 13.2,
   "HCO3": 14,
   "BE": -11.2,
   "sO2": 97,
   "Na": 137,
   "K": 3.6,
   "Cl": 100,
   "Ca": 1.31,
   "glukose": 3.9,
   "laktat": 1.8,
   "Hb": 8,
   "COHb": 1,
   "MetHb": 0.6,
   "AG": 23,
   "ekstra": [
    {
     "navn": "Ketoner (blod)",
     "vaerdi": "4,5",
     "enhed": "mmol/l",
     "ref": "< 0,6"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.87,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 14,0 + 8) / 7,5 = 3,87 kPa (± 0,3). Målt pCO₂ 3,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 23,
    "korrigeret": null,
    "delta": 1.1,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (100 + 14,0) = 23,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (23,0 − 12) / (24 − 14,0) = 1,10 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Alkoholisk ketoacidose",
    "Sultketose",
    "Euglykæmisk ketoacidose (SGLT2-hæmmer)",
    "Thiaminmangel",
    "Pyroglutaminsyre (langvarig paracetamol hos svækket patient)"
   ],
   "faldgrube": "Normal glukose udelukker ikke ketoacidose – mål ketoner."
  }
 },
 {
  "id": "K045",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.59,
   "pCO2": 4.2,
   "pO2": 12.2,
   "HCO3": 30,
   "BE": 7.8,
   "sO2": 98,
   "Na": 139,
   "K": 3,
   "Cl": 97,
   "Ca": 1.16,
   "glukose": 4.2,
   "laktat": 1,
   "Hb": 7.5,
   "COHb": 1,
   "MetHb": 0.7,
   "AG": 12
  },
  "back": {
   "primaer": "Metabolisk alkalose + respiratorisk alkalose",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 5.89,
    "tolerance": 0.7,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (30,0 − 24)) / 7,5 = 5,89 kPa (± 0,7) 🔍. Målt pCO₂ 4,2 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (97 + 30,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Hyperemesis i graviditet (resp. + met. alkalose)",
    "Cirrose med diuretika (resp. + met. alkalose)",
    "Respiratorpatient med ventrikelsonde/diuretika",
    "Pneumoni/sepsis + opkastninger",
    "Angst / panikanfald (hyperventilation)"
   ],
   "faldgrube": "To alkaloser oveni hinanden giver svær alkalæmi med risiko for arytmi og kramper."
  }
 },
 {
  "id": "K046",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.29,
   "pCO2": 9.5,
   "pO2": 7.9,
   "HCO3": 34.1,
   "BE": 7.5,
   "sO2": 87,
   "Na": 142,
   "K": 4.4,
   "Cl": 98,
   "Ca": 1.27,
   "glukose": 6.2,
   "laktat": 1.1,
   "Hb": 10.5,
   "COHb": 2.2,
   "MetHb": 0.4,
   "AG": 9.9
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 35.1,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 35,1 mmol/l (± 2). Målt HCO₃⁻ 34,1 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (98 + 34,1) = 9,9 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Bronkiektasier / cystisk fibrose (sent stadium)",
    "Adipositas-hypoventilation (OHS)",
    "Kyfoskoliose / thoraxdeformitet",
    "ALS / anden kronisk neuromuskulær sygdom"
   ],
   "faldgrube": "Titrér ilt efter mål-saturation hos CO₂-retinerende; fjern ikke ilten brat."
  }
 },
 {
  "id": "K047",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.46,
   "pCO2": 4.2,
   "pO2": 9.6,
   "HCO3": 22.3,
   "BE": -1.1,
   "sO2": 95,
   "Na": 142,
   "K": 3.7,
   "Cl": 110,
   "Ca": 1.24,
   "glukose": 6.1,
   "laktat": 1.1,
   "Hb": 9.5,
   "COHb": 1.4,
   "MetHb": 1,
   "AG": 9.7
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 22.3,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 22,3 mmol/l (± 2). Målt HCO₃⁻ 22,3 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 9.7,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (110 + 22,3) = 9,7 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 14.7,
    "gradient": 5.1,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 4,2 × 1,25 = 14,7 kPa. A-a-gradient = 14,7 − 9,6 = 5,1 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Lungeemboli",
    "Pneumoni (hypoksi-drevet hyperventilation)",
    "Hjertesvigt med let lungestase",
    "Astmaanfald, tidlig fase",
    "Svær anæmi"
   ],
   "faldgrube": "Lungeemboli udelukkes ikke af gassen; brug klinisk score og billeddiagnostik."
  }
 },
 {
  "id": "K048",
  "tag": "resp_alk_kron",
  "moenster": "Kronisk respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.43,
   "pCO2": 4.1,
   "pO2": 8.9,
   "HCO3": 20.1,
   "BE": -3.6,
   "sO2": 94,
   "Na": 139,
   "K": 3.8,
   "Cl": 109,
   "Ca": 1.25,
   "glukose": 6.2,
   "laktat": 1.5,
   "Hb": 10.3,
   "COHb": 0.5,
   "MetHb": 0.9,
   "AG": 9.9
  },
  "back": {
   "primaer": "Kronisk respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_kron",
    "maalt": "HCO3",
    "forventet": 20.4,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ falder ca. 4 mmol/l pr. 1,33 kPa pCO₂ under 5,3 ⚖️ → forventet ≈ 20,4 mmol/l (± 2). Målt HCO₃⁻ 20,1 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (109 + 20,1) = 9,9 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 14.8,
    "gradient": 5.9,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 4,1 × 1,25 = 14,8 kPa. A-a-gradient = 14,8 − 8,9 = 5,9 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Interstitiel lungesygdom / lungefibrose",
    "Kronisk tromboembolisk lungesygdom",
    "Hjertesvigt med let lungestase",
    "Højre-venstre-shunt (medfødt hjertesygdom, hepatopulmonalt syndrom)",
    "Svær anæmi"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K049",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 5.9,
   "pO2": 11.6,
   "HCO3": 30,
   "BE": 5.8,
   "sO2": 97,
   "Na": 141,
   "K": 3.4,
   "Cl": 99,
   "Ca": 1.23,
   "glukose": 6.6,
   "laktat": 1.3,
   "Hb": 9.6,
   "COHb": 1.2,
   "MetHb": 0.8,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "15",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 5.89,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (30,0 − 24)) / 7,5 = 5,89 kPa (± 0,7) 🔍. Målt pCO₂ 5,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (99 + 30,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Volumendepletering (kontraktionsalkalose)",
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Opkastninger",
    "Cystisk fibrose (kloridtab i sved)",
    "Laksantiamisbrug"
   ],
   "faldgrube": "U-klorid < ca. 20 mmol/l 🔍 taler for kloridresponsiv alkalose (opkast, tidligere diuretika, volumenmangel)."
  }
 },
 {
  "id": "K050",
  "tag": "met_alk_cl_resistent",
  "moenster": "Metabolisk alkalose, kloridresistent",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.49,
   "pCO2": 6.5,
   "pO2": 10.2,
   "HCO3": 37,
   "BE": 12.9,
   "sO2": 96,
   "Na": 147,
   "K": 2.3,
   "Cl": 98,
   "Ca": 1.25,
   "glukose": 11.4,
   "laktat": 0.9,
   "Hb": 8.1,
   "COHb": 1.1,
   "MetHb": 0.6,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "38",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresistent",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.55,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (37,0 − 24)) / 7,5 = 6,55 kPa (± 0,7) 🔍. Målt pCO₂ 6,5 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 147 − (98 + 37,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Ektopisk ACTH-produktion",
    "Cushings syndrom / høj-dosis steroid",
    "Primær hyperaldosteronisme (Conn)",
    "Stort lakridsindtag",
    "Nyrearteriestenose / reninproducerende tilstand"
   ],
   "faldgrube": "Metabolisk alkalose vedligeholdes af volumen-, klorid- og kaliummangel – ret alle tre."
  }
 },
 {
  "id": "K051",
  "tag": "tripel",
  "moenster": "Tripel forstyrrelse",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.35,
   "pH": 7.22,
   "pCO2": 6.6,
   "pO2": 9.4,
   "HCO3": 20,
   "BE": -6.6,
   "sO2": 90,
   "Na": 139,
   "K": 3.8,
   "Cl": 91,
   "Ca": 1.31,
   "glukose": 8.9,
   "laktat": 8,
   "Hb": 9.9,
   "COHb": 2,
   "MetHb": 0.3,
   "AG": 28
  },
  "back": {
   "primaer": "Højt-AG-acidose + metabolisk alkalose + respiratorisk acidose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 5.07,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 20,0 + 8) / 7,5 = 5,07 kPa (± 0,3). Målt pCO₂ 6,6 kPa: højere end forventet → samtidig respiratorisk acidose."
   },
   "aniongap": {
    "ag": 28,
    "korrigeret": null,
    "delta": 4,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (91 + 20,0) = 28,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (28,0 − 12) / (24 − 20,0) = 4,00 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL + diuretika + sepsis/laktat",
    "Efter hjertestop hos patient med opkastninger/diuretika",
    "Uræmi + opkastninger + overhydrering/lungestase",
    "KOL-patient med sepsis (laktat oven i CO₂-retention)",
    "Opkastninger + opioid/sedativa (hypoventilation)"
   ],
   "faldgrube": "Δ-ratio > 2: HCO₃⁻ er højere, end AG-stigningen forklarer → samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
  }
 },
 {
  "id": "K052",
  "tag": "normal",
  "moenster": "Normal gas",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.4,
   "pCO2": 5.6,
   "pO2": 10.9,
   "HCO3": 25.5,
   "BE": 1,
   "sO2": 96,
   "Na": 141,
   "K": 4.3,
   "Cl": 105,
   "Ca": 1.27,
   "glukose": 5.5,
   "laktat": 1.5,
   "Hb": 9,
   "COHb": 0.5,
   "MetHb": 0.9,
   "AG": 10.5
  },
  "back": {
   "primaer": "Normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 10.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (105 + 25,5) = 10,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Normal syre-base-status",
    "Allerede behandlet tilstand (fx efter ilt, væske eller inhalation)",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Lungeemboli (kan have helt normal A-gas)",
    "To modsatrettede forstyrrelser, der udligner hinanden (tjek AG)"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K053",
  "tag": "hypoksaemi",
  "moenster": "Hypoksæmi (A-a-gradient)",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.41,
   "pCO2": 5.2,
   "pO2": 8.6,
   "HCO3": 24.5,
   "BE": 0.2,
   "sO2": 92,
   "Na": 139,
   "K": 4.3,
   "Cl": 105,
   "Ca": 1.23,
   "glukose": 7.9,
   "laktat": 1.7,
   "Hb": 9.3,
   "COHb": 1.9,
   "MetHb": 0.9,
   "AG": 9.5
  },
  "back": {
   "primaer": "Hypoksæmi på ilttilskud, normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 9.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (105 + 24,5) = 9,5 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 20.1,
    "gradient": 11.5,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,28 × 95 − 5,2 × 1,25 = 20,1 kPa. A-a-gradient = 20,1 − 8,6 = 11,5 kPa (FiO₂ er et skøn 🔍; gradienten er usikker på ilttilskud)."
   },
   "note": null,
   "diagnoser": [
    "KOL (ventilations-perfusions-mismatch)",
    "Svær pneumoni",
    "Lungeødem",
    "Stort pleuraekssudat",
    "Atelektase / slimprop",
    "Interstitiel lungesygdom / lungefibrose"
   ],
   "faldgrube": "pO₂ skal vurderes i forhold til ilttilskuddet – «normalt» pO₂ på ilt er ikke normalt."
  }
 },
 {
  "id": "K054",
  "tag": "co_methb",
  "moenster": "CO / methæmoglobin",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 4.6,
   "pO2": 13.5,
   "HCO3": 17.5,
   "BE": -7.5,
   "sO2": 61,
   "sO2type": "målt, CO-oximetri",
   "Na": 139,
   "K": 4.6,
   "Cl": 100,
   "Ca": 1.26,
   "glukose": 8.6,
   "laktat": 8,
   "Hb": 9,
   "COHb": 38,
   "MetHb": 0.7,
   "AG": 21.5,
   "ekstra": [
    {
     "navn": "SpO₂ (pulsoximeter)",
     "vaerdi": "98",
     "enhed": "%",
     "ref": ""
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose (laktat) med normalt pO₂ og højt COHb",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.57,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 17,5 + 8) / 7,5 = 4,57 kPa (± 0,3). Målt pCO₂ 4,6 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 21.5,
    "korrigeret": null,
    "delta": 1.46,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (100 + 17,5) = 21,5 mmol/l (normal 8–12). Δ-ratio 🔍 = (21,5 − 12) / (24 − 17,5) = 1,46 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Kulilteforgiftning (brand, defekt fyr, udstødning)",
    "Cyanid / brandrøg",
    "Kulilte ved grill/generator i lukket rum",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Kardiogent shock"
   ],
   "faldgrube": "Pulsoximeter og beregnet sO₂ er falsk normale ved CO – kun CO-oximetri (målt COHb) afslører det."
  }
 },
 {
  "id": "K055",
  "tag": "venoes",
  "moenster": "Venøs gas",
  "atypisk": false,
  "front": {
   "prove": "V",
   "fio2": 0.21,
   "pH": 7.19,
   "pCO2": 3.9,
   "pO2": 5.5,
   "HCO3": 11,
   "BE": -15.3,
   "sO2": 63,
   "Na": 135,
   "K": 5.3,
   "Cl": 98,
   "Ca": 1.3,
   "glukose": 24,
   "laktat": 1.7,
   "Hb": 10.1,
   "COHb": 1.1,
   "MetHb": 0.8,
   "AG": 26
  },
  "back": {
   "primaer": "V-gas: metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.27,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Regnet på A-estimat (pCO₂ − 0,6 kPa, pH + 0,05) 🔍. Winters: forventet pCO₂ ≈ (1,5 × 11,0 + 8) / 7,5 = 3,27 kPa (± 0,3). Estimeret pCO₂ 3,3 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 26,
    "korrigeret": null,
    "delta": 1.08,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 135 − (98 + 11,0) = 26,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (26,0 − 12) / (24 − 11,0) = 1,08 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diabetisk ketoacidose (DKA)",
    "Alkoholisk ketoacidose",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Uræmi / svær nyreinsufficiens",
    "Euglykæmisk ketoacidose (SGLT2-hæmmer)"
   ],
   "faldgrube": "V-gas kan bruges til pH, HCO₃⁻, laktat og kalium. pO₂ i V-gas kan ikke bruges."
  }
 },
 {
  "id": "K056",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 4.7,
   "pO2": 12.8,
   "HCO3": 18,
   "BE": -7,
   "sO2": 97,
   "Na": 140,
   "K": 4.2,
   "Cl": 103,
   "Ca": 1.3,
   "glukose": 7.4,
   "laktat": 6,
   "Hb": 9.1,
   "COHb": 0.5,
   "MetHb": 0.7,
   "AG": 19
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.67,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 18,0 + 8) / 7,5 = 4,67 kPa (± 0,3). Målt pCO₂ 4,7 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 19,
    "korrigeret": null,
    "delta": 1.17,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (103 + 18,0) = 19,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (19,0 − 12) / (24 − 18,0) = 1,17 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Efter krampeanfald (forbigående laktatstigning)",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Metformin-associeret laktatacidose",
    "Thiaminmangel",
    "Tarmiskæmi"
   ],
   "faldgrube": "Laktat kan være højt uden shock (metformin, β₂-agonist, leversvigt, thiaminmangel, kramper)."
  }
 },
 {
  "id": "K057",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.3,
   "pCO2": 6.9,
   "pO2": 7.4,
   "HCO3": 25.2,
   "BE": -0.6,
   "sO2": 85,
   "Na": 142,
   "K": 4.4,
   "Cl": 106,
   "Ca": 1.31,
   "glukose": 7.5,
   "laktat": 1.9,
   "Hb": 9.1,
   "COHb": 1.3,
   "MetHb": 0.9,
   "AG": 10.8
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 25.2,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 25,2 mmol/l (± 2). Målt HCO₃⁻ 25,2 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 10.8,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (106 + 25,2) = 10,8 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 11.3,
    "gradient": 3.9,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 6,9 × 1,25 = 11,3 kPa. A-a-gradient = 11,3 − 7,4 = 3,9 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Svær pneumoni",
    "Lungeødem",
    "Thoraxtraume (flail chest, smertebetinget hypoventilation)",
    "Pneumothorax (stor eller tryk)",
    "Livstruende astma (udtrætning)",
    "KOL-eksacerbation"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K058",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.36,
   "pCO2": 8.2,
   "pO2": 7.4,
   "HCO3": 34,
   "BE": 8.4,
   "sO2": 87,
   "Na": 137,
   "K": 3.2,
   "Cl": 92,
   "Ca": 1.25,
   "glukose": 5.5,
   "laktat": 0.7,
   "Hb": 9.4,
   "COHb": 1.2,
   "MetHb": 1,
   "AG": 11
  },
  "back": {
   "primaer": "Metabolisk alkalose + respiratorisk acidose",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.27,
    "tolerance": 0.7,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (34,0 − 24)) / 7,5 = 6,27 kPa (± 0,7) 🔍. Målt pCO₂ 8,2 kPa: højere end forventet → samtidig respiratorisk acidose."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (92 + 34,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Opkastninger + opioid/sedativa (hypoventilation)",
    "KOL med CO₂-retention + diuretika/steroid",
    "OHS + diuretika",
    "Posthyperkapnisk alkalose (KOL efter NIV/respirator)",
    "Svær hypokaliæmi / hypofosfatæmi (respirationsmuskelsvaghed)"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K059",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.25,
   "pCO2": 3.1,
   "pO2": 14.2,
   "HCO3": 10,
   "BE": -15.4,
   "sO2": 97,
   "Na": 137,
   "K": 2.9,
   "Cl": 116,
   "Ca": 1.28,
   "glukose": 5.7,
   "laktat": 1.5,
   "Hb": 10,
   "COHb": 1.2,
   "MetHb": 0.4,
   "AG": 11
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.07,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 10,0 + 8) / 7,5 = 3,07 kPa (± 0,3). Målt pCO₂ 3,1 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (116 + 10,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diarré",
    "Højt output fra ileostomi / tyndtarmsfistel",
    "Ureterosigmoideostomi / ileal conduit",
    "Pancreas- eller galdefistel/-dræn",
    "Laksantiamisbrug",
    "Distal renal tubulær acidose (type 1)"
   ],
   "faldgrube": "Ved normal-AG-acidose skelner urin-anion-gap mellem tarm (negativt) og nyre (positivt) 🔍."
  }
 },
 {
  "id": "K060",
  "tag": "resp_acid_akut_paa_kron",
  "moenster": "Akut-på-kronisk respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.4,
   "pH": 7.2,
   "pCO2": 11.5,
   "pO2": 13.5,
   "HCO3": 33,
   "BE": 5.2,
   "sO2": 96,
   "Na": 137,
   "K": 4.8,
   "Cl": 93,
   "Ca": 1.29,
   "glukose": 6.9,
   "laktat": 1,
   "Hb": 10.7,
   "COHb": 2.2,
   "MetHb": 0.5,
   "AG": 11
  },
  "back": {
   "primaer": "Akut-på-kronisk respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 40.3,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 40,3 mmol/l (± 2). Målt HCO₃⁻ 33,0 mmol/l: lavere end kronisk forventet → akut forværring oven i kronisk retention eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (93 + 33,0) = 11,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med for meget ilt (CO₂-retention)",
    "KOL-eksacerbation",
    "OHS eller KOL + sovemedicin/opioid",
    "KOL + pneumoni",
    "ALS / anden kronisk neuromuskulær sygdom"
   ],
   "faldgrube": "Titrér ilt efter mål-saturation hos CO₂-retinerende; fjern ikke ilten brat."
  }
 },
 {
  "id": "K061",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.35,
   "pH": 7.15,
   "pCO2": 8.5,
   "pO2": 9,
   "HCO3": 22,
   "BE": -5.7,
   "sO2": 86,
   "Na": 139,
   "K": 4.8,
   "Cl": 95,
   "Ca": 1.32,
   "glukose": 9.3,
   "laktat": 6,
   "Hb": 10.1,
   "COHb": 2.2,
   "MetHb": 0.7,
   "AG": 22
  },
  "back": {
   "primaer": "Respiratorisk acidose + metabolisk acidose (højt AG)",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 32.4,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 32,4 mmol/l (± 2). Målt HCO₃⁻ 22,0 mmol/l: lavere end kronisk forventet → akut forværring oven i kronisk retention eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 22,
    "korrigeret": null,
    "delta": 5,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (95 + 22,0) = 22,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (22,0 − 12) / (24 − 22,0) = 5,00 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": "HCO₃⁻ ser «normalt» ud, men burde være højt ved kronisk retention – den høje Δ-ratio afspejler det forudbestående høje HCO₃⁻.",
   "diagnoser": [
    "KOL-patient med sepsis (laktat oven i CO₂-retention)",
    "Kronisk CO₂-retention + akut laktatacidose",
    "Svært lungeødem: laktat + CO₂-retention",
    "Hjertestop / svært shock: laktat + hypoventilation",
    "Opioid-/sedativaforgiftning med aspiration eller shock"
   ],
   "faldgrube": "Kombineret respiratorisk og metabolisk acidose giver meget lav pH og er et kritisk fund."
  }
 },
 {
  "id": "K062",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.15,
   "pCO2": 2.3,
   "pO2": 14.9,
   "HCO3": 6,
   "BE": -20.5,
   "sO2": 96,
   "Na": 132,
   "K": 5.9,
   "Cl": 96,
   "Ca": 1.31,
   "glukose": 42,
   "laktat": 2.4,
   "Hb": 10.6,
   "COHb": 1.3,
   "MetHb": 0.7,
   "AG": 30
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.27,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 6,0 + 8) / 7,5 = 2,27 kPa (± 0,3). Målt pCO₂ 2,3 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 30,
    "korrigeret": null,
    "delta": 1,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 132 − (96 + 6,0) = 30,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (30,0 − 12) / (24 − 6,0) = 1,00 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Diabetisk ketoacidose (DKA)",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Alkoholisk ketoacidose",
    "Uræmi / svær nyreinsufficiens",
    "Salicylatforgiftning"
   ],
   "faldgrube": "Kalium er ofte højt ved acidose, men kroppen mangler kalium; det falder under behandling."
  }
 },
 {
  "id": "K063",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.35,
   "pCO2": 7.4,
   "pO2": 9,
   "HCO3": 30.1,
   "BE": 4.6,
   "sO2": 92,
   "Na": 140,
   "K": 4.2,
   "Cl": 101,
   "Ca": 1.28,
   "glukose": 6.6,
   "laktat": 1.4,
   "Hb": 8.8,
   "COHb": 1.3,
   "MetHb": 0.6,
   "AG": 8.9
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 29.5,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 29,5 mmol/l (± 2). Målt HCO₃⁻ 30,1 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 8.9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (101 + 30,1) = 8,9 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 10.7,
    "gradient": 1.7,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 7,4 × 1,25 = 10,7 kPa. A-a-gradient = 10,7 − 9,0 = 1,7 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": "Kronisk retention med næsten normal A-a-gradient peger væk fra lungeparenkymet: pumpen (muskler, thorax, respirationscenter) svigter.",
   "diagnoser": [
    "ALS / anden kronisk neuromuskulær sygdom",
    "Adipositas-hypoventilation (OHS)",
    "Kyfoskoliose / thoraxdeformitet",
    "KOL med kronisk CO₂-retention",
    "Søvnapnø med overlap til KOL"
   ],
   "faldgrube": "Normal A-a-gradient + højt pCO₂ = ren hypoventilation; lungerne fejler ikke nødvendigvis noget."
  }
 },
 {
  "id": "K064",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.58,
   "pCO2": 3,
   "pO2": 12.6,
   "HCO3": 21,
   "BE": -0.7,
   "sO2": 99,
   "Na": 140,
   "K": 3.6,
   "Cl": 107,
   "Ca": 1.17,
   "glukose": 7.6,
   "laktat": 2.4,
   "Hb": 8.2,
   "COHb": 0.8,
   "MetHb": 0.4,
   "AG": 12
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 20.5,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 20,5 mmol/l (± 2). Målt HCO₃⁻ 21,0 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (107 + 21,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Tidlig sepsis",
    "Lungeemboli",
    "Salicylatforgiftning, tidlig fase",
    "Leversvigt / cirrose",
    "Feber",
    "CNS-sygdom (apopleksi, meningitis, encefalitis)"
   ],
   "faldgrube": "Uforklaret respiratorisk alkalose kan være det første tegn på sepsis."
  }
 },
 {
  "id": "K065",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.3,
   "pH": 7.47,
   "pCO2": 7,
   "pO2": 12,
   "HCO3": 38,
   "BE": 13.6,
   "sO2": 98,
   "Na": 137,
   "K": 3,
   "Cl": 86,
   "Ca": 1.22,
   "glukose": 5.6,
   "laktat": 1.1,
   "Hb": 8.9,
   "COHb": 0.5,
   "MetHb": 0.3,
   "AG": 13,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "9",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.64,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (38,0 − 24)) / 7,5 = 6,64 kPa (± 0,7) 🔍. Målt pCO₂ 7,0 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 13,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (86 + 38,0) = 13,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Ventrikelsonde på sug",
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Opkastninger",
    "Volumendepletering (kontraktionsalkalose)",
    "Posthyperkapnisk alkalose (KOL efter NIV/respirator)"
   ],
   "faldgrube": "Metabolisk alkalose vedligeholdes af volumen-, klorid- og kaliummangel – ret alle tre."
  }
 },
 {
  "id": "K066",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.33,
   "pCO2": 4.9,
   "pO2": 12.5,
   "HCO3": 19,
   "BE": -6,
   "sO2": 97,
   "Na": 139,
   "K": 3.3,
   "Cl": 111,
   "Ca": 1.27,
   "glukose": 6.5,
   "laktat": 0.8,
   "Hb": 9,
   "COHb": 1.1,
   "MetHb": 0.6,
   "AG": 9
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.87,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 19,0 + 8) / 7,5 = 4,87 kPa (± 0,3). Målt pCO₂ 4,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (111 + 19,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Acetazolamid / topiramat",
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)",
    "Diarré",
    "Kronisk nyresygdom (tidligt: normal AG)",
    "Efter langvarig hyperventilation (posthypokapnisk)"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K067",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.21,
   "pCO2": 8.6,
   "pO2": 8,
   "HCO3": 25.7,
   "BE": -1.4,
   "sO2": 84,
   "Na": 141,
   "K": 4.5,
   "Cl": 106,
   "Ca": 1.31,
   "glukose": 6.3,
   "laktat": 1.3,
   "Hb": 7.1,
   "COHb": 0.7,
   "MetHb": 0.9,
   "AG": 9.3
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 26.5,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 26,5 mmol/l (± 2). Målt HCO₃⁻ 25,7 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 9.3,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (106 + 25,7) = 9,3 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 9.2,
    "gradient": 1.2,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 8,6 × 1,25 = 9,2 kPa. A-a-gradient = 9,2 − 8,0 = 1,2 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Postoperativ restsedation eller restrelaksering",
    "Opioid-overdosis",
    "Benzodiazepin-/sedativaforgiftning (ofte med alkohol)",
    "Postiktal fase / status epilepticus",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk"
   ],
   "faldgrube": "Normal A-a-gradient + højt pCO₂ = ren hypoventilation; lungerne fejler ikke nødvendigvis noget."
  }
 },
 {
  "id": "K068",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.41,
   "pCO2": 2.9,
   "pO2": 13,
   "HCO3": 13.5,
   "BE": -10,
   "sO2": 98,
   "Na": 135,
   "K": 3.5,
   "Cl": 100,
   "Ca": 1.25,
   "glukose": 3.6,
   "laktat": 7.5,
   "Hb": 6.6,
   "COHb": 1.1,
   "MetHb": 1,
   "AG": 21.5
  },
  "back": {
   "primaer": "Respiratorisk alkalose + metabolisk acidose (højt AG)",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 20.4,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 20,4 mmol/l (± 2). Målt HCO₃⁻ 13,5 mmol/l: lavere end forventet → kronisk komponent eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 21.5,
    "korrigeret": null,
    "delta": 0.9,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 135 − (100 + 13,5) = 21,5 mmol/l (normal 8–12). Δ-ratio 🔍 = (21,5 − 12) / (24 − 13,5) = 0,90 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Leversvigt: hyperventilation + laktat",
    "Sepsis: laktatacidose + respiratorisk alkalose",
    "Salicylatforgiftning (resp. alkalose + AG-acidose)",
    "Massiv lungeemboli med shock",
    "Metformin-associeret laktatacidose"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K069",
  "tag": "resp_alk_kron",
  "moenster": "Kronisk respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.46,
   "pCO2": 3.6,
   "pO2": 7.5,
   "HCO3": 18.9,
   "BE": -4.3,
   "sO2": 91,
   "Na": 140,
   "K": 3.9,
   "Cl": 112,
   "Ca": 1.22,
   "glukose": 5.3,
   "laktat": 1.4,
   "Hb": 10.6,
   "COHb": 0.6,
   "MetHb": 1,
   "AG": 9.1
  },
  "back": {
   "primaer": "Kronisk respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_kron",
    "maalt": "HCO3",
    "forventet": 18.9,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ falder ca. 4 mmol/l pr. 1,33 kPa pCO₂ under 5,3 ⚖️ → forventet ≈ 18,9 mmol/l (± 2). Målt HCO₃⁻ 18,9 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.1,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (112 + 18,9) = 9,1 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 15.5,
    "gradient": 8,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 3,6 × 1,25 = 15,5 kPa. A-a-gradient = 15,5 − 7,5 = 8,0 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Interstitiel lungesygdom / lungefibrose",
    "Højre-venstre-shunt (medfødt hjertesygdom, hepatopulmonalt syndrom)",
    "Kronisk tromboembolisk lungesygdom",
    "Leversvigt / cirrose",
    "Hjertesvigt med let lungestase"
   ],
   "faldgrube": "Hypoksæmi, der ikke retter sig på høj FiO₂, taler for shunt."
  }
 },
 {
  "id": "K070",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.26,
   "pCO2": 3.3,
   "pO2": 11.5,
   "HCO3": 11,
   "BE": -14.4,
   "sO2": 95,
   "Na": 140,
   "K": 4.6,
   "Cl": 109,
   "Ca": 1.33,
   "glukose": 9,
   "laktat": 5.5,
   "Hb": 6.3,
   "COHb": 1.4,
   "MetHb": 1,
   "AG": 20,
   "albumin": 20
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.27,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 11,0 + 8) / 7,5 = 3,27 kPa (± 0,3). Målt pCO₂ 3,3 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 20,
    "korrigeret": 25,
    "delta": 1,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (109 + 11,0) = 20,0 mmol/l (normal 8–12). Albuminkorrigeret 🔍: 20,0 + 0,25 × (40 − 20) = 25,0. Δ-ratio 🔍 = (25,0 − 12) / (24 − 11,0) = 1,00 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Tarmiskæmi",
    "Uræmi / svær nyreinsufficiens",
    "Pyroglutaminsyre (langvarig paracetamol hos svækket patient)",
    "Metformin-associeret laktatacidose"
   ],
   "faldgrube": "Lavt albumin skjuler et forhøjet anion gap – korrigér altid AG ved hypoalbuminæmi."
  }
 },
 {
  "id": "K071",
  "tag": "met_alk_cl_resistent",
  "moenster": "Metabolisk alkalose, kloridresistent",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.48,
   "pCO2": 6.4,
   "pO2": 10.6,
   "HCO3": 35,
   "BE": 10.9,
   "sO2": 97,
   "Na": 140,
   "K": 3.6,
   "Cl": 95,
   "Ca": 1.62,
   "glukose": 5.2,
   "laktat": 1.4,
   "Hb": 8.6,
   "COHb": 1.2,
   "MetHb": 0.4,
   "AG": 10,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "52",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresistent",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.36,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (35,0 − 24)) / 7,5 = 6,36 kPa (± 0,7) 🔍. Målt pCO₂ 6,4 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (95 + 35,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Mælk-alkali-syndrom (calcium + antacida)",
    "Alkali-indgift (bikarbonat, citrat ved massiv transfusion)",
    "Igangværende diuretikabehandling (U-Cl højt mens den virker)",
    "Cushings syndrom / høj-dosis steroid",
    "Primær hyperaldosteronisme (Conn)"
   ],
   "faldgrube": "U-klorid > ca. 20 mmol/l 🔍 taler for kloridresistent alkalose: mineralokortikoid-overskud, aktuel diuretika eller svær kaliummangel."
  }
 },
 {
  "id": "K072",
  "tag": "tripel",
  "moenster": "Tripel forstyrrelse",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 2.8,
   "pO2": 13.9,
   "HCO3": 14,
   "BE": -9.1,
   "sO2": 98,
   "Na": 141,
   "K": 3.2,
   "Cl": 93,
   "Ca": 1.23,
   "glukose": 5.2,
   "laktat": 2.5,
   "Hb": 8.9,
   "COHb": 1.2,
   "MetHb": 0.4,
   "AG": 34
  },
  "back": {
   "primaer": "Højt-AG-acidose + metabolisk alkalose + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.87,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 14,0 + 8) / 7,5 = 3,87 kPa (± 0,3). Målt pCO₂ 2,8 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 34,
    "korrigeret": null,
    "delta": 2.2,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (93 + 14,0) = 34,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (34,0 − 12) / (24 − 14,0) = 2,20 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Salicylatforgiftning med opkastninger",
    "Alkoholoverforbrug: ketoacidose + opkastninger + hyperventilation (abstinens/leversygdom)",
    "Leversvigt: laktat + hyperventilation + diuretika/opkastninger",
    "DKA + opkastninger + pneumoni/sepsis-hyperventilation",
    "Uræmi + opkastninger + overhydrering/lungestase"
   ],
   "faldgrube": "Normal pH med to tydeligt forskudte værdier er aldrig «normal gas» – det er en blandet forstyrrelse."
  }
 },
 {
  "id": "K073",
  "tag": "normal",
  "moenster": "Normal gas",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.4,
   "pCO2": 4.9,
   "pO2": 12.9,
   "HCO3": 22.6,
   "BE": -1.7,
   "sO2": 98,
   "Na": 140,
   "K": 4,
   "Cl": 106,
   "Ca": 1.24,
   "glukose": 5.5,
   "laktat": 1,
   "Hb": 8.5,
   "COHb": 0.5,
   "MetHb": 0.9,
   "AG": 11.4
  },
  "back": {
   "primaer": "Normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 11.4,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (106 + 22,6) = 11,4 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Normal syre-base-status",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Symptomer uden gasforandring (fx angst uden aktuel hyperventilation)",
    "Lungeemboli (kan have helt normal A-gas)",
    "CO-forgiftning (kræver COHb – pO₂ er normal)"
   ],
   "faldgrube": "Tjek anion gap, også når pH, pCO₂ og HCO₃⁻ er normale."
  }
 },
 {
  "id": "K074",
  "tag": "hypoksaemi",
  "moenster": "Hypoksæmi (A-a-gradient)",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.5,
   "pCO2": 3.8,
   "pO2": 6.4,
   "HCO3": 22,
   "BE": -0.9,
   "sO2": 87,
   "Na": 141,
   "K": 3.7,
   "Cl": 109,
   "Ca": 1.22,
   "glukose": 7.5,
   "laktat": 2,
   "Hb": 8.1,
   "COHb": 1.4,
   "MetHb": 0.5,
   "AG": 10
  },
  "back": {
   "primaer": "Hypoksæmi med forhøjet A-a-gradient + akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21.7,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,7 mmol/l (± 2). Målt HCO₃⁻ 22,0 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (109 + 22,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 15.2,
    "gradient": 8.8,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 3,8 × 1,25 = 15,2 kPa. A-a-gradient = 15,2 − 6,4 = 8,8 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Lungeemboli",
    "Svær pneumoni",
    "Viral pneumoni",
    "Lungeødem",
    "Astmaanfald",
    "Interstitiel lungesygdom / lungefibrose"
   ],
   "faldgrube": "Lungeemboli udelukkes ikke af gassen; brug klinisk score og billeddiagnostik."
  }
 },
 {
  "id": "K075",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.31,
   "pCO2": 4.3,
   "pO2": 12.9,
   "HCO3": 16,
   "BE": -9,
   "sO2": 97,
   "Na": 141,
   "K": 3.2,
   "Cl": 114,
   "Ca": 1.31,
   "glukose": 6.5,
   "laktat": 1,
   "Hb": 7.7,
   "COHb": 1.1,
   "MetHb": 0.7,
   "AG": 11,
   "albumin": 44
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.27,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 16,0 + 8) / 7,5 = 4,27 kPa (± 0,3). Målt pCO₂ 4,3 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 11,
    "korrigeret": 10,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (114 + 16,0) = 11,0 mmol/l (normal 8–12). Albuminkorrigeret 🔍: 11,0 + 0,25 × (40 − 44) = 10,0."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Pancreas- eller galdefistel/-dræn",
    "Højt output fra ileostomi / tyndtarmsfistel",
    "Diarré",
    "Proksimal renal tubulær acidose (type 2)",
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)"
   ],
   "faldgrube": "Ved normal-AG-acidose skelner urin-anion-gap mellem tarm (negativt) og nyre (positivt) 🔍."
  }
 },
 {
  "id": "K076",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.16,
   "pCO2": 6.4,
   "pO2": 8.8,
   "HCO3": 17,
   "BE": -10.2,
   "sO2": 85,
   "Na": 140,
   "K": 4.1,
   "Cl": 113,
   "Ca": 1.32,
   "glukose": 5.7,
   "laktat": 1.2,
   "Hb": 9.8,
   "COHb": 2.1,
   "MetHb": 0.9,
   "AG": 10
  },
  "back": {
   "primaer": "Metabolisk acidose (normalt AG) + respiratorisk acidose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.47,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 17,0 + 8) / 7,5 = 4,47 kPa (± 0,3). Målt pCO₂ 6,4 kPa: højere end forventet → samtidig respiratorisk acidose."
   },
   "aniongap": {
    "ag": 10,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (113 + 17,0) = 10,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL + diarré eller nyresvigt",
    "Diarré/RTA + sedativa eller udtrætning",
    "Nyresvigt + opioid-ophobning",
    "Svær hypokaliæmi / hypofosfatæmi (respirationsmuskelsvaghed)",
    "Distal renal tubulær acidose (type 1)"
   ],
   "faldgrube": "Kombineret respiratorisk og metabolisk acidose giver meget lav pH og er et kritisk fund."
  }
 },
 {
  "id": "K077",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.32,
   "pCO2": 8.2,
   "pO2": 7.6,
   "HCO3": 31.6,
   "BE": 5.6,
   "sO2": 86,
   "Na": 140,
   "K": 4.1,
   "Cl": 98,
   "Ca": 1.3,
   "glukose": 6,
   "laktat": 1,
   "Hb": 10,
   "COHb": 1.9,
   "MetHb": 0.8,
   "AG": 10.4
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 31.6,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 31,6 mmol/l (± 2). Målt HCO₃⁻ 31,6 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 10.4,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (98 + 31,6) = 10,4 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Adipositas-hypoventilation (OHS)",
    "Kyfoskoliose / thoraxdeformitet",
    "Bronkiektasier / cystisk fibrose (sent stadium)",
    "ALS / anden kronisk neuromuskulær sygdom"
   ],
   "faldgrube": "Lavt klorid er her nyrernes kompensation – ikke tegn på opkastninger."
  }
 },
 {
  "id": "K078",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.35,
   "pH": 7.5,
   "pCO2": 3.6,
   "pO2": 10.5,
   "HCO3": 20.8,
   "BE": -2,
   "sO2": 97,
   "Na": 137,
   "K": 3.6,
   "Cl": 106,
   "Ca": 1.24,
   "glukose": 7.8,
   "laktat": 1.5,
   "Hb": 7.9,
   "COHb": 0.7,
   "MetHb": 1,
   "AG": 10.2
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21.4,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,4 mmol/l (± 2). Målt HCO₃⁻ 20,8 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 10.2,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 137 − (106 + 20,8) = 10,2 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 28.8,
    "gradient": 18.3,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,35 × 95 − 3,6 × 1,25 = 28,8 kPa. A-a-gradient = 28,8 − 10,5 = 18,3 kPa (FiO₂ er et skøn 🔍; gradienten er usikker på ilttilskud)."
   },
   "note": null,
   "diagnoser": [
    "Pneumoni (hypoksi-drevet hyperventilation)",
    "ARDS",
    "Lungeemboli",
    "Hjertesvigt med let lungestase",
    "Tidlig sepsis"
   ],
   "faldgrube": "pO₂ skal vurderes i forhold til ilttilskuddet – «normalt» pO₂ på ilt er ikke normalt."
  }
 },
 {
  "id": "K079",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.23,
   "pCO2": 2.9,
   "pO2": 13.6,
   "HCO3": 9,
   "BE": -16.6,
   "sO2": 96,
   "Na": 143,
   "K": 5.5,
   "Cl": 100,
   "Ca": 1.12,
   "glukose": 6.8,
   "laktat": 15,
   "Hb": 7.2,
   "COHb": 0.6,
   "MetHb": 0.7,
   "AG": 34,
   "ekstra": [
    {
     "navn": "Kreatinin",
     "vaerdi": "420",
     "enhed": "µmol/l",
     "ref": "45–105"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.87,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 9,0 + 8) / 7,5 = 2,87 kPa (± 0,3). Målt pCO₂ 2,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 34,
    "korrigeret": null,
    "delta": 1.47,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 143 − (100 + 9,0) = 34,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (34,0 − 12) / (24 − 9,0) = 1,47 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Metformin-associeret laktatacidose",
    "Laktatacidose: sepsis / shock / hypoperfusion",
    "Tarmiskæmi",
    "Cyanid / brandrøg",
    "Thiaminmangel"
   ],
   "faldgrube": "Laktat kan være højt uden shock (metformin, β₂-agonist, leversvigt, thiaminmangel, kramper)."
  }
 },
 {
  "id": "K080",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.28,
   "pH": 7.5,
   "pCO2": 5.9,
   "pO2": 9.8,
   "HCO3": 34,
   "BE": 10.3,
   "sO2": 96,
   "Na": 139,
   "K": 3.3,
   "Cl": 93,
   "Ca": 1.2,
   "glukose": 6.3,
   "laktat": 1.2,
   "Hb": 10,
   "COHb": 2,
   "MetHb": 0.9,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "14",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.27,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (34,0 − 24)) / 7,5 = 6,27 kPa (± 0,7) 🔍. Målt pCO₂ 5,9 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (93 + 34,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Posthyperkapnisk alkalose (KOL efter NIV/respirator)",
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Ventrikelsonde på sug",
    "Opkastninger",
    "Volumendepletering (kontraktionsalkalose)"
   ],
   "faldgrube": "Efter hurtig korrektion af kronisk hyperkapni står det høje HCO₃⁻ tilbage, indtil nyrerne får klorid."
  }
 },
 {
  "id": "K081",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.6,
   "pH": 7.13,
   "pCO2": 12,
   "pO2": 22,
   "HCO3": 29.5,
   "BE": 1,
   "sO2": 99,
   "Na": 141,
   "K": 4.9,
   "Cl": 101,
   "Ca": 1.37,
   "glukose": 6.1,
   "laktat": 1.4,
   "Hb": 8.4,
   "COHb": 0.9,
   "MetHb": 0.8,
   "AG": 10.5
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 29,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 29,0 mmol/l (± 2). Målt HCO₃⁻ 29,5 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 10.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 141 − (101 + 29,5) = 10,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": "Usædvanligt højt pCO₂ med ukompenseret HCO₃⁻: helt akut ventilationssvigt.",
   "diagnoser": [
    "Opioid-overdosis",
    "Fremmedlegeme / øvre luftvejsobstruktion",
    "Livstruende astma (udtrætning)",
    "Guillain-Barré / myasten krise (neuromuskulært svigt)",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk",
    "Benzodiazepin-/sedativaforgiftning (ofte med alkohol)"
   ],
   "faldgrube": "pO₂ skal vurderes i forhold til ilttilskuddet – «normalt» pO₂ på ilt er ikke normalt."
  }
 },
 {
  "id": "K082",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.38,
   "pCO2": 5.2,
   "pO2": 12,
   "HCO3": 23,
   "BE": -1.6,
   "sO2": 97,
   "Na": 140,
   "K": 5,
   "Cl": 93,
   "Ca": 1.08,
   "glukose": 5,
   "laktat": 1.5,
   "Hb": 6.5,
   "COHb": 0.6,
   "MetHb": 0.4,
   "AG": 24
  },
  "back": {
   "primaer": "Skjult blanding: metabolisk acidose (højt AG) + metabolisk alkalose",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 24,
    "korrigeret": null,
    "delta": 12,
    "deltaTolkning": "hoej",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (93 + 23,0) = 24,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (24,0 − 12) / (24 − 23,0) = 12,00 → over 2: samtidig metabolisk alkalose eller forudbestående højt HCO₃⁻."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Uræmi med opkastninger eller diuretika",
    "DKA med mange opkastninger",
    "Alkoholisk ketoacidose med opkastninger",
    "Laktatacidose hos patient i diuretikabehandling",
    "Uræmi + opkastninger + overhydrering/lungestase"
   ],
   "faldgrube": "Normalt HCO₃⁻ med højt anion gap = skjult metabolisk acidose + alkalose. Regn altid AG ud."
  }
 },
 {
  "id": "K083",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.28,
   "pCO2": 3.7,
   "pO2": 12.3,
   "HCO3": 13,
   "BE": -12.2,
   "sO2": 96,
   "Na": 134,
   "K": 5.6,
   "Cl": 113,
   "Ca": 1.1,
   "glukose": 7.9,
   "laktat": 0.8,
   "Hb": 6.4,
   "COHb": 0.4,
   "MetHb": 0.3,
   "AG": 8,
   "ekstra": [
    {
     "navn": "Kreatinin",
     "vaerdi": "310",
     "enhed": "µmol/l",
     "ref": "45–105"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.67,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 13,0 + 8) / 7,5 = 3,67 kPa (± 0,3). Målt pCO₂ 3,7 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 8,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 134 − (113 + 13,0) = 8,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Kronisk nyresygdom (tidligt: normal AG)",
    "RTA type 4 / hypoaldosteronisme",
    "Kaliumbesparende diuretika / ACE-hæmmer / NSAID (type 4-billede)",
    "Binyrebarkinsufficiens (Addison)",
    "Diarré"
   ],
   "faldgrube": "Normal-AG-acidose + hyperkaliæmi: tænk type 4/hypoaldosteronisme og medicinliste."
  }
 },
 {
  "id": "K084",
  "tag": "co_methb",
  "moenster": "CO / methæmoglobin",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.4,
   "pH": 7.42,
   "pCO2": 4.9,
   "pO2": 24,
   "HCO3": 23.8,
   "BE": -0.3,
   "sO2": 99,
   "sO2type": "beregnet",
   "Na": 139,
   "K": 4,
   "Cl": 106,
   "Ca": 1.22,
   "glukose": 6.3,
   "laktat": 1.2,
   "Hb": 8.4,
   "COHb": 1.2,
   "MetHb": 24,
   "AG": 9.2,
   "ekstra": [
    {
     "navn": "SpO₂ (pulsoximeter)",
     "vaerdi": "85",
     "enhed": "%",
     "ref": ""
    }
   ]
  },
  "back": {
   "primaer": "Normal syre-base-status og højt pO₂ – men lav SpO₂: «saturationsgab»",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 9.2,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (106 + 23,8) = 9,2 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Methæmoglobinæmi efter lokalanæstetika (benzocain, prilocain)",
    "Dapson",
    "Nitritter / poppers",
    "Anilinfarvestoffer / nitrater i brøndvand (spædbørn)",
    "Medfødt methæmoglobinæmi (sjælden)"
   ],
   "faldgrube": "Ved methæmoglobin viser pulsoximetret typisk ca. 85 % uanset pO₂; blodet er chokoladebrunt."
  }
 },
 {
  "id": "K085",
  "tag": "resp_acid_akut_paa_kron",
  "moenster": "Akut-på-kronisk respiratorisk acidose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.24,
   "pH": 7.26,
   "pCO2": 8.4,
   "pO2": 7,
   "HCO3": 28.2,
   "BE": 1.6,
   "sO2": 81,
   "Na": 138,
   "K": 4.5,
   "Cl": 101,
   "Ca": 1.32,
   "glukose": 6.5,
   "laktat": 0.8,
   "Hb": 10,
   "COHb": 2.1,
   "MetHb": 0.3,
   "AG": 8.8
  },
  "back": {
   "primaer": "Akut-på-kronisk respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 32.2,
    "tolerance": 2,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 32,2 mmol/l (± 2). Målt HCO₃⁻ 28,2 mmol/l: lavere end kronisk forventet → akut forværring oven i kronisk retention eller samtidig metabolisk acidose."
   },
   "aniongap": {
    "ag": 8.8,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (101 + 28,2) = 8,8 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "OHS eller KOL + sovemedicin/opioid",
    "KOL-eksacerbation",
    "KOL + pneumoni",
    "ALS / anden kronisk neuromuskulær sygdom",
    "KOL med for meget ilt (CO₂-retention)"
   ],
   "faldgrube": "HCO₃⁻ ligger mellem akut og kronisk forventet: tænk akut forværring hos en kronisk retinerende."
  }
 },
 {
  "id": "K086",
  "tag": "venoes",
  "moenster": "Venøs gas",
  "atypisk": false,
  "front": {
   "prove": "V",
   "fio2": 0.21,
   "pH": 7.3,
   "pCO2": 8.8,
   "pO2": 4.6,
   "HCO3": 32,
   "BE": 5.7,
   "sO2": 59,
   "Na": 139,
   "K": 3.9,
   "Cl": 98,
   "Ca": 1.26,
   "glukose": 4.9,
   "laktat": 0.7,
   "Hb": 10.4,
   "COHb": 2.4,
   "MetHb": 0.8,
   "AG": 9
  },
  "back": {
   "primaer": "V-gas: forhøjet pCO₂ med højt HCO₃⁻ – sandsynlig kronisk respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 31.6,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Regnet på A-estimat (pCO₂ − 0,6 kPa, pH + 0,05) 🔍. Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 31,6 mmol/l (± 2). Estimeret HCO₃⁻ 32,0 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (98 + 32,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Adipositas-hypoventilation (OHS)",
    "KOL-eksacerbation",
    "ALS / anden kronisk neuromuskulær sygdom",
    "Kyfoskoliose / thoraxdeformitet"
   ],
   "faldgrube": "Normalt venøst pCO₂ taler stærkt imod hyperkapni 🔍; forhøjet venøst pCO₂ skal bekræftes med A-gas."
  }
 },
 {
  "id": "K087",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.28,
   "pCO2": 3.7,
   "pO2": 13.9,
   "HCO3": 13,
   "BE": -12.2,
   "sO2": 97,
   "Na": 139,
   "K": 4.8,
   "Cl": 101,
   "Ca": 1.02,
   "glukose": 5.4,
   "laktat": 1.5,
   "Hb": 9.2,
   "COHb": 0.8,
   "MetHb": 0.5,
   "AG": 25,
   "ekstra": [
    {
     "navn": "Osmolalt gap",
     "vaerdi": "38",
     "enhed": "mosm/kg",
     "ref": "< 10"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 3.67,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 13,0 + 8) / 7,5 = 3,67 kPa (± 0,3). Målt pCO₂ 3,7 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 25,
    "korrigeret": null,
    "delta": 1.18,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (101 + 13,0) = 25,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (25,0 − 12) / (24 − 13,0) = 1,18 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Ethylenglykolforgiftning",
    "Methanolforgiftning",
    "Alkoholisk ketoacidose",
    "Diabetisk ketoacidose (DKA)",
    "Uræmi / svær nyreinsufficiens"
   ],
   "faldgrube": "Højt AG uden forklaring i laktat, ketoner eller nyrefunktion: mål osmolalitet og beregn osmolalt gap."
  }
 },
 {
  "id": "K088",
  "tag": "resp_alk_kron",
  "moenster": "Kronisk respiratorisk alkalose",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.51,
   "pCO2": 3,
   "pO2": 13.8,
   "HCO3": 17.9,
   "BE": -4.5,
   "sO2": 99,
   "Na": 138,
   "K": 3.6,
   "Cl": 110,
   "Ca": 1.19,
   "glukose": 4.5,
   "laktat": 0.7,
   "Hb": 6.8,
   "COHb": 0.8,
   "MetHb": 1,
   "AG": 10.1
  },
  "back": {
   "primaer": "Kronisk respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_kron",
    "maalt": "HCO3",
    "forventet": 17.1,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ falder ca. 4 mmol/l pr. 1,33 kPa pCO₂ under 5,3 ⚖️ → forventet ≈ 17,1 mmol/l (± 2). Målt HCO₃⁻ 17,9 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 10.1,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (110 + 17,9) = 10,1 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Graviditet (fysiologisk, kronisk)",
    "Leversvigt / cirrose",
    "Svær anæmi",
    "Ophold i højden",
    "Salicylatforgiftning, tidlig fase",
    "CNS-sygdom (apopleksi, meningitis, encefalitis)"
   ],
   "faldgrube": "Lavt HCO₃⁻ med højt klorid ligner normal-AG-acidose – pH (alkalisk) afslører, at det er kompensation."
  }
 },
 {
  "id": "K089",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.3,
   "pH": 7.64,
   "pCO2": 3.4,
   "pO2": 14,
   "HCO3": 27,
   "BE": 5.7,
   "sO2": 99,
   "Na": 140,
   "K": 3.1,
   "Cl": 104,
   "Ca": 1.19,
   "glukose": 5.6,
   "laktat": 1.3,
   "Hb": 6.9,
   "COHb": 1,
   "MetHb": 0.6,
   "AG": 9
  },
  "back": {
   "primaer": "Respiratorisk alkalose + metabolisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21.1,
    "tolerance": 2,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,1 mmol/l (± 2). Målt HCO₃⁻ 27,0 mmol/l: højere end forventet → samtidig metabolisk alkalose."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (104 + 27,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Respiratorpatient med ventrikelsonde/diuretika",
    "Cirrose med diuretika (resp. + met. alkalose)",
    "Hyperemesis i graviditet (resp. + met. alkalose)",
    "Pneumoni/sepsis + opkastninger",
    "Alkali-indgift (bikarbonat, citrat ved massiv transfusion)"
   ],
   "faldgrube": "To alkaloser oveni hinanden giver svær alkalæmi med risiko for arytmi og kramper."
  }
 },
 {
  "id": "K090",
  "tag": "met_alk_cl_resistent",
  "moenster": "Metabolisk alkalose, kloridresistent",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.44,
   "pCO2": 5.8,
   "pO2": 12,
   "HCO3": 29.5,
   "BE": 5.3,
   "sO2": 97,
   "Na": 139,
   "K": 2.9,
   "Cl": 99,
   "Ca": 1.25,
   "glukose": 5.4,
   "laktat": 0.9,
   "Hb": 9.5,
   "COHb": 1,
   "MetHb": 0.7,
   "AG": 10.5,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "70",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresistent",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 5.85,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (29,5 − 24)) / 7,5 = 5,85 kPa (± 0,7) 🔍. Målt pCO₂ 5,8 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 10.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (99 + 29,5) = 10,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Bartter-/Gitelman-syndrom",
    "Svær kaliummangel",
    "Igangværende diuretikabehandling (U-Cl højt mens den virker)",
    "Stort lakridsindtag",
    "Primær hyperaldosteronisme (Conn)"
   ],
   "faldgrube": "U-klorid > ca. 20 mmol/l 🔍 taler for kloridresistent alkalose: mineralokortikoid-overskud, aktuel diuretika eller svær kaliummangel."
  }
 },
 {
  "id": "K091",
  "tag": "resp_acid_kron",
  "moenster": "Kronisk respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.24,
   "pH": 7.28,
   "pCO2": 10.4,
   "pO2": 7.2,
   "HCO3": 35.9,
   "BE": 9,
   "sO2": 83,
   "Na": 142,
   "K": 4.3,
   "Cl": 97,
   "Ca": 1.32,
   "glukose": 6.3,
   "laktat": 1.1,
   "Hb": 10.3,
   "COHb": 2.5,
   "MetHb": 0.9,
   "AG": 9.1
  },
  "back": {
   "primaer": "Kronisk (kompenseret) respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_kron",
    "maalt": "HCO3",
    "forventet": 37.4,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Kronisk: HCO₃⁻ stiger ca. 3,5 mmol/l pr. 1,33 kPa pCO₂ over 5,3 ⚖️ → forventet ≈ 37,4 mmol/l (± 2). Målt HCO₃⁻ 35,9 mmol/l: passende renal kompensation."
   },
   "aniongap": {
    "ag": 9.1,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (97 + 35,9) = 9,1 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "KOL med kronisk CO₂-retention",
    "Adipositas-hypoventilation (OHS)",
    "Kyfoskoliose / thoraxdeformitet",
    "ALS / anden kronisk neuromuskulær sygdom",
    "Bronkiektasier / cystisk fibrose (sent stadium)"
   ],
   "faldgrube": "Titrér ilt efter mål-saturation hos CO₂-retinerende; fjern ikke ilten brat."
  }
 },
 {
  "id": "K092",
  "tag": "tripel",
  "moenster": "Tripel forstyrrelse",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.39,
   "pCO2": 2,
   "pO2": 12,
   "HCO3": 9,
   "BE": -14.4,
   "sO2": 97,
   "Na": 136,
   "K": 4.8,
   "Cl": 108,
   "Ca": 1.28,
   "glukose": 7.7,
   "laktat": 4.5,
   "Hb": 6.6,
   "COHb": 1.1,
   "MetHb": 0.6,
   "AG": 19
  },
  "back": {
   "primaer": "Højt-AG-acidose + normal-AG-acidose + respiratorisk alkalose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 2.87,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "lav",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 9,0 + 8) / 7,5 = 2,87 kPa (± 0,3). Målt pCO₂ 2,0 kPa: lavere end forventet → samtidig respiratorisk alkalose."
   },
   "aniongap": {
    "ag": 19,
    "korrigeret": null,
    "delta": 0.47,
    "deltaTolkning": "lav",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (108 + 9,0) = 19,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (19,0 − 12) / (24 − 9,0) = 0,47 → under 0,8: samtidig normal-AG-acidose."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Sepsis med diarré og nyrepåvirkning",
    "Septisk shock efter stor NaCl-resuscitation",
    "Sepsis: laktatacidose + respiratorisk alkalose",
    "Diarré med hypovolæmi og laktat",
    "Nyresvigt: blandet høj-AG- og normal-AG-acidose"
   ],
   "faldgrube": "Δ-ratio < 0,8: HCO₃⁻ er faldet mere, end AG forklarer → samtidig normal-AG-acidose."
  }
 },
 {
  "id": "K093",
  "tag": "resp_acid_akut",
  "moenster": "Akut respiratorisk acidose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.27,
   "pCO2": 7.6,
   "pO2": 9,
   "HCO3": 26,
   "BE": -0.3,
   "sO2": 90,
   "Na": 138,
   "K": 4.5,
   "Cl": 103,
   "Ca": 1.27,
   "glukose": 7.2,
   "laktat": 1,
   "Hb": 8.7,
   "COHb": 1,
   "MetHb": 1,
   "AG": 9
  },
  "back": {
   "primaer": "Akut respiratorisk acidose",
   "kompensation": {
    "regel": "resp_acid_akut",
    "maalt": "HCO3",
    "forventet": 25.7,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ stiger ca. 1 mmol/l pr. 1,33 kPa pCO₂ over 5,3 → forventet ≈ 25,7 mmol/l (± 2). Målt HCO₃⁻ 26,0 mmol/l: passer med akut forløb (nyrerne har ikke nået at kompensere)."
   },
   "aniongap": {
    "ag": 9,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (103 + 26,0) = 9,0 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 10.5,
    "gradient": 1.5,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 7,6 × 1,25 = 10,5 kPa. A-a-gradient = 10,5 − 9,0 = 1,5 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Benzodiazepin-/sedativaforgiftning (ofte med alkohol)",
    "Postiktal fase / status epilepticus",
    "Opioid-overdosis",
    "Thoraxtraume (flail chest, smertebetinget hypoventilation)",
    "Svær hypokaliæmi / hypofosfatæmi (respirationsmuskelsvaghed)",
    "Hjernestammeapopleksi / forhøjet intrakranielt tryk"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K094",
  "tag": "resp_alk_akut",
  "moenster": "Akut respiratorisk alkalose",
  "atypisk": false,
  "front": {
   "prove": "A",
   "fio2": 0.3,
   "pH": 7.54,
   "pCO2": 3.4,
   "pO2": 16,
   "HCO3": 21.5,
   "BE": -0.8,
   "sO2": 99,
   "Na": 139,
   "K": 3.5,
   "Cl": 109,
   "Ca": 1.18,
   "glukose": 4.9,
   "laktat": 1.1,
   "Hb": 7,
   "COHb": 1.2,
   "MetHb": 0.8,
   "AG": 8.5
  },
  "back": {
   "primaer": "Akut respiratorisk alkalose",
   "kompensation": {
    "regel": "resp_alk_akut",
    "maalt": "HCO3",
    "forventet": 21.1,
    "tolerance": 2,
    "status": "adekvat",
    "retning": null,
    "tekst": "Akut: HCO₃⁻ falder ca. 2 mmol/l pr. 1,33 kPa pCO₂ under 5,3 → forventet ≈ 21,1 mmol/l (± 2). Målt HCO₃⁻ 21,5 mmol/l: passer med akut forløb."
   },
   "aniongap": {
    "ag": 8.5,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 139 − (109 + 21,5) = 8,5 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "For kraftig respiratorindstilling (iatrogen)",
    "Smerte",
    "CNS-sygdom (apopleksi, meningitis, encefalitis)",
    "Tidlig sepsis",
    "Angst / panikanfald (hyperventilation)"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K095",
  "tag": "normal",
  "moenster": "Normal gas",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.39,
   "pCO2": 5.5,
   "pO2": 10.4,
   "HCO3": 24.8,
   "BE": 0.2,
   "sO2": 95,
   "Na": 140,
   "K": 4,
   "Cl": 106,
   "Ca": 1.24,
   "glukose": 5.6,
   "laktat": 1.6,
   "Hb": 8.9,
   "COHb": 0.9,
   "MetHb": 0.5,
   "AG": 9.2
  },
  "back": {
   "primaer": "Normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 9.2,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (106 + 24,8) = 9,2 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 13.1,
    "gradient": 2.7,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 5,5 × 1,25 = 13,1 kPa. A-a-gradient = 13,1 − 10,4 = 2,7 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Normal syre-base-status",
    "Lungeemboli (kan have helt normal A-gas)",
    "Tidlig sygdom, før gassen ændrer sig (gentag ved forværring)",
    "Allerede behandlet tilstand (fx efter ilt, væske eller inhalation)",
    "To modsatrettede forstyrrelser, der udligner hinanden (tjek AG)"
   ],
   "faldgrube": "Normal gas udelukker hverken lungeemboli, CO-forgiftning eller tidlig sepsis."
  }
 },
 {
  "id": "K096",
  "tag": "hypoksaemi",
  "moenster": "Hypoksæmi (A-a-gradient)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.39,
   "pCO2": 5.4,
   "pO2": 9.2,
   "HCO3": 24.2,
   "BE": -0.3,
   "sO2": 93,
   "Na": 140,
   "K": 3.8,
   "Cl": 105,
   "Ca": 1.27,
   "glukose": 6.7,
   "laktat": 1.7,
   "Hb": 9.3,
   "COHb": 1.2,
   "MetHb": 0.8,
   "AG": 10.8
  },
  "back": {
   "primaer": "Let hypoksæmi med let forhøjet A-a-gradient, normal syre-base-status",
   "kompensation": {
    "regel": "ingen",
    "maalt": null,
    "forventet": null,
    "tolerance": null,
    "status": "adekvat",
    "retning": null,
    "tekst": "pH, pCO₂ og HCO₃⁻ ligger alle i referenceområdet – ingen kompensation at vurdere."
   },
   "aniongap": {
    "ag": 10.8,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (105 + 24,2) = 10,8 mmol/l (normal 8–12)."
   },
   "ilt": {
    "PAO2": 13.2,
    "gradient": 4,
    "tekst": "PAO₂ ≈ FiO₂ × 95 − pCO₂ × 1,25 = 0,21 × 95 − 5,4 × 1,25 = 13,2 kPa. A-a-gradient = 13,2 − 9,2 = 4,0 kPa (normalt ca. < 2–3 kPa på atmosfærisk luft, stiger med alderen 🔍)."
   },
   "note": null,
   "diagnoser": [
    "Atelektase / slimprop",
    "Hjertesvigt med let lungestase",
    "KOL (ventilations-perfusions-mismatch)",
    "Interstitiel lungesygdom / lungefibrose",
    "Lungeemboli",
    "Stort pleuraekssudat"
   ],
   "faldgrube": null
  }
 },
 {
  "id": "K097",
  "tag": "met_alk_cl_responsiv",
  "moenster": "Metabolisk alkalose, kloridresponsiv",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.46,
   "pCO2": 6.2,
   "pO2": 11.3,
   "HCO3": 33,
   "BE": 8.8,
   "sO2": 97,
   "Na": 133,
   "K": 2.7,
   "Cl": 88,
   "Ca": 1.22,
   "glukose": 6,
   "laktat": 1,
   "Hb": 8.3,
   "COHb": 0.7,
   "MetHb": 0.9,
   "AG": 12,
   "ekstra": [
    {
     "navn": "U-klorid",
     "vaerdi": "6",
     "enhed": "mmol/l",
     "ref": "🔍 skel ca. 20"
    }
   ]
  },
  "back": {
   "primaer": "Metabolisk alkalose, kloridresponsiv",
   "kompensation": {
    "regel": "met_alk",
    "maalt": "pCO2",
    "forventet": 6.17,
    "tolerance": 0.7,
    "status": "adekvat",
    "retning": null,
    "tekst": "Forventet pCO₂ ≈ (40 + 0,7 × (33,0 − 24)) / 7,5 = 6,17 kPa (± 0,7) 🔍. Målt pCO₂ 6,2 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 12,
    "korrigeret": null,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 133 − (88 + 33,0) = 12,0 mmol/l (normal 8–12)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Bulimi (skjulte opkastninger)",
    "Laksantiamisbrug",
    "Opkastninger",
    "Villøst adenom / kloridtabende diarré (sjælden)",
    "Loop- eller thiaziddiuretika (efter ophør: lavt U-Cl)",
    "Cystisk fibrose (kloridtab i sved)"
   ],
   "faldgrube": "U-klorid < ca. 20 mmol/l 🔍 taler for kloridresponsiv alkalose (opkast, tidligere diuretika, volumenmangel)."
  }
 },
 {
  "id": "K098",
  "tag": "met_acid_normal_ag",
  "moenster": "Metabolisk acidose, normalt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.31,
   "pCO2": 4.4,
   "pO2": 11.2,
   "HCO3": 16.5,
   "BE": -8.6,
   "sO2": 95,
   "Na": 140,
   "K": 3.7,
   "Cl": 119,
   "Ca": 1.31,
   "glukose": 5.8,
   "laktat": 1.2,
   "Hb": 6.5,
   "COHb": 0.8,
   "MetHb": 1,
   "AG": 4.5,
   "albumin": 18
  },
  "back": {
   "primaer": "Metabolisk acidose med normalt anion gap (hyperkloræmisk)",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.37,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 16,5 + 8) / 7,5 = 4,37 kPa (± 0,3). Målt pCO₂ 4,4 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 4.5,
    "korrigeret": 10,
    "delta": null,
    "deltaTolkning": null,
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 140 − (119 + 16,5) = 4,5 mmol/l (normal 8–12). Albuminkorrigeret 🔍: 4,5 + 0,25 × (40 − 18) = 10,0."
   },
   "ilt": null,
   "note": "Lavt målt AG skyldes lavt albumin; korrigeret AG er normalt, så acidosen er hyperkloræmisk.",
   "diagnoser": [
    "Store mængder isotonisk NaCl (hyperkloræmisk acidose)",
    "Diarré",
    "Kronisk nyresygdom (tidligt: normal AG)",
    "Højt output fra ileostomi / tyndtarmsfistel",
    "Pancreas- eller galdefistel/-dræn"
   ],
   "faldgrube": "Lavt albumin skjuler et forhøjet anion gap – korrigér altid AG ved hypoalbuminæmi."
  }
 },
 {
  "id": "K099",
  "tag": "met_acid_hoej_ag",
  "moenster": "Metabolisk acidose, højt AG",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.21,
   "pH": 7.31,
   "pCO2": 4.3,
   "pO2": 12.2,
   "HCO3": 16,
   "BE": -9,
   "sO2": 96,
   "Na": 136,
   "K": 4.1,
   "Cl": 99,
   "Ca": 1.31,
   "glukose": 6.5,
   "laktat": 3,
   "Hb": 6.7,
   "COHb": 0.9,
   "MetHb": 0.4,
   "AG": 21
  },
  "back": {
   "primaer": "Metabolisk acidose med højt anion gap",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.27,
    "tolerance": 0.3,
    "status": "adekvat",
    "retning": null,
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 16,0 + 8) / 7,5 = 4,27 kPa (± 0,3). Målt pCO₂ 4,3 kPa: passende respiratorisk kompensation."
   },
   "aniongap": {
    "ag": 21,
    "korrigeret": null,
    "delta": 1.13,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 136 − (99 + 16,0) = 21,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (21,0 − 12) / (24 − 16,0) = 1,13 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Pyroglutaminsyre (langvarig paracetamol hos svækket patient)",
    "Uræmi / svær nyreinsufficiens",
    "Rhabdomyolyse",
    "Sultketose",
    "D-laktatacidose (korttarm)",
    "Salicylatforgiftning"
   ],
   "faldgrube": "Højt AG uden forklaring i laktat, ketoner eller nyrefunktion: mål osmolalitet og beregn osmolalt gap."
  }
 },
 {
  "id": "K100",
  "tag": "blandet",
  "moenster": "Blandet forstyrrelse (to processer)",
  "atypisk": true,
  "front": {
   "prove": "A",
   "fio2": 0.4,
   "pH": 7.24,
   "pCO2": 6,
   "pO2": 11,
   "HCO3": 19,
   "BE": -7.2,
   "sO2": 94,
   "Na": 138,
   "K": 3.2,
   "Cl": 101,
   "Ca": 1.3,
   "glukose": 10.2,
   "laktat": 5.2,
   "Hb": 9,
   "COHb": 1.1,
   "MetHb": 0.5,
   "AG": 18
  },
  "back": {
   "primaer": "Metabolisk acidose (laktat) + respiratorisk acidose",
   "kompensation": {
    "regel": "winters",
    "maalt": "pCO2",
    "forventet": 4.87,
    "tolerance": 0.3,
    "status": "afviger",
    "retning": "hoej",
    "tekst": "Winters: forventet pCO₂ ≈ (1,5 × 19,0 + 8) / 7,5 = 4,87 kPa (± 0,3). Målt pCO₂ 6,0 kPa: højere end forventet → samtidig respiratorisk acidose."
   },
   "aniongap": {
    "ag": 18,
    "korrigeret": null,
    "delta": 1.2,
    "deltaTolkning": "ren",
    "tekst": "AG = Na⁺ − (Cl⁻ + HCO₃⁻) = 138 − (101 + 19,0) = 18,0 mmol/l (normal 8–12). Δ-ratio 🔍 = (18,0 − 12) / (24 − 19,0) = 1,20 → ren høj-AG-acidose (0,8–2)."
   },
   "ilt": null,
   "note": null,
   "diagnoser": [
    "Svær astma: udtrætning + laktat (β₂-agonist)",
    "Svært lungeødem: laktat + CO₂-retention",
    "KOL-patient med sepsis (laktat oven i CO₂-retention)",
    "Opioid-/sedativaforgiftning med aspiration eller shock",
    "Postiktal fase / status epilepticus"
   ],
   "faldgrube": "Normalt eller stigende pCO₂ ved astma er et faresignal (udtrætning), ikke et godt tegn."
  }
 }
];
