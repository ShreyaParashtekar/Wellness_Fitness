import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  isPostgresConfigured,
  readDbFromPostgres,
  writeDbToPostgres,
} from "@/lib/server/postgres";
import type {
  AvailableSlot,
  Consultation,
  Lead,
  LeadStatus,
  WellnessDatabase,
  WellnessGoal,
} from "@/types/wellness";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "joivora-wellness-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "wellness-store.json");

function createInitialSeed(): WellnessDatabase {
  const now = new Date().toISOString();
  return {
    brandConfig: {
      brandName: "Aaravya Wellness Studio (Demo Brand)",
      tagline: "Personalized Weight Management, Fitness & Lifestyle Coaching",
      primaryColor: "#244D3D",
      secondaryColor: "#A8BFA3",
      backgroundColor: "#F8F5ED",
      accentColor: "#D8B58A",
      whatsAppNumber: "919800000000",
      supportEmail: "hello@example-wellness-demo.in",
      phoneDisplay: "+91 98000 00000 (Demo)",
      cityAddress: "Bengaluru, India · Online Coaching Worldwide",
      instagramUrl: "https://instagram.com/",
      youtubeUrl: "https://youtube.com/",
      facebookUrl: "https://facebook.com/",
      ecommerceEnabled: false,
      razorpayConfigured: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
      whatsAppCloudApiConfigured: Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
      smtpConfigured: Boolean(process.env.SMTP_HOST),
      supportedLanguages: ["en", "hi", "kn"],
      ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID || "",
      gtmContainerId: process.env.NEXT_PUBLIC_GTM_ID || "",
      metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
      googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
      seoDefaultTitle: "Aaravya Wellness Studio (Demo) | Holistic Weight Management & Fitness Coaching",
      seoDefaultDescription:
        "Personalized female wellness coaching for healthy weight loss, weight gain, fitness, nutrition, and sustainable lifestyle habits. Developed by Joivora Technologies.",
    },
    coachProfile: {
      id: "coach-1",
      displayName: "Coach Profile Name (Demo Placeholder)",
      title: "Wellness, Nutrition & Lifestyle Coach",
      introduction:
        "This bio is temporary demonstration copy. Update the coach's real name, story, verified certifications, and portrait directly from Admin Dashboard > Coach Profile.",
      philosophy:
        "True wellness never comes from extreme restriction or temporary willpower. It grows from balanced everyday meals, mindful movement, restorative sleep, and steady guidance.",
      coachingApproach:
        "Every client receives a practical, culturally familiar plan tailored around home-cooked meals, work commitments, and realistic movement routines—supported by warm 1-on-1 check-ins.",
      personalMission:
        "To empower individuals—especially busy women and professionals—to feel energetic, nourished, and confident in their daily lives.",
      certifications: [
        "Add verified certification #1 in Admin > Coach Profile",
        "Add verified nutrition/fitness credential #2 in Admin > Coach Profile",
      ],
      photoUrl: "/images/coach-placeholder.jpg",
      isPlaceholder: true,
    },
    programs: [
      {
        id: "prog-1",
        slug: "healthy-weight-loss",
        routeSlug: "/programs/weight-loss",
        title: "Healthy Weight Loss",
        category: "Weight Management",
        shortDescription:
          "Sustainable fat loss built on balanced home-cooked Indian & global meals, portion awareness, and calm weekly accountability—never crash diets.",
        fullDescription:
          "Our Healthy Weight Loss program helps you build steady momentum without giving up family meals or feeling depleted. We align nutrition, daily movement, hydration, and sleep so progress feels natural and sustainable.",
        benefits: [
          "Personalized everyday meal structure using local ingredients",
          "Weekly 1-on-1 coaching check-ins and habit adjustments",
          "Practical strategies for dining out, travel, and festivals",
          "Sustainable energy and mindful eating tools",
        ],
        idealFor: ["Working professionals", "Post-pregnancy wellness rebuild", "First-time sustainable weight loss"],
        durationText: "12 Weeks (Configurable)",
        imageUrl: "/images/program-weight-loss.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 1,
        isPublished: true,
      },
      {
        id: "prog-2",
        slug: "healthy-weight-gain",
        routeSlug: "/programs/weight-gain",
        title: "Healthy Weight Gain",
        category: "Weight Management",
        shortDescription:
          "Wholesome, calorie-dense nutrition and progressive strength habits designed to build healthy weight, stamina, and lean vitality.",
        fullDescription:
          "Gaining weight healthily requires more than eating extra snacks. We craft digestion-friendly, nutrient-rich meals paired with structured strength coaching to help you build lasting strength and balanced energy.",
        benefits: [
          "Nutrient-dense smoothies, snacks, and balanced meal timing",
          "Strength & resistance guidance tailored to your energy",
          "Digestive comfort and appetite rhythm support",
          "Consistent progress tracking without ultra-processed fillers",
        ],
        idealFor: ["Naturally lean individuals", "Low appetite or busy schedules", "Strength & vitality beginners"],
        durationText: "12 Weeks (Configurable)",
        imageUrl: "/images/program-weight-gain.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 2,
        isPublished: true,
      },
      {
        id: "prog-3",
        slug: "fitness-and-strength",
        routeSlug: "/programs/fitness-coaching",
        title: "Fitness and Strength",
        category: "Fitness Coaching",
        shortDescription:
          "Accessible home or gym movement routines focused on functional strength, mobility, posture, and everyday stamina.",
        fullDescription:
          "Whether you prefer a 25-minute living-room mat routine or structured gym training, this program helps you build consistency, joint mobility, and functional strength at your own pace.",
        benefits: [
          "Home-friendly or gym-based progressive workout routines",
          "Mobility, core stability, and posture support",
          "Realistic weekly schedules matched to your energy",
          "Habit tracking and supportive form guidance",
        ],
        idealFor: ["Movement beginners", "Desk-bound professionals", "Stamina and strength seekers"],
        durationText: "8–12 Weeks (Configurable)",
        imageUrl: "/images/program-fitness.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 3,
        isPublished: true,
      },
      {
        id: "prog-4",
        slug: "personalized-nutrition-guidance",
        routeSlug: "/programs/nutrition-lifestyle",
        title: "Personalized Nutrition Guidance",
        category: "Nutrition",
        shortDescription:
          "Clear, practical nutrition coaching covering balanced plates, protein adequacy, hydration, and family-friendly meal planning.",
        fullDescription:
          "Remove confusion around nutrition myths. Learn how to assemble nourishing plates from everyday staples—millets, dals, seasonal vegetables, healthy fats, and quality proteins.",
        benefits: [
          "Culturally rooted vegetarian & non-vegetarian guidance",
          "Smart grocery lists and simple meal-prep ideas",
          "Hydration and energy stability habits",
          "Supportive Q&A with your coach",
        ],
        idealFor: ["Busy families", "Nutrition clarity seekers", "Balanced energy goals"],
        durationText: "8 Weeks (Configurable)",
        imageUrl: "/images/program-lifestyle.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 4,
        isPublished: true,
      },
      {
        id: "prog-5",
        slug: "healthy-lifestyle-coaching",
        routeSlug: "/programs/nutrition-lifestyle",
        title: "Healthy Lifestyle Coaching",
        category: "Lifestyle",
        shortDescription:
          "Holistic daily habit coaching integrating restorative sleep, hydration, gentle movement, and calm stress routines.",
        fullDescription:
          "Small daily rituals shape long-term wellbeing. Build sustainable morning and evening routines that restore sleep quality, reduce afternoon fatigue, and bring calm structure to busy days.",
        benefits: [
          "Sleep hygiene and evening wind-down habits",
          "Stress-resilient daily wellness anchors",
          "Workday movement & hydration reminders",
          "Weekly reflection and habit coaching",
        ],
        idealFor: ["High-stress work schedules", "Irregular sleep routines", "Whole-person wellness"],
        durationText: "8 Weeks (Configurable)",
        imageUrl: "/images/hero-wellness.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 5,
        isPublished: true,
      },
      {
        id: "prog-6",
        slug: "sustainable-weight-management",
        routeSlug: "/programs",
        title: "Sustainable Weight Management",
        category: "Maintenance",
        shortDescription:
          "Long-term weight stability and lifestyle confidence so your healthy habits stay effortless beyond short-term programs.",
        fullDescription:
          "Transition smoothly from active transformation into confident lifelong maintenance with flexible dining strategies, travel plans, and periodic coach check-ins.",
        benefits: [
          "Personalized maintenance framework",
          "Travel, celebration, and holiday navigation",
          "Bi-weekly accountability check-ins",
          "Long-term confidence without food guilt",
        ],
        idealFor: ["Program graduates", "Stopping yo-yo dieting", "Long-term wellness"],
        durationText: "Ongoing Monthly",
        imageUrl: "/images/program-weight-loss.jpg",
        isPaidEnabled: false,
        priceInr: null,
        displayOrder: 6,
        isPublished: true,
      },
    ],
    leads: [
      {
        id: "lead-demo-1",
        fullName: "Demo Sample Enquiry (Editable)",
        mobileNumber: "+91 98000 00001",
        email: "sample-lead@example-wellness-demo.in",
        preferredLanguage: "en",
        city: "Bengaluru",
        wellnessGoal: "WeightLoss",
        preferredConsultationTime: "Morning (9 AM - 12 PM)",
        message: "Sample CRM record showing pipeline workflow. New form submissions appear here automatically.",
        status: "New",
        leadSourceCode: "website-hero",
        landingPage: "/",
        utmSource: "demo",
        utmMedium: "seed",
        utmCampaign: "initial_setup",
        consentToContact: true,
        whatsAppOptIn: true,
        createdAtUtc: now,
        updatedAtUtc: now,
        activities: [
          {
            id: "act-1",
            activityType: "LeadCreated",
            summary: "Sample CRM lead seeded for workflow demonstration",
            performedByName: "System",
            createdAtUtc: now,
          },
        ],
        followUps: [],
      },
    ],
    availability: {
      workingDays: [1, 2, 3, 4, 5, 6],
      startHourIst: "10:00",
      endHourIst: "18:00",
      slotDurationMinutes: 30,
      consultationFeeInr: 0,
      holidays: [],
    },
    consultations: [],
    testimonials: [],
    blogs: [
      {
        id: "blog-1",
        slug: "balanced-indian-plate-sustainable-weight-management",
        categorySlug: "healthy-eating",
        categoryName: "Healthy Eating Habits",
        title: "Building a Balanced Indian Plate for Sustainable Weight Management",
        excerpt:
          "How simple visual proportions of seasonal vegetables, dals, whole grains, and mindful portions support steady energy without giving up home-cooked comfort.",
        contentMarkdown:
          "Healthy weight management does not require abandoning dal, sabzi, roti, or rice. Start by filling half your plate with colourful seasonal vegetables and salads, a quarter with quality protein such as lentils, paneer, curd, eggs, or fish, and a quarter with whole grains or millets.\n\nPair meals with calm, unhurried chewing and pause at comfortable satiety rather than eating past fullness. Over weeks, this gentle plate rhythm naturally stabilizes afternoon energy and reduces evening cravings.",
        coverImageUrl: "/images/program-weight-loss.jpg",
        readTimeMinutes: 4,
        metaTitle: "Balanced Indian Plate for Sustainable Weight Management",
        metaDescription: "Practical everyday plate proportions for sustainable weight management.",
        isPublished: true,
        publishedAtUtc: now,
      },
      {
        id: "blog-2",
        slug: "why-crash-diets-fail-and-habit-coaching-works",
        categorySlug: "weight-management",
        categoryName: "Sustainable Weight Management",
        title: "Why Crash Diets Stall—and Why Small Weekly Habits Last",
        excerpt:
          "Discover why overly restrictive plans often lead to burnout and how gradual, personalized habit coaching creates lasting confidence.",
        contentMarkdown:
          "Extreme calorie cuts trigger fatigue, irritability, and rebound cravings. Sustainable coaching focuses on one or two realistic habit shifts each week—such as consistent meal timing, a 15-minute post-dinner walk, or an extra serving of protein at breakfast.\n\nWhen habits fit your real workday and family table, consistency becomes effortless.",
        coverImageUrl: "/images/program-lifestyle.jpg",
        readTimeMinutes: 5,
        isPublished: true,
        publishedAtUtc: now,
      },
      {
        id: "blog-3",
        slug: "20-minute-home-strength-routine-for-beginners",
        categorySlug: "fitness-routines",
        categoryName: "Fitness Routines",
        title: "A Gentle 20-Minute Home Strength Routine for Busy Mornings",
        excerpt:
          "You don't need an hour at the gym to feel stronger. Learn how simple bodyweight and light dumbbell movements boost posture and stamina.",
        contentMarkdown:
          "Consistency beats intensity every time. Three mornings a week, warm up your joints for 3 minutes, then cycle through controlled squats, wall or incline push-ups, glute bridges, and gentle rows.\n\nFocus on breathing steadily and moving with control. Within four weeks, everyday stairs, posture, and energy noticeably improve.",
        coverImageUrl: "/images/program-fitness.jpg",
        readTimeMinutes: 4,
        isPublished: true,
        publishedAtUtc: now,
      },
      {
        id: "blog-4",
        slug: "hydration-cadence-for-energy-and-digestion",
        categorySlug: "hydration",
        categoryName: "Hydration",
        title: "Simple Hydration Habits That Improve Focus, Digestion, and Cravings",
        excerpt:
          "Mild dehydration often disguises itself as afternoon fatigue or snack cravings. Here is a calm daily hydration rhythm.",
        contentMarkdown:
          "Rather than chugging a litre of water late at night, anchor hydration to existing daily cues: a glass of warm or room-temperature water after waking, one before lunch, and herbal infusions mid-afternoon.\n\nInclude water-rich foods like cucumber, buttermilk, and seasonal fruits to naturally support hydration.",
        coverImageUrl: "/images/hero-wellness.jpg",
        readTimeMinutes: 3,
        isPublished: true,
        publishedAtUtc: now,
      },
      {
        id: "blog-5",
        slug: "sleep-and-recovery-missing-pillar-of-wellness",
        categorySlug: "sleep-recovery",
        categoryName: "Sleep and Recovery",
        title: "Sleep & Recovery: The Overlooked Pillar of Healthy Weight Balance",
        excerpt:
          "How 7–8 hours of restorative sleep regulates hunger cues, mood, and workout recovery—and 3 gentle ways to unwind tonight.",
        contentMarkdown:
          "Short sleep elevates stress hormones and nudges appetite toward quick-energy snacks the next day. Protect a 30-minute digital sunset before bed, dim overhead lights, and keep dinner light at least 2 hours before sleeping.\n\nBetter sleep makes every nutrition and fitness choice feel easier.",
        coverImageUrl: "/images/coach-placeholder.jpg",
        readTimeMinutes: 4,
        isPublished: true,
        publishedAtUtc: now,
      },
      {
        id: "blog-6",
        slug: "nutrient-dense-whole-foods-for-healthy-weight-gain",
        categorySlug: "healthy-lifestyle",
        categoryName: "Healthy Lifestyle Habits",
        title: "Nourishing Calorie-Dense Foods for Healthy Weight Gain",
        excerpt:
          "Practical ways to add wholesome nourishment—nuts, seeds, figs, smoothies, and balanced strength meals—without feeling overly stuffed.",
        contentMarkdown:
          "Healthy weight gain works best through smaller, nutrient-rich additions rather than heavy fried foods. Try adding soaked almonds, banana, dates, and nut butter to morning smoothies, drizzling cold-pressed oils or ghee mindfully over warm grains, and pairing meals with light strength sessions.",
        coverImageUrl: "/images/program-weight-gain.jpg",
        readTimeMinutes: 4,
        isPublished: true,
        publishedAtUtc: now,
      },
    ],
    gallery: [
      {
        id: "gal-1",
        title: "Morning Wellness Studio Ritual (Illustrative Visual)",
        category: "Lifestyle",
        imageUrl: "/images/hero-wellness.jpg",
        altText: "Sunlit wellness studio table with greens, figs, and herbal infusion",
        isPlaceholder: true,
      },
      {
        id: "gal-2",
        title: "Consultation Space (Coach Placeholder Visual)",
        category: "Coaching",
        imageUrl: "/images/coach-placeholder.jpg",
        altText: "Wellness coach seated with herbal tea and journal in sunlit studio",
        isPlaceholder: true,
      },
      {
        id: "gal-3",
        title: "Balanced Millet & Vegetable Bowl",
        category: "Nutrition",
        imageUrl: "/images/program-weight-loss.jpg",
        altText: "Wholesome millet and roasted vegetable nourish bowl",
        isPlaceholder: true,
      },
      {
        id: "gal-4",
        title: "Nutrient-Dense Smoothie & Whole Foods",
        category: "Nutrition",
        imageUrl: "/images/program-weight-gain.jpg",
        altText: "Smoothie with figs, almond butter, oats, and seeds",
        isPlaceholder: true,
      },
      {
        id: "gal-5",
        title: "Mindful Strength & Mobility Corner",
        category: "Fitness",
        imageUrl: "/images/program-fitness.jpg",
        altText: "Cork yoga mat and wooden dumbbells on sunlit floor",
        isPlaceholder: true,
      },
      {
        id: "gal-6",
        title: "Daily Habit & Nutrition Journal",
        category: "Lifestyle",
        imageUrl: "/images/program-lifestyle.jpg",
        altText: "Linen wellness journal with herbal tea and citrus",
        isPlaceholder: true,
      },
    ],
    auditLogs: [],
    adminUsers: [
      {
        id: "usr-1",
        email: "coach@example-wellness-demo.in",
        fullName: "Lead Wellness Coach (Demo Admin)",
        role: "SuperAdmin",
        isActive: true,
      },
    ],
    assessments: [],
  };
}

export function readDb(): WellnessDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const seed = createInitialSeed();
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
  const raw = fs.readFileSync(DB_FILE, "utf8");
  return JSON.parse(raw) as WellnessDatabase;
}

export function writeDb(db: WellnessDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}

export async function readDbAsync(): Promise<WellnessDatabase> {
  if (isPostgresConfigured()) {
    return readDbFromPostgres(createInitialSeed);
  }
  return readDb();
}

export async function writeDbAsync(db: WellnessDatabase): Promise<void> {
  if (isPostgresConfigured()) {
    await writeDbToPostgres(db);
    return;
  }
  writeDb(db);
}

export function appendAuditLog(
  db: WellnessDatabase,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId?: string,
  detailsSummary?: string
) {
  db.auditLogs.unshift({
    id: crypto.randomUUID(),
    actorEmail,
    action,
    entityType,
    entityId,
    detailsSummary,
    createdAtUtc: new Date().toISOString(),
  });
  if (db.auditLogs.length > 500) {
    db.auditLogs = db.auditLogs.slice(0, 500);
  }
}

export function generateSlotsForDate(db: WellnessDatabase, dateStr: string): AvailableSlot[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return [];
  const [y, m, d] = dateStr.split("-").map(Number);
  const dateObj = new Date(Date.UTC(y, m - 1, d));
  const dayOfWeek = dateObj.getUTCDay();

  if (db.availability.holidays.includes(dateStr)) return [];
  if (!db.availability.workingDays.includes(dayOfWeek)) return [];

  const [startH, startM] = db.availability.startHourIst.split(":").map(Number);
  const [endH, endM] = db.availability.endHourIst.split(":").map(Number);
  const duration = Math.max(15, db.availability.slotDurationMinutes || 30);

  const bookedSet = new Set(
    db.consultations
      .filter((c) => c.status === "Confirmed" || c.status === "Rescheduled")
      .map((c) => new Date(c.scheduledStartUtc).toISOString())
  );

  const slots: AvailableSlot[] = [];
  let cursorMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  const nowPlusBuffer = Date.now() + 30 * 60 * 1000;

  while (cursorMinutes + duration <= endMinutes) {
    const h = Math.floor(cursorMinutes / 60);
    const min = cursorMinutes % 60;
    // IST = UTC + 5:30 => UTC = IST - 330 minutes
    const istUtcBaseline = Date.UTC(y, m - 1, d, h, min, 0);
    const startUtcMs = istUtcBaseline - 330 * 60 * 1000;
    const startIso = new Date(startUtcMs).toISOString();
    const endIso = new Date(startUtcMs + duration * 60 * 1000).toISOString();

    if (startUtcMs > nowPlusBuffer) {
      const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
      const ampm = h >= 12 ? "PM" : "AM";
      const displayTimeLocal = `${String(displayHour).padStart(2, "0")}:${String(min).padStart(2, "0")} ${ampm} IST`;

      slots.push({
        startUtc: startIso,
        endUtc: endIso,
        displayTimeLocal,
        feeInr: db.availability.consultationFeeInr,
        isAvailable: !bookedSet.has(startIso),
      });
    }
    cursorMinutes += duration;
  }

  return slots;
}

export function computeDashboardOverview(db: WellnessDatabase) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const totalLeads = db.leads.length;
  const todaysLeads = db.leads.filter((l) => l.createdAtUtc.slice(0, 10) === todayStr).length;
  const newEnquiries = db.leads.filter((l) => l.status === "New").length;
  const pendingFollowUps = db.leads.reduce(
    (acc, l) => acc + l.followUps.filter((f) => !f.isCompleted).length,
    0
  );
  const consultationBookings = db.consultations.filter(
    (c) => c.status === "Confirmed" || c.status === "Rescheduled"
  ).length;
  const convertedCustomers = db.leads.filter((l) => l.status === "Converted").length;
  const conversionRatePercent =
    totalLeads === 0 ? 0 : Math.round((convertedCustomers / totalLeads) * 1000) / 10;

  const sourceMap = new Map<string, number>();
  const goalMap = new Map<WellnessGoal, number>();
  for (const lead of db.leads) {
    sourceMap.set(lead.leadSourceCode, (sourceMap.get(lead.leadSourceCode) || 0) + 1);
    goalMap.set(lead.wellnessGoal, (goalMap.get(lead.wellnessGoal) || 0) + 1);
  }

  return {
    totalLeads,
    todaysLeads,
    newEnquiries,
    pendingFollowUps,
    consultationBookings,
    convertedCustomers,
    conversionRatePercent,
    totalRevenueInr: 0,
    paymentsEnabled: db.brandConfig.ecommerceEnabled && db.brandConfig.razorpayConfigured,
    leadsBySource: Array.from(sourceMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count),
    leadsByGoal: Array.from(goalMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count),
  };
}

export function hashToken(raw: string): string {
  return crypto.createHash("sha256").update(raw).digest("hex");
}

export function createLeadEntity(input: {
  fullName: string;
  mobileNumber: string;
  email?: string;
  preferredLanguage?: string;
  city: string;
  wellnessGoal: WellnessGoal;
  preferredConsultationTime?: string;
  message?: string;
  leadSourceCode?: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  programSlug?: string;
  consentToContact: boolean;
  whatsAppOptIn?: boolean;
  initialStatus?: LeadStatus;
}): Lead {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    fullName: input.fullName.trim(),
    mobileNumber: input.mobileNumber.trim(),
    email: input.email?.trim() || undefined,
    preferredLanguage: input.preferredLanguage || "en",
    city: input.city.trim(),
    wellnessGoal: input.wellnessGoal || "GeneralWellness",
    preferredConsultationTime: input.preferredConsultationTime || "Morning (9 AM - 12 PM)",
    message: input.message?.trim() || undefined,
    status: input.initialStatus || "New",
    leadSourceCode: input.leadSourceCode || "website",
    landingPage: input.landingPage,
    referrer: input.referrer,
    utmSource: input.utmSource,
    utmMedium: input.utmMedium,
    utmCampaign: input.utmCampaign,
    utmContent: input.utmContent,
    utmTerm: input.utmTerm,
    programSlug: input.programSlug,
    consentToContact: input.consentToContact,
    whatsAppOptIn: Boolean(input.whatsAppOptIn),
    createdAtUtc: now,
    updatedAtUtc: now,
    activities: [
      {
        id: crypto.randomUUID(),
        activityType: "LeadCreated",
        summary: `Lead captured via ${input.leadSourceCode || "website"}`,
        performedByName: "Website",
        createdAtUtc: now,
      },
    ],
    followUps: [],
  };
}

export function createConsultationEntity(input: {
  leadId: string;
  clientName: string;
  mobileNumber: string;
  email?: string;
  consultationType: string;
  scheduledStartUtc: string;
  feeInr: number;
  clientNotes?: string;
  slotDurationMinutes: number;
}): Consultation {
  const startMs = new Date(input.scheduledStartUtc).getTime();
  const endIso = new Date(startMs + input.slotDurationMinutes * 60 * 1000).toISOString();
  const manageToken = crypto.randomBytes(18).toString("hex");
  return {
    id: crypto.randomUUID(),
    leadId: input.leadId,
    clientName: input.clientName,
    mobileNumber: input.mobileNumber,
    email: input.email,
    consultationType: input.consultationType,
    scheduledStartUtc: new Date(startMs).toISOString(),
    scheduledEndUtc: endIso,
    status: "Confirmed",
    feeInr: input.feeInr,
    isPaid: input.feeInr === 0,
    manageToken,
    clientNotes: input.clientNotes,
    createdAtUtc: new Date().toISOString(),
  };
}
