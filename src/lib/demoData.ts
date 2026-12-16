export type DemoCustomer = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  avatarHue: number;
  verified: boolean;
  addresses: string;
  createdAt: Date;
};

export type DemoWorker = {
  id: string;
  name: string;
  phone: string;
  avatarHue: number;
  skill: string;
  locality: string;
  rating: number;
  jobsDone: number;
  standardRate: number;
  cooperative: string;
  cooperativeId: string;
  bio: string;
  joinedAt: Date;
  aadhaarOk: boolean;
  digilockerOk: boolean;
  policeOk: boolean;
  coopSignoffOk: boolean;
  esicOk: boolean;
  pmjayOk: boolean;
  pensionOk: boolean;
  emergencyOk: boolean;
  spotlightPoints: number;
  spotlightBoosts: number;
  availabilityFrom: string;
  availabilityTo: string;
  serviceRadiusKm: number;
  voiceLanguage: string;
};

export type DemoBooking = {
  id: string;
  customerId: string;
  workerId: string;
  skill: string;
  locality: string;
  amount: number;
  offer: number;
  notes?: string | null;
  status: string;
  etaMinutes: number;
  createdAt: Date;
  acceptedAt?: Date | null;
  startedAt?: Date | null;
  completedAt?: Date | null;
  lastCheckInAt?: Date | null;
  inEscrow: boolean;
};

export type DemoOpenRequest = {
  id: string;
  customerId: string;
  workerId?: string | null;
  skill: string;
  locality: string;
  budget: number;
  window: string;
  notes?: string | null;
  status: string;
  createdAt: Date;
  respondedAt?: Date | null;
};

export type DemoEarning = {
  id: string;
  workerId: string;
  amount: number;
  gross: number;
  status: string;
  bookingId?: string | null;
  createdAt: Date;
};

export type DemoRating = {
  id: string;
  bookingId: string;
  stars: number;
  comment?: string | null;
  createdAt: Date;
};

export type DemoSpotlightEvent = {
  id: string;
  workerId: string;
  delta: number;
  reason: string;
  createdAt: Date;
};

const now = Date.now();

const demoCustomers: DemoCustomer[] = [
  {
    id: "cust-priya",
    name: "Priya M.",
    phone: "+91 98•••••012",
    email: "priya@example.in",
    avatarHue: 200,
    verified: true,
    addresses: JSON.stringify([
      { label: "Home", line: "12, 5th Main, Indiranagar", city: "Bengaluru" },
      { label: "Office", line: "WeWork Galaxy, Residency Rd", city: "Bengaluru" }
    ]),
    createdAt: new Date(now - 1000 * 60 * 60 * 24 * 30)
  }
];

const demoWorkers: DemoWorker[] = [
  {
    id: "wrk-sita",
    name: "Sita Devi",
    phone: "+91 90•••••221",
    avatarHue: 140,
    skill: "Domestic Help",
    locality: "Indiranagar",
    rating: 4.9,
    jobsDone: 142,
    standardRate: 220,
    cooperative: "Karnataka Domestic Workers Cooperative Federation",
    cooperativeId: "FED-KA-DWC-001",
    bio: "Cooking, cleaning, utensil-care. 8 years in Indiranagar households.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 200),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 12,
    spotlightBoosts: 0,
    availabilityFrom: "08:00",
    availabilityTo: "20:00",
    serviceRadiusKm: 6,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-ramesh",
    name: "Ramesh Kumar",
    phone: "+91 90•••••308",
    avatarHue: 30,
    skill: "Electrician",
    locality: "Indiranagar",
    rating: 4.8,
    jobsDone: 211,
    standardRate: 250,
    cooperative: "Bengaluru Electricians & Wiring Co-op",
    cooperativeId: "PRI-KA-ELC-014",
    bio: "House wiring, fan/light install, MCB trips, inverter hook-up.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 300),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 8,
    spotlightBoosts: 0,
    availabilityFrom: "09:00",
    availabilityTo: "18:00",
    serviceRadiusKm: 7,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-anil",
    name: "Anil Patil",
    phone: "+91 90•••••411",
    avatarHue: 10,
    skill: "Plumber",
    locality: "Koramangala",
    rating: 4.7,
    jobsDone: 168,
    standardRate: 280,
    cooperative: "Koramangala Sanitary & Plumbing Sahakari",
    cooperativeId: "PRI-KA-PLB-007",
    bio: "Leak repair, tap replacement, geyser install, blocked drains.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 260),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 9,
    spotlightBoosts: 0,
    availabilityFrom: "08:30",
    availabilityTo: "19:00",
    serviceRadiusKm: 5,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-lakshmi",
    name: "Lakshmi K.",
    phone: "+91 90•••••520",
    avatarHue: 320,
    skill: "Carpenter",
    locality: "Indiranagar",
    rating: 4.9,
    jobsDone: 96,
    standardRate: 320,
    cooperative: "Bengaluru Woodworkers Sahakari",
    cooperativeId: "PRI-KA-CRP-022",
    bio: "Modular kitchen, door repair, polish, custom shelves.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 180),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 10,
    spotlightBoosts: 0,
    availabilityFrom: "10:00",
    availabilityTo: "18:00",
    serviceRadiusKm: 8,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-vijay",
    name: "Vijay Singh",
    phone: "+91 90•••••633",
    avatarHue: 200,
    skill: "Painter",
    locality: "HSR Layout",
    rating: 4.6,
    jobsDone: 73,
    standardRate: 450,
    cooperative: "HSR Painters & Decorators Co-op",
    cooperativeId: "PRI-KA-PNT-019",
    bio: "Interior painting, distemper, texture, waterproofing.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 210),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 7,
    spotlightBoosts: 0,
    availabilityFrom: "09:30",
    availabilityTo: "17:30",
    serviceRadiusKm: 6,
    voiceLanguage: "Hindi"
  },
  {
    id: "wrk-raju",
    name: "Raju B.",
    phone: "+91 90•••••744",
    avatarHue: 60,
    skill: "Driver",
    locality: "Indiranagar",
    rating: 4.7,
    jobsDone: 188,
    standardRate: 300,
    cooperative: "Bengaluru Drivers Sahakari",
    cooperativeId: "PRI-KA-DRV-031",
    bio: "Outstation trips, airport drops, school pickup. Owns Etios.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 240),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 11,
    spotlightBoosts: 0,
    availabilityFrom: "07:00",
    availabilityTo: "21:00",
    serviceRadiusKm: 12,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-kavita",
    name: "Kavita R.",
    phone: "+91 90•••••855",
    avatarHue: 280,
    skill: "Gardener",
    locality: "Koramangala",
    rating: 4.8,
    jobsDone: 64,
    standardRate: 220,
    cooperative: "Koramangala Terrace Gardeners Co-op",
    cooperativeId: "PRI-KA-GRD-005",
    bio: "Balcony gardens, pest care, organic composting.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 240),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 6,
    spotlightBoosts: 0,
    availabilityFrom: "06:30",
    availabilityTo: "18:00",
    serviceRadiusKm: 5,
    voiceLanguage: "Kannada"
  },
  {
    id: "wrk-meera",
    name: "Meera S.",
    phone: "+91 90•••••966",
    avatarHue: 0,
    skill: "Cleaner",
    locality: "Indiranagar",
    rating: 4.9,
    jobsDone: 122,
    standardRate: 180,
    cooperative: "Bengaluru Deep-Cleaning Sahakari",
    cooperativeId: "PRI-KA-CLN-012",
    bio: "Deep clean, sofa shampoo, kitchen degrease.",
    joinedAt: new Date(now - 1000 * 60 * 60 * 24 * 170),
    aadhaarOk: true,
    digilockerOk: true,
    policeOk: true,
    coopSignoffOk: true,
    esicOk: true,
    pmjayOk: true,
    pensionOk: true,
    emergencyOk: true,
    spotlightPoints: 12,
    spotlightBoosts: 0,
    availabilityFrom: "08:00",
    availabilityTo: "17:00",
    serviceRadiusKm: 6,
    voiceLanguage: "Kannada"
  }
];

const demoBookings: DemoBooking[] = [
  {
    id: "bk-001",
    customerId: "cust-priya",
    workerId: "wrk-sita",
    skill: "Domestic Help",
    locality: "Indiranagar",
    amount: 240,
    offer: 240,
    notes: "Weekly cleaning, 9–11am",
    status: "IN_PROGRESS",
    etaMinutes: 12,
    createdAt: new Date(now - 1000 * 60 * 60 * 8),
    acceptedAt: new Date(now - 1000 * 60 * 60 * 7),
    startedAt: new Date(now - 1000 * 60 * 30),
    lastCheckInAt: new Date(now - 1000 * 60 * 7),
    inEscrow: true
  },
  {
    id: "bk-002",
    customerId: "cust-priya",
    workerId: "wrk-ramesh",
    skill: "Electrician",
    locality: "Indiranagar",
    amount: 280,
    offer: 280,
    notes: "Fan wiring and switch fix",
    status: "COMPLETED",
    etaMinutes: 25,
    createdAt: new Date(now - 1000 * 60 * 60 * 24 * 5),
    acceptedAt: new Date(now - 1000 * 60 * 60 * 24 * 4),
    completedAt: new Date(now - 1000 * 60 * 60 * 24 * 4 + 1000 * 60 * 90),
    inEscrow: false
  },
  {
    id: "bk-003",
    customerId: "cust-priya",
    workerId: "wrk-meera",
    skill: "Cleaner",
    locality: "Indiranagar",
    amount: 200,
    offer: 200,
    notes: "Kitchen and living room deep clean",
    status: "COMPLETED",
    etaMinutes: 30,
    createdAt: new Date(now - 1000 * 60 * 60 * 24 * 12),
    acceptedAt: new Date(now - 1000 * 60 * 60 * 24 * 11),
    completedAt: new Date(now - 1000 * 60 * 60 * 24 * 11 + 1000 * 60 * 120),
    inEscrow: false
  }
];

const demoOpenRequests: DemoOpenRequest[] = [
  {
    id: "req-001",
    customerId: "cust-priya",
    workerId: "wrk-sita",
    skill: "Domestic Help",
    locality: "Indiranagar",
    budget: 220,
    window: "Sat 22 Sep · 10:00–12:00",
    notes: "Weekend deep clean + laundry fold",
    status: "PENDING",
    createdAt: new Date(now - 1000 * 60 * 6)
  }
];

const demoEarnings: DemoEarning[] = [
  { id: "earn-001", workerId: "wrk-sita", amount: 228, gross: 240, status: "IN_ESCROW", createdAt: new Date(now - 1000 * 60 * 60 * 2) },
  { id: "earn-002", workerId: "wrk-sita", amount: 380, gross: 400, status: "PAID_OUT", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 2) },
  { id: "earn-003", workerId: "wrk-sita", amount: 285, gross: 300, status: "PAID_OUT", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 5) },
  { id: "earn-004", workerId: "wrk-sita", amount: 304, gross: 320, status: "PAID_OUT", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 8) },
  { id: "earn-005", workerId: "wrk-sita", amount: 247, gross: 260, status: "PAID_OUT", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 12) }
];

const demoRatings: DemoRating[] = [
  { id: "rate-001", bookingId: "bk-002", stars: 5, comment: "Very professional and on time.", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 3) }
];

const demoSpotlightEvents: DemoSpotlightEvent[] = [
  { id: "spot-001", workerId: "wrk-sita", delta: 4, reason: "REFERRAL", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 2) },
  { id: "spot-002", workerId: "wrk-sita", delta: 4, reason: "REFERRAL", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 4) },
  { id: "spot-003", workerId: "wrk-sita", delta: 4, reason: "REFERRAL", createdAt: new Date(now - 1000 * 60 * 60 * 24 * 6) }
];

const initialDemoData = {
  customer: demoCustomers,
  worker: demoWorkers,
  booking: demoBookings,
  openRequest: demoOpenRequests,
  earning: demoEarnings,
  rating: demoRatings,
  spotlightEvent: demoSpotlightEvents
};

const globalForDemo = globalThis as unknown as {
  __sahakarDemoData?: typeof initialDemoData;
};

export const demoData =
  globalForDemo.__sahakarDemoData ?? (globalForDemo.__sahakarDemoData = initialDemoData);

function applySelect<T extends Record<string, any>>(record: T, select?: Record<string, any> | null) {
  if (!select) return record;
  const chosen: Record<string, any> = {};
  for (const key of Object.keys(select)) {
    if (key in record) {
      chosen[key] = (record as any)[key];
    }
  }
  return chosen as T;
}

function applyInclude<T extends Record<string, any>>(record: T, include?: Record<string, any> | null): Record<string, any> {
  if (!include) return record as Record<string, any>;
  const out: Record<string, any> = { ...record };

  if (include.worker) {
    const worker = demoData.worker.find((item) => item.id === (record as any).workerId);
    out.worker = worker ? applySelect(worker, include.worker.select ?? null) : null;
  }

  if (include.customer) {
    const customer = demoData.customer.find((item) => item.id === (record as any).customerId);
    out.customer = customer ? applySelect(customer, include.customer.select ?? null) : null;
  }

  if (include.rating !== undefined) {
    out.rating = demoData.rating.find((item) => item.bookingId === (record as any).id) ?? null;
  }

  if (include.openRequest !== undefined) {
    out.openRequest = demoData.openRequest.find((item) => item.id === (record as any).id) ?? null;
  }

  return out;
}

function sortResults<T>(items: T[], orderBy?: any): T[] {
  if (!orderBy) return items;
  const sortRules = Array.isArray(orderBy) ? orderBy : [orderBy];
  const sorted = [...items];

  for (const rule of [...sortRules].reverse()) {
    const entries = Object.entries(rule);
    for (const [field, direction] of entries) {
      const dir = direction === "desc" ? -1 : 1;
      sorted.sort((a: any, b: any) => {
        const av = a[field] ?? 0;
        const bv = b[field] ?? 0;
        return (av > bv ? 1 : av < bv ? -1 : 0) * dir;
      });
    }
  }

  return sorted;
}

function toId(value: string | undefined) {
  return value ?? null;
}

export const demoPrisma = {
  customer: {
    findUnique: async ({ where }: { where: any }) => {
      const item = demoData.customer.find((c) => c.id === where.id) ?? null;
      return item ? { ...item } : null;
    },
    findMany: async ({ where, orderBy, select }: { where?: any; orderBy?: any; select?: any } = {}) => {
      let items = [...demoData.customer];
      if (where?.id) items = items.filter((item) => item.id === where.id);
      items = sortResults(items, orderBy);
      return items.map((item) => applySelect(item, select));
    },
    create: async ({ data }: { data: any }) => {
      const created = {
        id: `cust-${Date.now()}`,
        avatarHue: 180,
        verified: true,
        addresses: "[]",
        createdAt: new Date(),
        ...data
      };
      demoData.customer.push(created);
      return { ...created };
    }
  },
  worker: {
    findUnique: async ({ where }: { where: any }) => {
      const item = demoData.worker.find((w) => w.id === where.id) ?? null;
      return item ? { ...item } : null;
    },
    findMany: async ({ where, orderBy, select }: { where?: any; orderBy?: any; select?: any } = {}) => {
      let items = [...demoData.worker];
      if (where?.id) items = items.filter((item) => item.id === where.id);
      if (where?.skill) items = items.filter((item) => item.skill === where.skill);
      if (where?.OR) {
        items = items.filter((item) => {
          return where.OR.some((rule: any) => {
            if (rule.workerId !== undefined) return item.id === rule.workerId;
            if (rule.workerId === null && rule.status === "PENDING") return true;
            return false;
          });
        });
      }
      items = sortResults(items, orderBy);
      return items.map((item) => applySelect(item, select));
    },
    create: async ({ data }: { data: any }) => {
      const created = {
        id: `wrk-${Date.now()}`,
        avatarHue: 150,
        rating: 4.8,
        jobsDone: 0,
        standardRate: 350,
        joinedAt: new Date(),
        aadhaarOk: true,
        digilockerOk: true,
        policeOk: true,
        coopSignoffOk: true,
        esicOk: true,
        pmjayOk: true,
        pensionOk: true,
        emergencyOk: true,
        spotlightPoints: 12,
        spotlightBoosts: 0,
        availabilityFrom: "08:00",
        availabilityTo: "20:00",
        serviceRadiusKm: 6,
        voiceLanguage: "Kannada",
        ...data
      };
      demoData.worker.push(created);
      return { ...created };
    },
    update: async ({ where, data }: { where: any; data: any }) => {
      const index = demoData.worker.findIndex((w) => w.id === where.id);
      if (index === -1) throw new Error("Worker not found");
      demoData.worker[index] = { ...demoData.worker[index], ...data };
      return { ...demoData.worker[index] };
    }
  },
  booking: {
    findUnique: async ({ where }: { where: any }) => {
      const item = demoData.booking.find((b) => b.id === where.id) ?? null;
      return item ? { ...item } : null;
    },
    findMany: async ({ where, orderBy, include, select }: { where?: any; orderBy?: any; include?: any; select?: any }) => {
      let items = [...demoData.booking];
      if (where?.customerId) items = items.filter((item) => item.customerId === where.customerId);
      if (where?.workerId) items = items.filter((item) => item.workerId === where.workerId);
      if (where?.OR) {
        items = items.filter((item) => {
          return where.OR.some((rule: any) => {
            if (rule.customerId) return item.customerId === rule.customerId;
            if (rule.workerId) return item.workerId === rule.workerId;
            return false;
          });
        });
      }
      items = sortResults(items, orderBy);
      return items.map((item) => {
        const base = select ? applySelect(item as any, select) : (item as any);
        return include ? applyInclude(base as Record<string, any>, include) : base;
      }) as any[];
    },
    create: async ({ data }: { data: any }) => {
      const item: DemoBooking = {
        id: data.id ?? `bk-${Date.now()}`,
        customerId: data.customerId,
        workerId: data.workerId,
        skill: data.skill,
        locality: data.locality,
        amount: data.amount,
        offer: data.offer,
        notes: data.notes ?? null,
        status: data.status,
        etaMinutes: data.etaMinutes ?? 25,
        createdAt: data.createdAt ?? new Date(),
        acceptedAt: data.acceptedAt ?? null,
        startedAt: data.startedAt ?? null,
        completedAt: data.completedAt ?? null,
        lastCheckInAt: data.lastCheckInAt ?? null,
        inEscrow: data.inEscrow ?? true
      };
      demoData.booking.push(item);
      return item;
    },
    update: async ({ where, data }: { where: any; data: any }) => {
      const index = demoData.booking.findIndex((b) => b.id === where.id);
      if (index === -1) throw new Error("Booking not found");
      demoData.booking[index] = { ...demoData.booking[index], ...data };
      return { ...demoData.booking[index] };
    }
  },
  openRequest: {
    findUnique: async ({ where }: { where: any }) => {
      const item = demoData.openRequest.find((r) => r.id === where.id) ?? null;
      return item ? { ...item } : null;
    },
    findMany: async ({ where, orderBy, include }: { where?: any; orderBy?: any; include?: any }) => {
      let items = [...demoData.openRequest];
      if (where?.customerId) items = items.filter((item) => item.customerId === where.customerId);
      if (where?.workerId !== undefined) {
        items = items.filter((item) => item.workerId === where.workerId || (where.workerId === null && item.workerId === null));
      }
      if (where?.OR) {
        items = items.filter((item) => {
          return where.OR.some((rule: any) => {
            if (rule.workerId !== undefined) return item.workerId === rule.workerId;
            if (rule.customerId) return item.customerId === rule.customerId;
            return false;
          });
        });
      }
      items = sortResults(items, orderBy);
      return items.map((item) => include ? applyInclude(item as any, include) : item);
    },
    create: async ({ data }: { data: any }) => {
      const item: DemoOpenRequest = {
        id: data.id ?? `req-${Date.now()}`,
        customerId: data.customerId,
        workerId: data.workerId ?? null,
        skill: data.skill,
        locality: data.locality,
        budget: data.budget,
        window: data.window,
        notes: data.notes ?? null,
        status: data.status,
        createdAt: data.createdAt ?? new Date(),
        respondedAt: data.respondedAt ?? null
      };
      demoData.openRequest.push(item);
      return item;
    },
    update: async ({ where, data }: { where: any; data: any }) => {
      const index = demoData.openRequest.findIndex((r) => r.id === where.id);
      if (index === -1) throw new Error("Open request not found");
      demoData.openRequest[index] = { ...demoData.openRequest[index], ...data };
      return { ...demoData.openRequest[index] };
    }
  },
  earning: {
    findMany: async ({ where, orderBy }: { where?: any; orderBy?: any }) => {
      let items = [...demoData.earning];
      if (where?.workerId) items = items.filter((item) => item.workerId === where.workerId);
      items = sortResults(items, orderBy);
      return items;
    },
    create: async ({ data }: { data: any }) => {
      const item: DemoEarning = {
        id: data.id ?? `earn-${Date.now()}`,
        workerId: data.workerId,
        amount: data.amount,
        gross: data.gross,
        status: data.status,
        bookingId: data.bookingId ?? null,
        createdAt: data.createdAt ?? new Date()
      };
      demoData.earning.push(item);
      return item;
    }
  },
  rating: {
    upsert: async ({ where, update, create }: { where: any; update: any; create: any }) => {
      const existing = demoData.rating.find((r) => r.bookingId === where.bookingId);
      if (existing) {
        Object.assign(existing, update);
        return { ...existing };
      }
      const item: DemoRating = {
        id: create.id ?? `rate-${Date.now()}`,
        bookingId: create.bookingId,
        stars: create.stars,
        comment: create.comment ?? null,
        createdAt: create.createdAt ?? new Date()
      };
      demoData.rating.push(item);
      return item;
    }
  },
  spotlightEvent: {
    create: async ({ data }: { data: any }) => {
      const item: DemoSpotlightEvent = {
        id: data.id ?? `spot-${Date.now()}`,
        workerId: data.workerId,
        delta: data.delta,
        reason: data.reason,
        createdAt: data.createdAt ?? new Date()
      };
      demoData.spotlightEvent.push(item);
      return item;
    }
  }
};

export default demoPrisma;
