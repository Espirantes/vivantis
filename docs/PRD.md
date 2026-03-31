# PRD: Vivantis – Tisk štítků podle váhy

## 1. Executive Summary

**Problem Statement**: Sklad potřebuje rychle tisknout štítky na palety s rozlišením podle váhy. Aktuálně neexistuje jednoduchý nástroj, který by na základě zadané váhy automaticky vygeneroval správný typ štítku.

**Proposed Solution**: Jednoduchá webová aplikace (SPA), kde uživatel naskenuje/zadá číslo palety, zadá váhu a jedním kliknutím vytiskne odpovídající štítek — buď přímo na Zebra tiskárnu (ZPL, 300 dpi), nebo stáhne jako PDF.

**Success Criteria**:
- Od zadání váhy po tisk/stažení štítku < 3 kliknutí
- 100% správná klasifikace štítku (≤15 kg = standardní, >15 kg = těžká paleta s výstrahou)
- Funguje na Zebra tiskárně i jako PDF fallback
- Rozměr štítku: 100×150 mm

---

## 2. User Experience & Functionality

### User Personas

| Persona | Popis | Kontext |
|---------|-------|---------|
| **Skladník** | Pracuje u balicí linky, skenuje palety, tiskne štítky. Potřebuje rychlost a jednoduchost. | Zebra tiskárna připojená lokálně |
| **Admin** | Spravuje proces z kanceláře, občas potřebuje vytisknout štítek bez Zebry. | PC bez Zebry → PDF download |

### User Stories

**US-1: Tisk štítku pro standardní paletu (≤15 kg)**
> Jako skladník chci naskenovat číslo palety a zadat váhu, aby se mi vytiskl štítek se správnými údaji.

Acceptance Criteria:
- Uživatel zadá číslo palety (scan nebo ručně)
- Uživatel zadá váhu v kg
- Pokud váha ≤ 15 kg → vygeneruje se standardní štítek
- Štítek obsahuje: logo Vivantis, číslo palety, váha
- Formát: 100×150 mm, ZPL 300 dpi

**US-2: Tisk štítku pro těžkou paletu (>15 kg)**
> Jako skladník chci, aby se u těžkých palet automaticky zobrazila výstražná ikona na štítku.

Acceptance Criteria:
- Pokud váha > 15 kg → štítek obsahuje navíc výstražnou ikonu (⚠ těžká paleta)
- Vizuálně odlišený od standardního štítku
- Ostatní údaje stejné (logo, číslo palety, váha)

**US-3: PDF fallback**
> Jako admin chci mít možnost stáhnout štítek jako PDF, když nemám připojenou Zebra tiskárnu.

Acceptance Criteria:
- Tlačítko "Stáhnout PDF" vedle tlačítka "Tisknout"
- PDF obsahuje stejný layout jako ZPL štítek
- Rozměr PDF stránky = 100×150 mm

**US-4: Zebra tisk**
> Jako skladník chci tisknout přímo na Zebra tiskárnu z prohlížeče.

Acceptance Criteria:
- Integrace přes Zebra Browser Print (lokální agent)
- Odeslání ZPL přímo na tiskárnu
- Jasná chybová hláška pokud Zebra není dostupná (s nabídkou PDF fallbacku)

### Non-Goals
- ❌ Historie tisku / logy
- ❌ Uživatelské účty / autentizace
- ❌ Dávkový tisk
- ❌ Offline podpora
- ❌ Backend / databáze

---

## 3. Technical Specifications

### Architecture Overview

```
┌─────────────────────────────────────┐
│          Browser (SPA)              │
│                                     │
│  ┌───────────┐   ┌──────────────┐  │
│  │  Formulář │──▶│ ZPL Generátor│──┼──▶ Zebra Browser Print → Tiskárna
│  │  (paleta, │   │              │  │
│  │   váha)   │   │  ≤15kg: std  │  │
│  └───────────┘   │  >15kg: warn │  │
│                  └──────┬───────┘  │
│                         │          │
│                  ┌──────▼───────┐  │
│                  │ PDF Generátor│──┼──▶ Download .pdf
│                  └──────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

### Stack
- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS v4
- **ZPL**: Ruční generování ZPL stringů (žádná knihovna)
- **PDF**: Knihovna pro generování PDF (např. jsPDF nebo @react-pdf/renderer)
- **Zebra tisk**: Zebra Browser Print JS SDK
- **Deploy**: Vercel (auto-deploy z GitHub)

### Štítek — layout (100×150 mm, 300 dpi = 1181×1772 dots)

```
┌──────────────────────────┐
│                          │
│      [LOGO VIVANTIS]     │
│                          │
│ ─────────────────────── │
│                          │
│   Paleta: 2025-03-1234   │
│                          │
│   Váha: 12.5 kg          │
│                          │
│                          │
│   (⚠ TĚŽKÁ PALETA)      │  ← pouze >15 kg
│                          │
└──────────────────────────┘
```

### Integration Points
- **Zebra Browser Print**: Lokální agent na `https://localhost:9101`, JS SDK komunikuje přes WebSocket
- **Žádné API / DB** — vše client-side

### Security & Privacy
- Žádná citlivá data (čísla palet nejsou PII)
- Žádná persistence dat
- HTTPS přes Vercel

---

## 4. Risks & Roadmap

### MVP (teď)
- [x] Projekt setup (Vite + React + Tailwind)
- [ ] Formulář: číslo palety + váha
- [ ] ZPL generátor (2 varianty štítku)
- [ ] Zebra Browser Print integrace
- [ ] PDF fallback
- [ ] Logo Vivantis na štítku
- [ ] Deploy na Vercel

### v1.1 (budoucnost, pokud bude potřeba)
- Dávkový tisk
- Historie tisku
- Konfigurovatelný práh váhy (nyní hardcoded 15 kg)

### Technical Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Zebra Browser Print agent není nainstalovaný | Nelze tisknout | PDF fallback + jasná instrukce pro instalaci |
| Logo v ZPL | ZPL vyžaduje logo jako GRF bitmap | Předkonvertovat logo do ZPL formátu |
| PDF layout musí odpovídat ZPL | Vizuální nekonzistence | Sdílená layout logika, testování obou výstupů |
