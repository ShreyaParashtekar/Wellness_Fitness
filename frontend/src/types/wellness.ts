export type LeadStatus =
  | "New"
  | "Contacted"
  | "FollowUpRequired"
  | "ConsultationBooked"
  | "Converted"
  | "NotInterested"
  | "Closed";

export type WellnessGoal =
  | "WeightLoss"
  | "WeightGain"
  | "FitnessImprovement"
  | "HealthyLifestyle"
  | "NutritionGuidance"
  | "GeneralWellness";

export type ConsultationStatus =
  | "PendingPayment"
  | "Confirmed"
  | "Rescheduled"
  | "Completed"
  | "Cancelled";

export type LanguageCode = "en" | "hi" | "kn";

export interface BrandConfig {
  brandName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  accentColor: string;
  whatsAppNumber: string;
  supportEmail: string;
  phoneDisplay: string;
  cityAddress: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  ecommerceEnabled: boolean;
  razorpayConfigured: boolean;
  whatsAppCloudApiConfigured: boolean;
  smtpConfigured: boolean;
  supportedLanguages: LanguageCode[];
  ga4MeasurementId: string;
  gtmContainerId: string;
  metaPixelId: string;
  googleSiteVerification: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
}

export interface CoachProfile {
  id: string;
  displayName: string;
  title: string;
  introduction: string;
  philosophy: string;
  coachingApproach: string;
  personalMission: string;
  certifications: string[];
  photoUrl: string;
  isPlaceholder: boolean;
}

export interface WellnessProgram {
  id: string;
  slug: string;
  routeSlug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  idealFor: string[];
  durationText: string;
  imageUrl: string;
  isPaidEnabled: boolean;
  priceInr: number | null;
  displayOrder: number;
  isPublished: boolean;
}

export interface LeadActivity {
  id: string;
  activityType: string;
  summary: string;
  internalNote?: string;
  performedByName: string;
  createdAtUtc: string;
}

export interface LeadFollowUp {
  id: string;
  scheduledAtUtc: string;
  topic?: string;
  outcome?: string;
  isCompleted: boolean;
  completedAtUtc?: string;
}

export interface Lead {
  id: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  preferredLanguage: LanguageCode | string;
  city: string;
  wellnessGoal: WellnessGoal;
  preferredConsultationTime: string;
  message?: string;
  status: LeadStatus;
  leadSourceCode: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  programSlug?: string;
  consentToContact: boolean;
  whatsAppOptIn: boolean;
  createdAtUtc: string;
  updatedAtUtc: string;
  activities: LeadActivity[];
  followUps: LeadFollowUp[];
}

export interface AvailabilityConfig {
  workingDays: number[]; // 0=Sun..6=Sat
  startHourIst: string; // "10:00"
  endHourIst: string; // "18:00"
  slotDurationMinutes: number;
  consultationFeeInr: number;
  holidays: string[]; // "YYYY-MM-DD"
}

export interface AvailableSlot {
  startUtc: string;
  endUtc: string;
  displayTimeLocal: string;
  feeInr: number;
  isAvailable: boolean;
}

export interface Consultation {
  id: string;
  leadId: string;
  clientName: string;
  mobileNumber: string;
  email?: string;
  consultationType: string;
  scheduledStartUtc: string;
  scheduledEndUtc: string;
  status: ConsultationStatus;
  feeInr: number;
  isPaid: boolean;
  manageToken: string;
  clientNotes?: string;
  coachOutcomeNotes?: string;
  createdAtUtc: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  programTag: string;
  quote: string;
  journeySummary?: string;
  photoUrl?: string;
  videoUrl?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  hasExplicitConsent: boolean;
  isPublished: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  coverImageUrl: string;
  readTimeMinutes: number;
  metaTitle?: string;
  metaDescription?: string;
  isPublished: boolean;
  publishedAtUtc: string;
}

export interface MediaItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
  isPlaceholder: boolean;
}

export interface AuditLogEntry {
  id: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId?: string;
  detailsSummary?: string;
  createdAtUtc: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: "SuperAdmin" | "Coach" | "Coordinator";
  isActive: boolean;
}

export interface WellnessDatabase {
  brandConfig: BrandConfig;
  coachProfile: CoachProfile;
  programs: WellnessProgram[];
  leads: Lead[];
  availability: AvailabilityConfig;
  consultations: Consultation[];
  testimonials: Testimonial[];
  blogs: BlogArticle[];
  gallery: MediaItem[];
  auditLogs: AuditLogEntry[];
  adminUsers: AdminUser[];
  assessments: {
    id: string;
    primaryGoal: WellnessGoal;
    activityLevel: string;
    lifestyleRoutine: string;
    preferredFormat: string;
    preferredSchedule: string;
    preferredLanguage: string;
    summaryRecommendation: string;
    recommendedProgramSlug: string;
    leadId?: string;
    createdAtUtc: string;
  }[];
}
