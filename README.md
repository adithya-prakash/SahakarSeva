# SahakarSeva (SIH)

SahakarSeva is a cooperative-owned digital marketplace for skilled workers where **95% of every booking goes directly to the worker** and **5% funds cooperative operations, verification, and welfare (ESIC & PM-JAY)**. Fair-wage floors are set by local primary cooperative societies—never by surge algorithms.

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (Nod-inspired editorial design system: Deep Forest `#063722`, Jade `#0B5E38`, Electric Citron `#D8F54A`, Coral `#EE5630`, Host Grotesk typography)
- **Lucide React** vector icons
- **Leaflet + OpenStreetMap** interactive live booking map
- **Prisma ORM + SQLite** for local persistence

---

## Screenshots

### 1. Editorial Landing & Interactive Escrow Hero
![Landing Hero](docs/screenshots/landing-hero.png)

### 2. Live Booking & Interactive OpenStreetMap Tracking
![Live Booking Map](docs/screenshots/live-booking-map.png)

### 3. Worker Earnings & Cooperative Welfare Dashboard
![Worker Earnings](docs/screenshots/worker-earnings.png)

---

## Walkthrough

1. **Landing & Auth Portal (`/`)**
   - Review the **95% / 5% Cooperative Split** and **Fair-Wage Floor** policy table.
   - Click the interactive **Electric Citron sphere** (`sahak [95%] r`) to preview instant escrow release.
   - Use **Enter as Customer**, **Enter as Worker**, or the Login / Sign Up portal to launch the workspace.

2. **Customer Workspace**
   - **Home**: View your live booking with an interactive **Leaflet + OpenStreetMap** route map (`You` ↔ `Worker` with locality & ETA), post an open job, browse by 8 skilled trades, or view trusted local workers.
   - **Browse**: Search and filter verified workers by trade, locality, or cooperative society.
   - **Bookings**: Track booking status (`BOOKED` → `ACCEPTED` → `IN_PROGRESS` → `COMPLETED`), view the live map, trigger 1-tap SOS, mark jobs completed, and submit 5-star ratings.
   - **Profile**: View saved addresses, payment methods, and your annual cooperative impact.

3. **Worker Workspace**
   - **Today**: Monitor daily & weekly take-home earnings (after the 95% split), accept or decline incoming job requests with live auto-decline countdowns, and manage active bookings.
   - **Jobs**: View active jobs and completed work from the last 7 days.
   - **Earnings**: Inspect weekly totals, funds held in escrow, released payouts, and cooperative welfare top-ups.
   - **Profile**: View 4-layer verification badges (Aadhaar, DigiLocker, Police, Cooperative Sign-off), welfare enrollment (ESIC, PM-JAY, Pension, Emergency Fund), and availability settings.

---

## Local Setup & Usage

### Prerequisites
- **Node.js 18+** and **npm**

### 1. Clone and install dependencies
```bash
git clone <your-repo-url>
cd SIH
npm install
```

### 2. Configure the SQLite database
Create a `.env` file in the project root:
```env
DATABASE_URL="file:./dev.db"
```

Push the Prisma schema and seed the demo data (1 customer, 8 workers, 3 bookings, 1 open request, 5 earnings, 3 spotlight events):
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
