import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, calculateBmi, evaluateAssessment } from "../lib/wellness-math";
import { signAdminSession, verifyAdminSession, verifyDemoAdminCredentials } from "../lib/server/auth";
import { isPostgresConfigured } from "../lib/server/postgres";
import {
  computeDashboardOverview,
  createConsultationEntity,
  createLeadEntity,
  generateSlotsForDate,
  readDb,
} from "../lib/server/store";

describe("BMI Calculator", () => {
  it("calculates accurate adult BMI and categories", () => {
    expect(calculateBmi(170, 50).category).toBe("Underweight Range");
    const healthy = calculateBmi(165, 60);
    expect(healthy.bmi).toBe(22.0);
    expect(healthy.category).toBe("Healthy Weight Range");
    expect(calculateBmi(175, 82).category).toBe("Overweight Range");
    expect(calculateBmi(160, 82).category).toBe("Obesity Screening Range");
  });

  it("includes screening disclaimer and rejects invalid values", () => {
    expect(calculateBmi(165, 60).screeningDisclaimer.toLowerCase()).toContain("screening measure");
    expect(() => calculateBmi(30, 60)).toThrow();
  });
});

describe("Assessment & WhatsApp helpers", () => {
  it("maps wellness goals to matching recommended programs", () => {
    const res = evaluateAssessment({
      primaryGoal: "WeightGain",
      activityLevel: "Lightly active",
      lifestyleRoutine: "Busy 9-6",
      preferredFormat: "1-on-1 Online",
      preferredSchedule: "Evening",
    });
    expect(res.recommendedProgramSlug).toBe("healthy-weight-gain");
    expect(res.recommendedProgramRoute).toBe("/programs/weight-gain");
  });

  it("builds valid wa.me links with encoded messages", () => {
    const url = buildWhatsAppUrl("+91 98000-00000", "Hello Coach!");
    expect(url).toBe("https://wa.me/919800000000?text=Hello%20Coach!");
  });
});

describe("Auth & Store Integrity", () => {
  it("signs and verifies HMAC admin session tokens", () => {
    const token = signAdminSession({
      userId: "u1",
      email: "coach@example-wellness-demo.in",
      fullName: "Demo Coach",
      role: "SuperAdmin",
    });
    const verified = verifyAdminSession(token);
    expect(verified?.email).toBe("coach@example-wellness-demo.in");
    expect(verifyAdminSession(`${token}tampered`)).toBeNull();
    expect(verifyDemoAdminCredentials("coach@example-wellness-demo.in", "ChangeMe!Wellness2026")).toBe(true);
    expect(verifyDemoAdminCredentials("coach@example-wellness-demo.in", "wrong")).toBe(false);
  });

  it("generates future slots and marks booked slots unavailable", () => {
    const db = readDb();
    const tomorrow = new Date(Date.now() + 48 * 60 * 60 * 1000);
    if (tomorrow.getUTCDay() === 0) tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    const dateStr = tomorrow.toISOString().slice(0, 10);

    const openSlots = generateSlotsForDate(db, dateStr);
    expect(openSlots.length).toBeGreaterThan(0);

    const chosen = openSlots[0];
    const lead = createLeadEntity({
      fullName: "Test Client",
      mobileNumber: "+919999999999",
      city: "Bengaluru",
      wellnessGoal: "WeightLoss",
      consentToContact: true,
    });
    const consultation = createConsultationEntity({
      leadId: lead.id,
      clientName: lead.fullName,
      mobileNumber: lead.mobileNumber,
      consultationType: "Discovery",
      scheduledStartUtc: chosen.startUtc,
      feeInr: 0,
      slotDurationMinutes: 30,
    });

    const clonedDb = {
      ...db,
      leads: [lead, ...db.leads],
      consultations: [consultation, ...db.consultations],
    };

    const updatedSlots = generateSlotsForDate(clonedDb, dateStr);
    expect(updatedSlots.find((s) => s.startUtc === chosen.startUtc)?.isAvailable).toBe(false);
    const overview = computeDashboardOverview(clonedDb);
    expect(overview.consultationBookings).toBeGreaterThanOrEqual(1);
  });

  it("validates Neon PostgreSQL URL detection and ignores placeholder passwords", () => {
    const prev = process.env.DATABASE_URL;
    process.env.DATABASE_URL =
      "postgresql://neondb_owner:YOUR_NEON_PASSWORD@ep-tiny-rice-birr746n-pooler.c-5.ap-southeast-1.aws.neon.tech/AaravyaFitness?sslmode=require";
    expect(isPostgresConfigured()).toBe(false);

    process.env.DATABASE_URL =
      "postgresql://neondb_owner:realSecret123@ep-tiny-rice-birr746n-pooler.c-5.ap-southeast-1.aws.neon.tech/AaravyaFitness?sslmode=require";
    expect(isPostgresConfigured()).toBe(true);
    process.env.DATABASE_URL = prev;
  });
});
