import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createLeadEntity, readDbAsync, writeDbAsync } from "@/lib/server/store";
import type { WellnessGoal } from "@/types/wellness";

const createLeadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  mobileNumber: z.string().trim().min(8, "Please enter a valid mobile number.").max(20),
  email: z.string().trim().email("Please enter a valid email.").optional().or(z.literal("")),
  preferredLanguage: z.string().default("en"),
  city: z.string().trim().min(2, "Please enter your city.").max(100),
  wellnessGoal: z.enum([
    "WeightLoss",
    "WeightGain",
    "FitnessImprovement",
    "HealthyLifestyle",
    "NutritionGuidance",
    "GeneralWellness",
  ]),
  preferredConsultationTime: z.string().default("Morning (9 AM - 12 PM)"),
  message: z.string().max(1500).optional(),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Please consent to be contacted." }),
  }),
  whatsAppOptIn: z.boolean().optional().default(false),
  leadSourceCode: z.string().max(80).optional().default("website"),
  landingPage: z.string().optional(),
  referrer: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  utmContent: z.string().optional(),
  utmTerm: z.string().optional(),
  programSlug: z.string().optional(),
  websiteHoneyPot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body?.websiteHoneyPot) {
      return NextResponse.json({ success: false, message: "Invalid submission." }, { status: 400 });
    }

    if (process.env.BACKEND_API_URL) {
      const upstream = await fetch(`${process.env.BACKEND_API_URL}/api/v1/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await upstream.json();
      return NextResponse.json(json, { status: upstream.status });
    }

    const parsed = createLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Validation failed.",
          errors: parsed.error.issues.map((i) => i.message),
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const db = await readDbAsync();
    const lead = createLeadEntity({
      ...d,
      email: d.email || undefined,
      wellnessGoal: d.wellnessGoal as WellnessGoal,
    });
    db.leads.unshift(lead);
    await writeDbAsync(db);

    return NextResponse.json({
      success: true,
      message: "Thank you! Your enquiry has been received.",
      data: {
        referenceId: lead.id,
        firstName: lead.fullName.split(" ")[0],
        wellnessGoal: lead.wellnessGoal,
        submittedAtUtc: lead.createdAtUtc,
      },
    });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to process enquiry right now." }, { status: 500 });
  }
}
