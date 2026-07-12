# Material Master Data Creation Tool

Phase 1 — a fully functional frontend application for creating standardized industrial material
master records using noun–modifier classification, attribute-based specification capture,
rule-based description generation, and weighted duplicate detection.

Built for MRO procurement across integrated steel plants, mining, pellet plants, power plants,
rolling mills, refractory plants, and heavy engineering.

## Stack

- React 19 + TypeScript (strict)
- Vite 6
- Tailwind CSS 3
- lucide-react icons
- No backend — all persistence via browser localStorage (versioned key `mmdt.state.v2`)

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build
npm test           # engine unit tests (Vitest)
```

## Modules

| Module | What it does |
|---|---|
| Dashboard | KPI cards, category/industry/noun charts, monthly trend, recent records |
| Create Material | 7-step wizard: raw input → analyze → search existing → category → noun → modifier → specifications → review & submit |
| Material Search | Similarity-ranked catalogue search with detail view |
| Duplicate Check | Ad-hoc weighted scoring + catalogue duplicate watchlist + side-by-side comparison |
| Noun–Modifier Library | Add/edit nouns, add modifiers, map modifiers to nouns, assign templates |
| Attribute Templates | Create templates, add/remove/reorder attributes, mandatory/optional, data types, allowed values, description preview |
| Material Catalogue | 120+ records, global search, filters, sorting, pagination, column picker, CSV export |
| Data Quality | Quality score gauge, dimension bars, rule-generated issue table |
| Settings | Description rules (separator, length, sequence, uppercase, units), material code format, standardization dictionary, data reset |

## Core engines (`src/services/`)

- **parser.ts** — rule-based extraction of noun, modifier, manufacturer, model, part number, size, material, standard, rating from raw plant descriptions
- **descriptionEngine.ts** — generates `NOUN, MODIFIER, ATTR…` short and `NOUN: X; MODIFIER: Y; …` long descriptions from configurable rules
- **standardizationEngine.ts** — uppercase, special-character/whitespace cleanup, unit & abbreviation dictionary (MM, KW, SS, OD…), Jaccard + Levenshtein similarity
- **duplicateDetection.ts** — weighted scoring: part number 40, manufacturer+model 25, noun+modifier 15, attributes 15, description 5; classified at 90/75/50 thresholds
- **dataQuality.ts** — rule-driven issue detection and quality metrics
- **materialCode.ts** — configurable MAT-000001 or category-prefix (MEC-/ELE-/INS-) codes
- **storage.ts** — versioned localStorage persistence (swap for a REST client in Phase 2)

## Firebase (Firestore) database

The app runs in **local storage mode** by default. To enable the cloud database:

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** (Analytics optional).
2. In the project: **Build → Firestore Database → Create database** → start in **test mode** (Phase 2 has no auth yet — lock down the rules before real use).
3. **Project settings → Your apps → Web (`</>`) → Register app**, then copy the `firebaseConfig` values.
4. `cp .env.example .env.local` and paste the values into the matching `VITE_FIREBASE_*` keys.
5. Restart the dev server (`npm run dev`).

On first launch the app **seeds Firestore automatically** with the sample catalogue
(collections: `materials`, `nouns`, `modifiers`, `templates`, `config/settings`).
The sidebar footer shows the active data source. All writes go through to Firestore;
localStorage remains the offline cache. Without config, everything keeps working locally.

### Authentication

When Firebase is configured, the app requires sign-in (email/password or Google).
Enable the providers in **Firebase Console → Authentication → Sign-in method**
(Email/Password, and optionally Google). In pure local-storage mode there is no login.

Once auth is enabled, lock Firestore down to signed-in users:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Templates in Excel

Attribute templates round-trip through Excel so governance teams can maintain
them offline and bulk-load changes.

- **Export**: Attribute Templates → **Export Excel** downloads `Material-Templates.xlsx`
  (one row per attribute; a *Reference* sheet lists valid noun and modifier names).
- **Edit** the `Templates` sheet in Excel — add rows for new attributes or new
  templates, change mandatory flags, units, allowed values, description roles, etc.
- **Import**: Attribute Templates → **Import Excel** parses the file and shows a
  validation preview. Nothing is saved until you confirm; blocking errors (unknown
  noun, dropdown without allowed values, no mandatory attribute) must be fixed first.

Column reference (sheet `Templates`):

| Column | Meaning |
|---|---|
| Template ID | Blank = create new; existing id = update that template |
| Template Name | Display name (required) |
| Noun | Must match an existing noun name exactly |
| Modifiers | Optional `\|`-separated modifier names for modifier-specific templates |
| UNSPSC | UNSPSC code or `TBD` |
| Status | `Active` or `Draft` |
| Attr Seq | Attribute order |
| Attribute Label / Key | Field label and its data key |
| Data Type | Text / Number / Dropdown / Boolean / Date |
| Unit | e.g. MM, KW (optional) |
| Mandatory | Yes / No |
| Allowed Values | `\|`-separated list (required for Dropdown) |
| Description Role | primary / secondary / manufacturer / model / partNumber / blank |
| Help Text | Field tooltip |

A ready-made export of all current templates lives at
[`docs/Material-Templates.xlsx`](docs/Material-Templates.xlsx).

## Architecture notes for Phase 2

- All domain types live in `src/types/index.ts` and map 1:1 to future database tables.
- Engines are pure functions with no UI or storage dependencies — reusable server-side.
- `src/store/AppStore.tsx` is the single mutation surface; replacing localStorage with an API
  client touches only `services/storage.ts`.
- Planned: authentication, roles, approval workflow (the `RecordStatus` type already
  anticipates it), database, AI-based description analysis, bulk Excel upload, ERP /
  Microsoft Dynamics integration, audit trail.
