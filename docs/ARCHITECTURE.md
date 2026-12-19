# System Architecture — Wellness, Fitness & Weight Management Platform

**Developed by:** Joivora Technologies  
**Target Domain:** Personal Wellness, Weight Management, Fitness & Lifestyle Coaching  
**Architecture Style:** Modular Clean Architecture Backend (.NET 10 LTS) + App Router SSR/CSR Frontend (Next.js) + BFF Proxy Fallback

---

## 1. High-Level Topology

```
                        ┌────────────────────────────────────┐
                        │     Visitors & Admin Browser       │
                        └─────────────────┬──────────────────┘
                                          │ HTTPS (443)
                        ┌─────────────────▼──────────────────┐
                        │        Nginx Reverse Proxy         │
                        │  Rate limit · Security headers     │
                        │  Gzip/Brotli · TLS termination     │
                        └────────┬─────────────────┬─────────┘
                                 │                 │
             /* (Public & Admin) │                 │ /api/v1/* (Direct or via Next BFF)
                        ┌────────▼────────┐        │
                        │  Next.js 15/16  │◄───────┘
                        │  App Router SSR │
                        │  Tailwind + RHF │
                        │  Framer Motion  │
                        │  i18n (EN/HI/KN)│
                        └────────┬────────┘
                                 │ HTTP/JSON (Internal Docker Network)
                        ┌────────▼────────────────────┐
                        │  ASP.NET Core .NET 10 LTS   │
                        │  Clean Architecture API     │
                        │  Identity · RBAC · EF Core  │
                        │  Rate Limiter · Swagger     │
                        └──┬──────────┬────────────┬──┘
                           │          │            │
              ┌────────────▼──┐  ┌────▼─────┐  ┌───▼────────────────┐
              │ PostgreSQL 17 │  │  SMTP    │  │ Optional Integrations│
              │ Primary DB    │  │  Mailer  │  │ · Razorpay (Payments)│
              │ EF Migrations │  │          │  │ · WhatsApp Cloud API │
              └───────────────┘  └──────────┘  │ · GA4 / GTM / Meta   │
                                               └────────────────────┘
```

## 2. Frontend Architecture (`frontend/`)

- **Framework:** Next.js App Router with TypeScript (`strict: true`).
- **Rendering Strategy:**
  - Public marketing pages use Server Components for SEO metadata, Open Graph tags, JSON-LD structured data, and fast initial paint.
  - Interactive flows (BMI Calculator, Multi-step Wellness Assessment, Consultation Slot Picker, Lead Capture Forms, Admin CRM Kanban & CMS) use modular Client Components with React Hook Form + Zod validation.
- **Internationalization (i18n):**
  - Scalable dictionary architecture supporting **English (`en`)**, **Hindi (`hi`)**, and **Kannada (`kn`)**.
  - Locale context persisted via cookie/localStorage and switchable seamlessly in the header without breaking route state.
  - Admin settings control enabled languages (`supportedLanguages`).
- **Design Tokens:**
  - Primary Forest Green `#244D3D`, Secondary Sage `#A8BFA3`, Warm Cream `#F8F5ED`, Soft Gold `#D8B58A`, Charcoal `#202A25`, Pure White `#FFFFFF`.
  - Editorial serif headings (`Playfair Display`) paired with clean geometric sans (`Manrope`).
  - Reduced-motion respected globally via Framer Motion `<MotionConfig reducedMotion="user">`.
- **BFF API Layer (`src/app/api/**`):**
  - When `BACKEND_API_URL` is configured, Next.js API routes securely proxy to the ASP.NET Core .NET 10 backend (`X-Forwarded-For`, HTTP-only auth cookies).
  - When `BACKEND_API_URL` is unset (e.g., standalone frontend preview without .NET SDK), a structured local persistent JSON store (`frontend/.data/wellness-store.json`) powers all CRUD, booking conflict checks, PBKDF2/HMAC admin auth, CRM Kanban, audit logs, and CMS operations identically to the .NET contract.

## 3. Backend Architecture (`backend/`)

Structured into four Clean Architecture layers:

1. **`Joivora.Wellness.Domain`**
   - Pure domain entities, enums (`LeadStatus`, `WellnessGoal`, `ConsultationStatus`, `PaymentStatus`, `ConsentType`), value objects, and domain rules. Zero external dependencies.
2. **`Joivora.Wellness.Application`**
   - Service interfaces and implementations, DTOs, Fluent/DataAnnotation validation, pagination helpers, and integration contracts (`IEmailService`, `IWhatsAppService`, `IPaymentGatewayService`, `IAuditService`).
3. **`Joivora.Wellness.Infrastructure`**
   - `WellnessDbContext` (EF Core + Npgsql PostgreSQL + ASP.NET Core Identity), entity configurations with indexes and foreign keys, database seeders, SMTP email sender, Razorpay HMAC-SHA256 signature/webhook verifier, and WhatsApp Business Cloud API HTTP client.
4. **`Joivora.Wellness.Api`**
   - RESTful versioned controllers (`/api/v1/...`), JWT/Cookie authentication + RBAC policies (`Admin`, `Coach`, `Staff`), global exception handler (`ProblemDetails`), fixed-window/sliding-window rate limiting, CORS allowlist, Swagger/OpenAPI with Bearer security, and `/health` readiness/liveness endpoints.

## 4. Security, Privacy & Compliance

- **No Sensitive Health Data in Ad Pixels:** BMI calculations, weight, height, assessment answers, and personal phone/email are NEVER sent to GA4, GTM, or Meta Pixel. Only sanitized funnel events (`lead_submitted`, `consultation_booked`, `whatsapp_clicked`, `program_enquiry_submitted`, `assessment_completed`, `payment_completed`) are dispatched when the user grants analytics consent.
- **Anti-Spam & Bot Protection:** Honeypot fields + server-side submission timing check + optional Cloudflare Turnstile / hCaptcha verification hook + ASP.NET Core rate limiting.
- **DPDP Act (India) Readiness:** Explicit consent checkboxes with timestamped `ConsentRecords` (versioned privacy notice, marketing/WhatsApp opt-in separation), data export/deletion capability in Admin, and explicit medical/health disclaimers on public pages and calculators.
- **Role-Based Admin Access & Audit Trail:** Every status change, export, login, setting update, or content edit writes an immutable entry to `AuditLogs`.
