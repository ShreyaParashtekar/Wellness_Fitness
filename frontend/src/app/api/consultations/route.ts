import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createConsultationEntity,
  createLeadEntity,
  readDbAsync,
  writeDbAsync,
} from "@/lib/server/store";
import type { WellnessGoal } from "@/types/wellness";

const bookSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  mobileNumber: z.string().trim().min(8).max(20),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().min(2).max(100),
  preferredLanguage: z.string().default("en"),
  wellnessGoal: z.enum([
    "WeightLoss",
    "WeightGain",
    "FitnessImprovement",
    "HealthyLifestyle",
    "NutritionGuidance",
    "GeneralWellness",
  ]),
  consultationType: z.string().min(2).max(100),
  scheduledStartUtc: z.string().datetime(),
  clientNotes: z.string().max(1500).optional(),
  consentToContact: z.literal(true),
  whatsAppOptIn: z.boolean().optional().default(false),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  landingPage: z.string().optional(),
  websiteHoneyPot: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ success: false, message: "Manage token required." }, { status: 400 });
  }
  const db = await readDbAsync();
  const found = db.consultations.find((c) => c.manageToken === token);
  if (!found) {
    return NextResponse.json({ success: false, message: "Consultation booking not found." }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: found });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (body?.websiteHoneyPot) {
      return NextResponse.json({ success: false, message: "Invalid submission." }, { status: 400 });
    }

    const parsed = bookSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.issues[0]?.message || "Invalid booking payload." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const db = await readDbAsync();
    const targetIso = new Date(d.scheduledStartUtc).toISOString();

    const duplicate = db.consultations.some(
      (c) =>
        new Date(c.scheduledStartUtc).toISOString() === targetIso &&
        (c.status === "Confirmed" || c.status === "Rescheduled")
    );
    if (duplicate) {
      return NextResponse.json(
        { success: false, message: "This time slot was just reserved. Please select another available slot." },
        { status: 409 }
      );
    }

    const lead = createLeadEntity({
      fullName: d.fullName,
      mobileNumber: d.mobileNumber,
      email: d.email || undefined,
      city: d.city,
      preferredLanguage: d.preferredLanguage,
      wellnessGoal: d.wellnessGoal as WellnessGoal,
      preferredConsultationTime: targetIso,
      message: d.clientNotes,
      leadSourceCode: "consultation-booking",
      utmSource: d.utmSource,
      utmMedium: d.utmMedium,
      utmCampaign: d.utmCampaign,
      landingPage: d.landingPage,
      consentToContact: true,
      whatsAppOptIn: d.whatsAppOptIn,
      initialStatus: "ConsultationBooked",
    });

    const consultation = createConsultationEntity({
      leadId: lead.id,
      clientName: d.fullName,
      mobileNumber: d.mobileNumber,
      email: d.email || undefined,
      consultationType: d.consultationType,
      scheduledStartUtc: targetIso,
      feeInr: db.availability.consultationFeeInr,
      clientNotes: d.clientNotes,
      slotDurationMinutes: db.availability.slotDurationMinutes || 30,
    });

    db.leads.unshift(lead);
    db.consultations.unshift(consultation);
    await writeDbAsync(db);

    return NextResponse.json({
      success: true,
      message: "Consultation confirmed!",
      data: consultation,
    });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to book consultation." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, token, newStartUtc, reason } = body as {
      action: "reschedule" | "cancel";
      token: string;
      newStartUtc?: string;
      reason?: string;
    };

    const db = await readDbAsync();
    const consultation = db.consultations.find((c) => c.manageToken === token);
    if (!consultation) {
      return NextResponse.json({ success: false, message: "Consultation booking not found." }, { status: 404 });
    }

    if (action === "cancel") {
      consultation.status = "Cancelled";
      consultation.coachOutcomeNotes = reason ? `Cancelled by client: ${reason}` : "Cancelled by client";
      await writeDbAsync(db);
      return NextResponse.json({ success: true, message: "Consultation cancelled.", data: consultation });
    }

    if (action === "reschedule" && newStartUtc) {
      const targetIso = new Date(newStartUtc).toISOString();
      const conflict = db.consultations.some(
        (c) =>
          c.id !== consultation.id &&
          new Date(c.scheduledStartUtc).toISOString() === targetIso &&
          (c.status === "Confirmed" || c.status === "Rescheduled")
      );
      if (conflict) {
        return NextResponse.json({ success: false, message: "Selected new slot is already booked." }, { status: 409 });
      }
      const duration = db.availability.slotDurationMinutes || 30;
      consultation.scheduledStartUtc = targetIso;
      consultation.scheduledEndUtc = new Date(new Date(targetIso).getTime() + duration * 60 * 1000).toISOString();
      consultation.status = "Rescheduled";
      await writeDbAsync(db);
      return NextResponse.json({ success: true, message: "Consultation rescheduled.", data: consultation });
    }

    return NextResponse.json({ success: false, message: "Invalid action." }, { status: 400 });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to update booking." }, { status: 500 });
  }
}
