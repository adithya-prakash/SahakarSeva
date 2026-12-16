# SahakarSeva (SIH)

SahakarSeva is a cooperative-owned digital marketplace for skilled workers where **95% of every booking goes directly to the worker** and **5% funds cooperative operations, verification, and welfare (ESIC & PM-JAY)**. Fair-wage floors are set by local primary cooperative societies—never by surge algorithms.

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling & Icons:** Tailwind CSS (Deep Forest `#063722`, Jade `#0B5E38`, Electric Citron `#D8F54A`, Coral `#EE5630`, Host Grotesk) + `lucide-react`
- **Maps:** Leaflet + OpenStreetMap (`tile.openstreetmap.org`)
- **Voice AI:** Fish Audio TTS (`s3-pro-free` with 3-layer caching) & ASR (`transcribe-2-pro`) for multilingual voice-to-booking
- **Database & ORM:** Prisma ORM + SQLite (`prisma/dev.db`)

---

## System Architecture

SahakarSeva uses a server-rendered Next.js entry (`src/app/page.tsx`) that reads the active demo session cookie (`src/lib/session.ts`) and hydrates `AppShell` (`src/components/AppShell.tsx`). Interactive views communicate with REST API routes under `src/app/api/*`, which read and mutate SQLite via Prisma (`src/lib/db.ts`).

```mermaid
flowchart LR
  UI["React UI (AuthScreen & AppShell)"] -->|fetch JSON| API["Next.js Route Handlers (/api/*)"]
  UI -->|Dynamic Client Import| Map["Leaflet + OpenStreetMap Tiles"]
  API -->|Prisma Client| DB["SQLite (prisma/dev.db)"]
  API -->|Cookie Session| Session["src/lib/session.ts (customer / worker)"]
  API -->|Wage Floor & 95/5 Split| Rules["src/lib/fairWageFloors.ts"]
  API -->|TTS & ASR + Disk Cache| Voice["Fish Audio API (/v1/tts, /v1/asr)"]
```

### Code Structure

```text
SIH/
├── prisma/
│   ├── schema.prisma               # 7 SQLite models (Customer, Worker, Booking, OpenRequest, Earning, Rating, SpotlightEvent)
│   └── seed.ts                     # Demo seed script (1 customer, 8 workers, 3 bookings, 1 open request, 5 earnings)
├── docs/screenshots/               # UI screenshots referenced in this README
├── src/
│   ├── app/
│   │   ├── page.tsx                # Server entry: loads session customer & worker from Prisma
│   │   ├── layout.tsx              # Root layout + Host Grotesk font
│   │   ├── globals.css             # Tailwind base + 3D citron sphere & tabular-nums utilities
│   │   └── api/
│   │       ├── bookings/           # GET list / POST create booking / PATCH [id] status transitions
│   │       ├── requests/           # GET/POST open job posts + POST [id]/respond (accept/decline)
│   │       ├── workers/            # GET verified worker directory
│   │       ├── earnings/           # GET worker escrow & payout ledger
│   │       ├── rate/               # POST 5-star rating & recalculate worker average
│   │       ├── role/               # POST switch session role (customer <-> worker)
│   │       ├── spotlight/          # POST redeem cooperative spotlight boost
│   │       ├── tts/                # POST Fish Audio TTS with memory + disk caching
│   │       └── voice-book/         # POST Fish Audio ASR -> multilingual intent -> auto-booking
│   ├── components/
│   │   ├── AuthScreen.tsx          # Editorial landing hero, fair-wage policy table, interactive sphere & auth portal
│   │   ├── AppShell.tsx            # Role-aware client shell (Customer vs Worker tabs & modal sheets)
│   │   ├── AppBar.tsx              # Deep Forest header + Citron role-switch pill
│   │   ├── MapPlaceholder.tsx      # Interactive Leaflet + OpenStreetMap live booking tracker
│   │   ├── SpeakButton.tsx         # Credit-efficient cached TTS audio player button
│   │   ├── FairWageFloorCard.tsx   # Cooperative minimum-wage callout
│   │   ├── SplitBar.tsx            # Live 95% worker / 5% platform visual bar
│   │   ├── customer/               # CustomerHome, VoiceBookCard, CustomerBrowse, CustomerBookings, WorkerDetail, BookingDetail, sheets
│   │   └── worker/                 # WorkerToday, WorkerJobs, WorkerEarnings, WorkerProfile, ActiveJobCard
│   └── lib/
│       ├── db.ts                   # Singleton PrismaClient
│       ├── fairWageFloors.ts       # Trade minimum floors & 95/5 splitEarnings() helper
│       ├── voiceIntent.ts          # English / Kannada / Hindi trade, locality & budget extractor
│       ├── session.ts              # Cookie-backed role/customerId/workerId session
│       ├── formatters.ts           # INR currency & relative time formatters
│       └── types.ts                # Shared TypeScript view types
```

---

## Database Schema (Prisma + SQLite)

The database in `prisma/schema.prisma` models people, marketplace bookings, escrow earnings, and reputation:

```mermaid
erDiagram
  Customer ||--o{ Booking : "places"
  Customer ||--o{ OpenRequest : "posts"
  Worker ||--o{ Booking : "fulfills"
  Worker ||--o{ OpenRequest : "accepts"
  Worker ||--o{ Earning : "earns"
  Worker ||--o{ SpotlightEvent : "logs"
  Booking ||--o| Rating : "receives"
```

| Model | Purpose | Key Fields |
| :--- | :--- | :--- |
| **`Customer`** | Service requester | `id`, `name`, `phone`, `addresses` (JSON array), `verified` |
| **`Worker`** | Cooperative-verified tradesperson | `skill`, `locality`, `standardRate`, `cooperative`, `aadhaarOk`, `digilockerOk`, `policeOk`, `coopSignoffOk`, `esicOk`, `pmjayOk` |
| **`Booking`** | Direct or accepted job | `amount`, `offer`, `status` (`BOOKED` \| `ACCEPTED` \| `IN_PROGRESS` \| `COMPLETED` \| `CANCELLED`), `etaMinutes`, `inEscrow`, `lastCheckInAt` |
| **`OpenRequest`** | Customer job broadcast | `skill`, `locality`, `budget`, `window`, `status` (`PENDING` \| `ACCEPTED` \| `DECLINED` \| `EXPIRED`) |
| **`Earning`** | Worker payout ledger | `amount` (95% net), `gross` (100%), `status` (`IN_ESCROW` \| `PAID_OUT`), `bookingId` |
| **`Rating`** | Post-completion review | `bookingId` (unique), `stars`, `comment` |
| **`SpotlightEvent`** | Cooperative visibility points | `delta`, `reason` (`REFERRAL` \| `BOOST_USED` \| `MILESTONE`) |

---

## Screenshots

### 1. Editorial Landing & Interactive Escrow Hero
![Landing Hero](docs/screenshots/landing-hero.png)
*Features the `sahakar` wordmark with an interactive 3D Citron sphere, a live escrow dispatch preview, the cooperative fair-wage floor policy table, and role-based entry.*

### 2. Customer Bento Dashboard & Live Map
![Customer Dashboard](docs/screenshots/customer-dashboard.png)
*Displays the Deep Forest live booking card with embedded OpenStreetMap routing, Post-a-Job / Browse CTAs, 8 trade categories, trusted nearby workers, and the monthly cooperative impact card.*

### 3. Browse Verified Workers
![Browse Workers](docs/screenshots/browse-workers.png)
*Filterable directory by trade, locality, and search query with zero algorithmic ranking or surge pricing.*

### 4. Live Booking Detail & OpenStreetMap Tracking
![Live Booking Map](docs/screenshots/live-booking-map.png)
*4-step status stepper, real street map of the booking locality (`Indiranagar`) with `You` and `Worker` pins, 1-tap call & SOS, and the 95/5 payment split.*

### 5. Worker Today Dashboard
![Worker Today](docs/screenshots/worker-today.png)
*Daily & weekly take-home KPIs (after 95% split), incoming open job requests with live auto-decline countdowns, and the active job card.*

### 6. Worker Earnings & Cooperative Welfare
![Worker Earnings](docs/screenshots/worker-earnings.png)
*Escrow vs. paid-out ledger showing gross booking amount, 5% cooperative fee, and 95% net worker payout.*

---

## Walkthrough: End-to-End Example

Here is what happens behind the scenes when **Priya M.** (Customer) books **Ramesh Kumar** (Electrician in Indiranagar) for **₹500**:

1. **Fair-Wage Floor Enforcement (`src/lib/fairWageFloors.ts`)**
   - Priya opens Ramesh's profile and enters an offer of `₹500`.
   - `BookSheet` checks `getFloor("Electrician")` (`₹350`). If Priya tried to offer `₹300`, the UI and `POST /api/bookings` enforce the `₹350` cooperative floor.
2. **Escrow Creation (`POST /api/bookings`)**
   - Creates a `Booking` record with `amount: 500`, `status: "BOOKED"`, and `inEscrow: true`.
   - `splitEarnings(500)` computes **`worker = ₹475` (95%)** and **`platform = ₹25` (5%)**.
   - Creates an `Earning` record for Ramesh with `amount: 475`, `gross: 500`, and `status: "IN_ESCROW"`.
3. **Live Tracking (`src/components/MapPlaceholder.tsx`)**
   - On `CustomerHome` and `BookingDetail`, Leaflet plots Priya's Indiranagar coordinates (`[12.9784, 77.6408]`) and Ramesh's en-route position over OpenStreetMap tiles with a dashed route line and `ETA · 12 min` badge.
4. **Completion & Escrow Release (`PATCH /api/bookings/[id]`)**
   - When Priya taps **Mark completed** (`{ action: "complete" }`), the server updates `Booking.status` to `"COMPLETED"`, sets `inEscrow: false`, and transitions Ramesh's `Earning.status` from `"IN_ESCROW"` to `"PAID_OUT"`.
5. **Reputation Update (`POST /api/rate`)**
   - Priya submits a 5-star review, creating a `Rating` record and recalculating Ramesh's average `rating` and `jobsDone` count.

---

## Local Setup & Usage

### Prerequisites
- **Node.js 18+** and **npm**

### 1. Clone and install dependencies
```bash
git clone https://github.com/adithya-prakash/SahakarSeva.git
cd SahakarSeva
npm install
```

### 2. Configure the SQLite database & Voice AI
Create a `.env` file in the project root:
```env
DATABASE_URL="file:./dev.db"

# Optional: Fish Audio API for Voice Auto-Book (ASR) & Voice Readouts (TTS)
FISH_API_KEY="your-fish-audio-api-key"
FISH_TTS_MODEL="s3-pro-free"
FISH_ASR_MODEL="transcribe-2-pro"
```

Push the Prisma schema and seed the demo data:
```bash
npx prisma db push
npm run db:seed
```

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser (or `http://localhost:3001` if port `3000` is in use).

### Available Scripts
| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run db:push` | Sync Prisma schema to SQLite |
| `npm run db:seed` | Seed demo data |
| `npm run db:reset` | Force-reset SQLite database and re-seed |

### API Endpoints
| Endpoint | Method | Purpose |
| :--- | :--- | :--- |
| `/api/workers` | `GET` | List verified workers with trade & cooperative metadata |
| `/api/bookings` | `GET`, `POST` | List bookings or create a new booking with floor check & escrow split |
| `/api/bookings/[id]` | `PATCH` | Transition booking (`accept`, `start`, `complete`, `cancel`, `checkin`) |
| `/api/requests` | `GET`, `POST` | List or post open customer job requests |
| `/api/requests/[id]/respond` | `POST` | Worker accepts or declines an open request |
| `/api/earnings` | `GET` | Fetch worker escrow and payout history |
| `/api/rate` | `POST` | Submit a star rating and update worker average |
| `/api/role` | `POST` | Switch active session role (`customer` ↔ `worker`) |
| `/api/spotlight` | `POST` | Redeem a monthly cooperative spotlight boost |
| `/api/tts` | `POST` | Generate & cache MP3 voice readouts via Fish Audio TTS (`s3-pro-free`) |
| `/api/voice-book` | `POST` | Transcribe multilingual speech via Fish Audio ASR and auto-create a booking |
