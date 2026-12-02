# Chairside — Dental Clinical Quick Reference

**Chairside** (*راهنمای کنار یونیت*) is an offline-first, bilingual (**Persian RTL** / **English LTR**) dental reference and chairside checklist Progressive Web App (PWA) designed for dentists, dental students, and clinical assistants.

Developed and maintained by **[Reza-Mokhtari-Hub](https://github.com/Reza-Mokhtari-Hub)**, the application runs entirely client-side with IndexedDB persistence and Workbox precaching so clinical workflows, checklists, materials references, and calculators remain fast and reliable even without clinic internet access.

---

## Overview

In fast-moving clinical settings, dental teams often switch between textbooks, chairside notes, and clinic protocols for procedural steps, material handling, local anesthetic dose caps, and medical emergency readiness. Chairside organizes structured, bilingual reference modules into a single installable web application with strict separation between clinical data, validation rules, and UI rendering.

> **Educational & Clinical Scope:** Chairside is an educational reference and organizational tool—not a certified medical device. All built-in seed guides ship with `reviewStatus: 'needs-clinical-review'` until verified locally by a clinician against manufacturer Instructions for Use (IFU) and institutional clinic policies. Never store identifiable patient health information (PHI/PII) in local notes or checklists.

---

## Key Features

### 1. 12 Dental Specialties & 107 Structured Guides
Complete bilingual coverage across 12 clinical disciplines and 107 subcategories (`CLINICAL_GUIDES`):

| Specialty | Subcategories & Guides | Scope Highlights |
| --- | :---: | --- |
| **Endodontics** | 12 | Rubber dam isolation, access, working length, shaping, NaOCl/EDTA irrigation, obturation, retreatment, flare-up triage |
| **Restorative Dentistry** | 11 | Class I–IV composites, deep proximal boxes, matrix systems, dentin adhesives, resin cements, finishing & polishing |
| **Prosthodontics** | 11 | Crown & bridge preparations, gingival retraction, elastomeric impressions, provisionalization, occlusion & cementation |
| **Dental Materials** | 11 | GIC/RMGIC, zinc phosphate, ZnOE/IRM, MTA/bioceramics, composite viscosity, curing lights, disinfectants |
| **Oral Surgery** | 10 | Simple & surgical extractions, flap design, suturing, socket bleeding/hemostasis, dry socket, post-op safety |
| **Infection Control** | 9 | Operatory turnover, DUWL flushing & monitoring, ultrasonic cleaning, sterilization cycles, sharps/exposure response |
| **Pediatric Dentistry** | 8 | Behavior guidance, Hall/SSC crowns, pulpotomy/pulpectomy, SDF & fluoride varnish, pit-and-fissure sealants |
| **Periodontics** | 7 | 6-point probing & 2017 classification charting, ultrasonic/hand SRP, maintenance intervals, peri-implant considerations |
| **Orthodontics** | 7 | Malocclusion screening, bracket bonding, archwire sequencing, debonding, urgent wire/bracket poke management |
| **Oral Radiology** | 7 | Paralleling PA, horizontal/vertical bitewings, OPG/ceph limits, CBCT justification, ALARA/ALADA & 2026 shielding |
| **Dental Anesthesia** | 7 | IANB, Gow-Gates/Akinosi, infiltration, needle gauge/length, max mg dosing safety, hot-tooth protocols |
| **General Dentistry & Emergencies** | 7 | Comprehensive intake & OPMD screening, ASA classification, SOAP charting, PARQ consent, chairside emergencies |

### 2. Multi-Section Interactive Checklists & Session Mode
- Guides follow structured blueprints (`procedure`, `material`, `instrument`, `equipment`, `emergency`, `anatomy`) with applicable domains and section checklists.
- Track live progress per section and guide, reset individual sections, switch into **Compact Chairside Mode**, or start timed **Checklist Sessions** with completed-session history.
- Build and edit **Custom Checklists** (`ChecklistBuilderModal`) or customize individual step labels locally on-device.

### 3. Dental Materials & Instruments Library
- Cross-referenced catalog (`src/data/materialsAndInstruments.ts`) linking guides directly to relevant instruments (e.g., UNC-15 probes, front-surface mirrors, sectional rings) and consumables with clinical usage notes and sterilization classifications.

### 4. Chairside Quick Utilities
- **Max Local Anesthetic Dose Calculator** (`calculateMaxAnestheticDose`): Computes weight-based safety ceilings and cartridge limits for 2% Lidocaine (w/ epinephrine), 4% Articaine (w/ epinephrine), and 3% Mepivacaine (plain).
- **Clinical Timers & Stopwatch** (`TimersView`): Concurrent countdown timers and stopwatch with optional Web Audio alerts (`soundNotifier.ts`).
- **Quick Reference Cards** (`QuickReferenceCardsView`): Filterable cards for FDI tooth notation, tooth surfaces, anatomical landmarks, and clinical abbreviations.
- **Personal Workspace & Backups** (`WorkspaceView`, `SettingsView`): Pinned guides, favorites, personal clinical notes, printable/PDF guide summary export (`exportService.ts`), and versioned JSON backup export/import (`v1`–`v4` migration + key sanitization).

### 5. Offline-First Bilingual UX
- Instant switching between **Persian (`fa`, RTL, `Vazirmatn`)** and **English (`en`, LTR, `Plus Jakarta Sans`)** with bundled self-hosted `@fontsource` fonts (no external CDN dependencies).
- Light and dark themes with adjustable text scaling (`sm`, `md`, `lg`).
- Service worker precaching via `vite-plugin-pwa` (Workbox) and `public/offline.html` fallback.

---

## Evidence Architecture & Content Validation

Every guide is validated programmatically via `src/utils/contentValidation.ts` and `src/utils/clinicalLogic.test.ts`:

- **15-Domain Completeness Model**: Evaluates `overview`, `purpose`, `indications`, `contraindicationsOrLimitations`, `patientAssessment`, `requiredInstruments`, `requiredMaterials`, `equipmentPreparation`, `procedureOrWorkflow`, `qualityControl`, `commonErrors`, `troubleshooting`, `safetyConsiderations`, `documentation`, and `references`.
- **Template-Aware N/A Boundaries**: Standalone `material`, `instrument`, and `infection-control` guides mark `patientAssessment` as not applicable; `anatomy` guides mark `requiredInstruments`, `requiredMaterials`, and `equipmentPreparation` as not applicable.
- **Atomic Claim-Level Evidence Registers**: All 12 specialties include dedicated `claimRegister.ts` files totaling **617 atomic claim records**, binding statements strictly to verified bibliographic records (`CLAIM-SUPPORTED`, `SOURCE-RECORD-VERIFIED`, `TEXTBOOK-TOPIC-LEVEL`) or explicitly flagging `MANUFACTURER-IFU-REQUIRED` / `LOCAL-PROTOCOL-REQUIRED` when brand IFUs or local clinic policies govern exact parameters.
- **Safety Locks**: Automated tests verify that all 107 guides and checklist items stay at `needs-clinical-review`, omit unverified hardcoded autoclave temperatures/times or emergency resuscitation dosages, and preserve clean bilingual normalization (`fa`/`en`) without broken cross-references.

---

## Tech Stack

- **Framework**: React 19, TypeScript
- **Build & PWA**: Vite 8, `vite-plugin-pwa` (Workbox)
- **Styling & Icons**: Tailwind CSS v4 (`@tailwindcss/vite`), `lucide-react`
- **Typography**: `@fontsource/vazirmatn` (Persian RTL), `@fontsource/plus-jakarta-sans` (English LTR)
- **Persistence**: IndexedDB (`src/utils/indexedDb.ts`) with `localStorage` fallback (`src/utils/storage.ts`)
- **Testing**: Node.js built-in test runner (`node:test`) executed via `tsx`

---

## Project Structure

```text
.
├── public/                     # App icons, PWA icons, and offline fallback page
├── src/
│   ├── components/
│   │   ├── common/             # Header, Sidebar, GuideCard, ChecklistItemRow, Toast, PWA install prompt
│   │   └── views/              # Dashboard, Specialty, GuideDetail, Checklists, Materials, Instruments, Timers, QuickCards, Workspace, Notes, Settings, AboutLegal
│   ├── data/
│   │   ├── guides/             # Modular specialty guides (part1..3) & claimRegister.ts for all 12 specialties + factory.ts
│   │   ├── materialsAndInstruments.ts
│   │   ├── quickReferenceCards.ts
│   │   ├── sources.ts          # Verified clinical textbooks, guidelines & organization source registry
│   │   ├── specialties.ts
│   │   ├── subcategories.ts
│   │   └── templates.ts        # Guide blueprint schemas & domain applicability rules
│   ├── hooks/                  # IndexedDB state hook & offline readiness hook
│   ├── i18n/                   # Complete fa/en translations & helpers
│   ├── types/                  # TypeScript domain interfaces
│   ├── utils/                  # Search engine, clinical/timer/custom-checklist logic, completeness validator, export & backup migration, unit tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (recommended `20` or `22`)
- **npm** (or `bun`)

### Installation

```bash
git clone https://github.com/Reza-Mokhtari-Hub/chairside.git
cd chairside
npm install
```

### Development Server

Starts Vite on `http://localhost:3000`:

```bash
npm run dev
```

### Type Checking, Tests & Production Build

```bash
# TypeScript static check
npm run lint

# Run the full 31-suite clinical logic, schema completeness & claim-register test suite
npm test

# Build production bundle (dist/)
npm run build

# Preview production bundle locally
npm run preview
```

---

## Contributing & Clinical Review

Contributions focused on evidence verification, translation clarity, accessibility, or UI refinements are welcome. Before opening a pull request:

1. Ensure `npm run lint` and `npm test` pass cleanly.
2. Keep clinical claims bound to verified sources in `src/data/sources.ts` or explicitly flagged with `manufacturer-ifu-unverified` / `local-clinic-protocol-unverified`.
3. Maintain bilingual parity (`fa` and `en`) across any added or modified guide sections and UI strings.

---

## Author

**Reza-Mokhtari-Hub**  
GitHub: [@Reza-Mokhtari-Hub](https://github.com/Reza-Mokhtari-Hub)

## License

Released under the [MIT License](package.json).
