# Wellness, Fitness & Weight Management Lead Generation Platform

**Developed by Joivora Technologies**

A full-stack, conversion-focused wellness coaching platform built with **Next.js (App Router, TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod)** and **ASP.NET Core .NET 10 LTS Web API (C#, Entity Framework Core, PostgreSQL, ASP.NET Core Identity)**, packaged with Docker, Nginx, and GitHub Actions.

---

## Key Capabilities

- **20+ Public & Admin Pages + 4 Dedicated Ad Landing Pages:** Home, About the Coach, Wellness Programs (Weight Loss, Weight Gain, Fitness Coaching, Nutrition & Lifestyle), Client Success Stories (consent-gated), Interactive BMI Calculator, Multi-Step Wellness Assessment, Consultation Booking (slot picker, duplicate-booking prevention, reschedule/cancel tokens), Blogs & Resources, Gallery, FAQ, Contact, Privacy Policy, Terms & Conditions, Health Disclaimer, Admin Login, Admin CRM/CMS Dashboard, plus `/lp/*` campaign landing pages.
- **Lead Generation & Marketing Attribution:** Captures full contact details, goal, preferred language (`en`/`hi`/`kn`), UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), landing page, referrer, and DPDP-compliant consent timestamps.
- **Admin CRM & CMS (`/admin`):** Real-time overview KPIs, Kanban & Table lead views, internal notes, follow-up scheduling & outcome tracking, CSV export, WhatsApp direct outreach, Coach Profile CMS, Program CMS, Blog CMS, Testimonial CMS (consent-enforced), Gallery CMS, Brand/SEO/Analytics settings, Consultation & Availability configuration, and immutable Audit Logs.
- **Privacy & Health Safety:** Never sends BMI, weight, height, or PII to GA4/GTM/Meta Pixel. Displays adult BMI screening disclaimers and avoids fabricated client claims.
- **Extensible Integrations:** Configurable SMTP email, official WhatsApp Business Cloud API template notifications, and Razorpay HMAC-verified payment/webhook flows (disabled by default until merchant credentials are supplied).

---

## Quick Start (Frontend Standalone or Full Stack)

### 1. Frontend (`Next.js`)
```bash
cd frontend
npm install
npm run test
npm run build
npm run dev
```
Open `http://localhost:3000`.
- **Admin Portal:** `http://localhost:3000/admin/login`
  - Demo Email: `coach@example-wellness-demo.in`
  - Demo Password: `ChangeMe!Wellness2026`

### 2. Full Stack with Docker (`Next.js + .NET 10 API + PostgreSQL 17 + Nginx`)
```bash
cp .env.example .env
docker compose up -d --build
```

---

## Documentation
- [System Architecture](docs/ARCHITECTURE.md)
- [PostgreSQL Database Schema](docs/DATABASE_SCHEMA.md)
- [Deployment, Migrations & Backup Guide](docs/DEPLOYMENT.md)
