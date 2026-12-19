"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  Leaf,
  LogOut,
  MessageCircle,
  Search,
  Settings,
  Shield,
  Sparkles,
  Table2,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import type {
  AdminUser,
  AuditLogEntry,
  AvailabilityConfig,
  BlogArticle,
  BrandConfig,
  CoachProfile,
  Consultation,
  Lead,
  LeadStatus,
  MediaItem,
  Testimonial,
  WellnessProgram,
} from "@/types/wellness";

const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "FollowUpRequired",
  "ConsultationBooked",
  "Converted",
  "NotInterested",
  "Closed",
];

type AdminTab =
  | "overview"
  | "leads"
  | "consultations"
  | "programs"
  | "coach"
  | "blogs"
  | "testimonials"
  | "gallery"
  | "settings"
  | "audit";

interface OverviewData {
  totalLeads: number;
  todaysLeads: number;
  newEnquiries: number;
  pendingFollowUps: number;
  consultationBookings: number;
  convertedCustomers: number;
  conversionRatePercent: number;
  totalRevenueInr: number;
  paymentsEnabled: boolean;
  leadsBySource: { label: string; count: number }[];
  leadsByGoal: { label: string; count: number }[];
}

export function AdminDashboardClient({ userEmail }: { userEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [leadViewMode, setLeadViewMode] = useState<"kanban" | "table">("kanban");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [followUpTopic, setFollowUpTopic] = useState("");
  const [outcomeDraft, setOutcomeDraft] = useState("");

  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [availability, setAvailability] = useState<AvailabilityConfig | null>(null);
  const [coachProfile, setCoachProfile] = useState<CoachProfile | null>(null);
  const [programs, setPrograms] = useState<WellnessProgram[]>([]);
  const [blogs, setBlogs] = useState<BlogArticle[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [gallery, setGallery] = useState<MediaItem[]>([]);
  const [brandConfig, setBrandConfig] = useState<BrandConfig | null>(null);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);

  // New Testimonial & Blog Drafts
  const [newTestimonial, setNewTestimonial] = useState({
    clientName: "",
    programTag: "Healthy Weight Loss",
    quote: "",
    journeySummary: "",
    videoUrl: "",
    hasExplicitConsent: false,
    isPublished: false,
  });

  const [newBlog, setNewBlog] = useState({
    title: "",
    slug: "",
    categoryName: "Healthy Lifestyle Habits",
    categorySlug: "healthy-lifestyle",
    excerpt: "",
    contentMarkdown: "",
    coverImageUrl: "/images/program-lifestyle.jpg",
    readTimeMinutes: 4,
    isPublished: true,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ovRes, leadsRes] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/admin/leads"),
      ]);
      if (ovRes.status === 401) {
        router.push("/admin/login");
        return;
      }
      const ovJson = await ovRes.json();
      const leadsJson = await leadsRes.json();
      if (ovJson.success) {
        setOverview(ovJson.data.overview);
        setConsultations(ovJson.data.consultations || []);
        setAvailability(ovJson.data.availability);
        setCoachProfile(ovJson.data.coachProfile);
        setPrograms(ovJson.data.programs || []);
        setBlogs(ovJson.data.blogs || []);
        setTestimonials(ovJson.data.testimonials || []);
        setGallery(ovJson.data.gallery || []);
        setBrandConfig(ovJson.data.brandConfig);
        setAdminUsers(ovJson.data.adminUsers || []);
        setAuditLogs(ovJson.data.auditLogs || []);
      }
      if (leadsJson.success) {
        setLeads(leadsJson.data || []);
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const mutateLead = async (leadId: string, body: Record<string, unknown>, message: string) => {
    const res = await fetch(`/api/admin/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (json.success) {
      if (json.data) setSelectedLead(json.data);
      else setSelectedLead(null);
      await loadAll();
      notify(message);
    }
  };

  const saveCms = async (entity: string, payload: unknown, message: string) => {
    const res = await fetch("/api/admin/cms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, payload }),
    });
    const json = await res.json();
    if (json.success) {
      await loadAll();
      notify(message);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const filteredLeads = leads.filter((l) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      l.fullName.toLowerCase().includes(q) ||
      l.mobileNumber.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      (l.email && l.email.toLowerCase().includes(q));
    const matchesStatus = !statusFilter || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "leads", label: "Leads CRM", icon: Users },
    { id: "consultations", label: "Consultations", icon: Calendar },
    { id: "programs", label: "Programs", icon: Sparkles },
    { id: "coach", label: "Coach Profile", icon: UserCheck },
    { id: "blogs", label: "Blogs", icon: BookOpen },
    { id: "testimonials", label: "Testimonials", icon: FileText },
    { id: "gallery", label: "Gallery", icon: ImageIcon },
    { id: "settings", label: "Brand, SEO & Config", icon: Settings },
    { id: "audit", label: "Users & Audit Logs", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5ED] text-[#202A25]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#244D3D]/15 bg-[#244D3D] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Leaf className="h-5 w-5 shrink-0 text-[#D8B58A]" />
            <div className="min-w-0">
              <span className="font-editorial block truncate text-base font-semibold sm:text-lg">
                Wellness Studio CRM & CMS
              </span>
              <span className="hidden rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] md:inline">
                {userEmail}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-medium hover:bg-white/10"
            >
              Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D8B58A] px-3 py-1.5 text-xs font-semibold text-[#202A25]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#244D3D] px-5 py-3 text-xs font-semibold text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#D8B58A]" />
          {toast}
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="flex gap-1.5 overflow-x-auto rounded-2xl border border-[#244D3D]/10 bg-white p-2 lg:flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    tab === item.id
                      ? "bg-[#244D3D] text-white"
                      : "text-[#202A25]/80 hover:bg-[#F8F5ED]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="space-y-6 lg:col-span-9">
          {loading && !overview ? (
            <div className="grid gap-4 sm:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />
              ))}
            </div>
          ) : (
            <>
              {/* 1. OVERVIEW */}
              {tab === "overview" && overview && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: "Total Leads", value: overview.totalLeads },
                      { label: "Today's Leads", value: overview.todaysLeads },
                      { label: "New Enquiries", value: overview.newEnquiries },
                      { label: "Pending Follow-ups", value: overview.pendingFollowUps },
                      { label: "Consultation Bookings", value: overview.consultationBookings },
                      { label: "Converted Customers", value: overview.convertedCustomers },
                      { label: "Conversion Rate", value: `${overview.conversionRatePercent}%` },
                      {
                        label: "Revenue (Payments)",
                        value: overview.paymentsEnabled ? `₹${overview.totalRevenueInr}` : "Disabled",
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[#244D3D]/10 bg-white p-5 shadow-xs"
                      >
                        <p className="text-xs font-medium text-[#202A25]/65">{stat.label}</p>
                        <p className="font-editorial mt-2 text-3xl font-semibold text-[#244D3D]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                      <h3 className="font-editorial text-lg font-semibold text-[#244D3D]">
                        Lead Source Analytics
                      </h3>
                      <div className="mt-4 space-y-3">
                        {overview.leadsBySource.map((s) => (
                          <div key={s.label}>
                            <div className="flex justify-between text-xs font-medium">
                              <span>{s.label}</span>
                              <span>{s.count}</span>
                            </div>
                            <div className="mt-1 h-2 rounded-full bg-[#F8F5ED]">
                              <div
                                className="h-full rounded-full bg-[#244D3D]"
                                style={{
                                  width: `${Math.min(100, (s.count / Math.max(1, overview.totalLeads)) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                      <h3 className="font-editorial text-lg font-semibold text-[#244D3D]">
                        Program & Goal Enquiries
                      </h3>
                      <div className="mt-4 space-y-3">
                        {overview.leadsByGoal.map((g) => (
                          <div key={g.label}>
                            <div className="flex justify-between text-xs font-medium">
                              <span>{g.label}</span>
                              <span>{g.count}</span>
                            </div>
                            <div className="mt-1 h-2 rounded-full bg-[#F8F5ED]">
                              <div
                                className="h-full rounded-full bg-[#D8B58A]"
                                style={{
                                  width: `${Math.min(100, (g.count / Math.max(1, overview.totalLeads)) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. LEADS CRM */}
              {tab === "leads" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#244D3D]/10 bg-white p-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="relative w-full sm:w-56">
                        <Search className="absolute top-2.5 left-3 h-4 w-4 text-[#202A25]/45" />
                        <input
                          type="text"
                          placeholder="Search name, phone, city..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 py-2 pr-3 pl-9 text-xs"
                        />
                      </div>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3 py-2 text-xs"
                      >
                        <option value="">All Statuses</option>
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLeadViewMode("kanban")}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          leadViewMode === "kanban" ? "bg-[#244D3D] text-white" : "bg-[#F8F5ED]"
                        }`}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" />
                        Kanban
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeadViewMode("table")}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          leadViewMode === "table" ? "bg-[#244D3D] text-white" : "bg-[#F8F5ED]"
                        }`}
                      >
                        <Table2 className="h-3.5 w-3.5" />
                        Table
                      </button>
                      <button
                        type="button"
                        onClick={() => window.location.assign("/api/admin/leads/export")}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#D8B58A] px-3 py-1.5 text-xs font-semibold text-[#202A25]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export CSV
                      </button>
                    </div>
                  </div>

                  {leadViewMode === "kanban" ? (
                    <div className="flex gap-3 overflow-x-auto pb-4">
                      {LEAD_STATUSES.map((st) => {
                        const colLeads = filteredLeads.filter((l) => l.status === st);
                        return (
                          <div
                            key={st}
                            className="w-64 shrink-0 rounded-2xl border border-[#244D3D]/10 bg-white/80 p-3"
                          >
                            <div className="mb-3 flex items-center justify-between">
                              <span className="text-xs font-bold text-[#244D3D]">{st}</span>
                              <span className="rounded-full bg-[#F8F5ED] px-2 py-0.5 text-[11px] font-semibold">
                                {colLeads.length}
                              </span>
                            </div>
                            <div className="space-y-2.5">
                              {colLeads.map((lead) => (
                                <div
                                  key={lead.id}
                                  onClick={() => setSelectedLead(lead)}
                                  className="cursor-pointer rounded-xl border border-[#244D3D]/10 bg-white p-3 shadow-2xs transition hover:border-[#244D3D]"
                                >
                                  <p className="text-sm font-semibold text-[#244D3D]">{lead.fullName}</p>
                                  <p className="text-[11px] text-[#202A25]/70">
                                    {lead.mobileNumber} · {lead.city}
                                  </p>
                                  <span className="mt-2 inline-block rounded-full bg-[#A8BFA3]/25 px-2 py-0.5 text-[10px] font-semibold text-[#244D3D]">
                                    {lead.wellnessGoal}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="space-y-2.5 md:hidden">
                        {filteredLeads.map((l) => (
                          <div
                            key={l.id}
                            className="rounded-2xl border border-[#244D3D]/10 bg-white p-4 text-xs shadow-2xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-[#244D3D]">{l.fullName}</p>
                                <p className="text-[#202A25]/70">
                                  {l.mobileNumber} · {l.city}
                                </p>
                              </div>
                              <span className="rounded-full bg-[#A8BFA3]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#244D3D]">
                                {l.status}
                              </span>
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-2">
                              <span className="text-[11px] text-[#202A25]/70">
                                {l.wellnessGoal} · {l.leadSourceCode}
                              </span>
                              <button
                                type="button"
                                onClick={() => setSelectedLead(l)}
                                className="rounded-full bg-[#244D3D] px-3.5 py-1.5 text-[11px] font-semibold text-white"
                              >
                                Manage
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="hidden overflow-x-auto rounded-2xl border border-[#244D3D]/10 bg-white md:block">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#244D3D]/10 bg-[#F8F5ED] text-[#244D3D]">
                            <tr>
                              <th className="p-3.5">Client</th>
                              <th className="p-3.5">City</th>
                              <th className="p-3.5">Goal</th>
                              <th className="p-3.5">Source / UTM</th>
                              <th className="p-3.5">Status</th>
                              <th className="p-3.5">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredLeads.map((l) => (
                              <tr key={l.id} className="border-b border-[#244D3D]/5">
                                <td className="p-3.5">
                                  <p className="font-semibold text-[#244D3D]">{l.fullName}</p>
                                  <p className="text-[#202A25]/65">{l.mobileNumber}</p>
                                </td>
                                <td className="p-3.5">{l.city}</td>
                                <td className="p-3.5">{l.wellnessGoal}</td>
                                <td className="p-3.5">
                                  <span>{l.leadSourceCode}</span>
                                  {l.utmCampaign && (
                                    <span className="block text-[10px] text-[#202A25]/60">
                                      UTM: {l.utmSource}/{l.utmCampaign}
                                    </span>
                                  )}
                                </td>
                                <td className="p-3.5 font-semibold">{l.status}</td>
                                <td className="p-3.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedLead(l)}
                                    className="rounded-lg bg-[#244D3D] px-3 py-1.5 text-[11px] font-semibold text-white"
                                  >
                                    Manage
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Lead Detail Drawer */}
                  {selectedLead && (
                    <div className="rounded-3xl border border-[#244D3D]/20 bg-white p-6 shadow-md">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#244D3D]/10 pb-4">
                        <div>
                          <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                            {selectedLead.fullName}
                          </h3>
                          <p className="text-xs text-[#202A25]/75">
                            {selectedLead.mobileNumber} · {selectedLead.email || "No email"} ·{" "}
                            {selectedLead.city} · Lang: {selectedLead.preferredLanguage}
                          </p>
                          <p className="mt-1 text-[11px] text-[#202A25]/60">
                            Source: {selectedLead.leadSourceCode} · Landing: {selectedLead.landingPage || "/"} ·
                            UTM: {selectedLead.utmSource || "-"} / {selectedLead.utmCampaign || "-"}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={buildWhatsAppUrl(
                              selectedLead.mobileNumber,
                              `Hello ${selectedLead.fullName}, thank you for contacting us regarding ${selectedLead.wellnessGoal}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#244D3D] px-4 py-2 text-xs font-semibold text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#D8B58A]" />
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => mutateLead(selectedLead.id, { action: "delete" }, "Lead deleted")}
                            className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-2 text-xs text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedLead(null)}
                            className="rounded-full bg-[#F8F5ED] px-3 py-2 text-xs font-semibold"
                          >
                            Close
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-6 md:grid-cols-2">
                        <div className="space-y-4">
                          <div>
                            <label className="mb-1 block text-xs font-semibold text-[#244D3D]">
                              Update Lead Status
                            </label>
                            <select
                              value={selectedLead.status}
                              onChange={(e) =>
                                mutateLead(
                                  selectedLead.id,
                                  { action: "status", status: e.target.value },
                                  "Lead status updated"
                                )
                              }
                              className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3 py-2 text-xs font-semibold"
                            >
                              {LEAD_STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="block text-xs font-semibold text-[#244D3D]">
                              Add Internal Note
                            </label>
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Call summary, food preferences, or coach notes..."
                              className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!noteDraft.trim()) return;
                                mutateLead(selectedLead.id, { action: "note", note: noteDraft }, "Note saved");
                                setNoteDraft("");
                              }}
                              className="rounded-full bg-[#244D3D] px-4 py-1.5 text-xs font-semibold text-white"
                            >
                              Save Note
                            </button>
                          </div>

                          <div className="space-y-2 border-t border-[#244D3D]/10 pt-3">
                            <label className="block text-xs font-semibold text-[#244D3D]">
                              Schedule Follow-Up
                            </label>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <input
                                type="datetime-local"
                                value={followUpDate}
                                onChange={(e) => setFollowUpDate(e.target.value)}
                                className="rounded-xl border border-[#244D3D]/20 px-2.5 py-2 text-xs"
                              />
                              <input
                                type="text"
                                placeholder="Topic (e.g. Discovery call)"
                                value={followUpTopic}
                                onChange={(e) => setFollowUpTopic(e.target.value)}
                                className="rounded-xl border border-[#244D3D]/20 px-2.5 py-2 text-xs"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                if (!followUpDate) return;
                                mutateLead(
                                  selectedLead.id,
                                  {
                                    action: "followUp",
                                    scheduledAtUtc: new Date(followUpDate).toISOString(),
                                    topic: followUpTopic,
                                  },
                                  "Follow-up scheduled"
                                );
                                setFollowUpDate("");
                                setFollowUpTopic("");
                              }}
                              className="rounded-full bg-[#D8B58A] px-4 py-1.5 text-xs font-semibold text-[#202A25]"
                            >
                              Schedule Follow-Up
                            </button>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#244D3D]">
                              Follow-Ups & Outcomes
                            </h4>
                            <div className="mt-2 space-y-2">
                              {selectedLead.followUps.length === 0 && (
                                <p className="text-xs text-[#202A25]/60">No follow-ups scheduled yet.</p>
                              )}
                              {selectedLead.followUps.map((f) => (
                                <div key={f.id} className="rounded-xl bg-[#F8F5ED] p-3 text-xs">
                                  <p className="font-semibold text-[#244D3D]">
                                    {new Date(f.scheduledAtUtc).toLocaleString()} · {f.topic}
                                  </p>
                                  {f.isCompleted ? (
                                    <p className="mt-1 text-emerald-800">Outcome: {f.outcome}</p>
                                  ) : (
                                    <div className="mt-2 flex gap-2">
                                      <input
                                        type="text"
                                        placeholder="Record outcome..."
                                        value={outcomeDraft}
                                        onChange={(e) => setOutcomeDraft(e.target.value)}
                                        className="flex-1 rounded-lg border border-[#244D3D]/20 bg-white px-2 py-1 text-xs"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (!outcomeDraft.trim()) return;
                                          mutateLead(
                                            selectedLead.id,
                                            { action: "followUpOutcome", followUpId: f.id, outcome: outcomeDraft },
                                            "Outcome recorded"
                                          );
                                          setOutcomeDraft("");
                                        }}
                                        className="rounded-lg bg-[#244D3D] px-2.5 py-1 text-white"
                                      >
                                        Complete
                                      </button>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#244D3D]">
                              Activity Timeline
                            </h4>
                            <div className="mt-2 max-h-56 space-y-2 overflow-y-auto">
                              {selectedLead.activities.map((a) => (
                                <div key={a.id} className="rounded-xl border border-[#244D3D]/10 p-2.5 text-xs">
                                  <p className="font-semibold text-[#244D3D]">{a.summary}</p>
                                  {a.internalNote && <p className="mt-0.5 text-[#202A25]/80">{a.internalNote}</p>}
                                  <p className="mt-1 text-[10px] text-[#202A25]/55">
                                    {a.performedByName} · {new Date(a.createdAtUtc).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. CONSULTATIONS & AVAILABILITY */}
              {tab === "consultations" && availability && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                      Coach Availability & Fee Settings
                    </h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-4">
                      <div>
                        <label className="mb-1 block text-xs font-semibold">Start Hour (IST)</label>
                        <input
                          type="time"
                          value={availability.startHourIst}
                          onChange={(e) =>
                            setAvailability({ ...availability, startHourIst: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold">End Hour (IST)</label>
                        <input
                          type="time"
                          value={availability.endHourIst}
                          onChange={(e) =>
                            setAvailability({ ...availability, endHourIst: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold">Duration (mins)</label>
                        <input
                          type="number"
                          value={availability.slotDurationMinutes}
                          onChange={(e) =>
                            setAvailability({
                              ...availability,
                              slotDurationMinutes: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold">Consultation Fee (INR)</label>
                        <input
                          type="number"
                          value={availability.consultationFeeInr}
                          onChange={(e) =>
                            setAvailability({
                              ...availability,
                              consultationFeeInr: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => saveCms("availability", availability, "Availability settings updated")}
                      className="mt-4 rounded-full bg-[#244D3D] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Save Availability
                    </button>
                  </div>

                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h3 className="font-editorial text-xl font-semibold text-[#244D3D]">
                      Booked Consultations ({consultations.length})
                    </h3>
                    <div className="mt-4 space-y-3">
                      {consultations.length === 0 && (
                        <p className="text-xs text-[#202A25]/65">No consultations booked yet.</p>
                      )}
                      {consultations.map((c) => (
                        <div
                          key={c.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#244D3D]/10 p-4 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-[#244D3D]">
                              {c.clientName} ({c.mobileNumber})
                            </p>
                            <p className="text-[#202A25]/70">
                              {c.consultationType} · {new Date(c.scheduledStartUtc).toLocaleString()}
                            </p>
                          </div>
                          <select
                            value={c.status}
                            onChange={(e) =>
                              saveCms(
                                "consultationStatus",
                                { id: c.id, status: e.target.value },
                                "Consultation status updated"
                              )
                            }
                            className="rounded-lg border border-[#244D3D]/20 px-2.5 py-1.5 font-semibold"
                          >
                            {["Confirmed", "Rescheduled", "Completed", "Cancelled"].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. PROGRAMS CMS */}
              {tab === "programs" && (
                <div className="space-y-4">
                  {programs.map((prog, index) => (
                    <div key={prog.id} className="rounded-2xl border border-[#244D3D]/10 bg-white p-5">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={prog.title}
                          onChange={(e) => {
                            const next = [...programs];
                            next[index] = { ...prog, title: e.target.value };
                            setPrograms(next);
                          }}
                          className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-sm font-semibold"
                        />
                        <input
                          type="text"
                          value={prog.durationText}
                          onChange={(e) => {
                            const next = [...programs];
                            next[index] = { ...prog, durationText: e.target.value };
                            setPrograms(next);
                          }}
                          className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                        />
                        <textarea
                          rows={2}
                          value={prog.shortDescription}
                          onChange={(e) => {
                            const next = [...programs];
                            next[index] = { ...prog, shortDescription: e.target.value };
                            setPrograms(next);
                          }}
                          className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <label className="flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            checked={prog.isPublished}
                            onChange={(e) => {
                              const next = [...programs];
                              next[index] = { ...prog, isPublished: e.target.checked };
                              setPrograms(next);
                            }}
                          />
                          Published on Public Site
                        </label>
                        <button
                          type="button"
                          onClick={() => saveCms("program", prog, `Saved ${prog.title}`)}
                          className="rounded-full bg-[#244D3D] px-4 py-1.5 text-xs font-semibold text-white"
                        >
                          Save Program
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 5. COACH PROFILE CMS */}
              {tab === "coach" && coachProfile && (
                <div className="space-y-4 rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                  <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                    Coach Profile & Credentials
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      value={coachProfile.displayName}
                      onChange={(e) => setCoachProfile({ ...coachProfile, displayName: e.target.value })}
                      placeholder="Coach Display Name"
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={coachProfile.title}
                      onChange={(e) => setCoachProfile({ ...coachProfile, title: e.target.value })}
                      placeholder="Title"
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={3}
                      value={coachProfile.introduction}
                      onChange={(e) => setCoachProfile({ ...coachProfile, introduction: e.target.value })}
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                    />
                    <textarea
                      rows={2}
                      value={coachProfile.philosophy}
                      onChange={(e) => setCoachProfile({ ...coachProfile, philosophy: e.target.value })}
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={coachProfile.coachingApproach}
                      onChange={(e) =>
                        setCoachProfile({ ...coachProfile, coachingApproach: e.target.value })
                      }
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={coachProfile.certifications.join(" | ")}
                      onChange={(e) =>
                        setCoachProfile({
                          ...coachProfile,
                          certifications: e.target.value.split("|").map((s) => s.trim()).filter(Boolean),
                        })
                      }
                      placeholder="Certifications separated by |"
                      className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={coachProfile.isPlaceholder}
                      onChange={(e) =>
                        setCoachProfile({ ...coachProfile, isPlaceholder: e.target.checked })
                      }
                    />
                    Display &ldquo;Placeholder Image&rdquo; label until final portrait is uploaded
                  </label>
                  <button
                    type="button"
                    onClick={() => saveCms("coachProfile", coachProfile, "Coach profile updated")}
                    className="rounded-full bg-[#244D3D] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Save Coach Profile
                  </button>
                </div>
              )}

              {/* 6. BLOGS CMS */}
              {tab === "blogs" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">
                      Publish New Wellness Article
                    </h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Article Title"
                        value={newBlog.title}
                        onChange={(e) =>
                          setNewBlog({
                            ...newBlog,
                            title: e.target.value,
                            slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                          })
                        }
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Category"
                        value={newBlog.categoryName}
                        onChange={(e) => setNewBlog({ ...newBlog, categoryName: e.target.value })}
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Short Excerpt"
                        value={newBlog.excerpt}
                        onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                      />
                      <textarea
                        rows={4}
                        placeholder="Article Content"
                        value={newBlog.contentMarkdown}
                        onChange={(e) => setNewBlog({ ...newBlog, contentMarkdown: e.target.value })}
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!newBlog.title.trim()) return;
                        saveCms("blog", newBlog, "Blog article published");
                      }}
                      className="mt-3 rounded-full bg-[#244D3D] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Publish Article
                    </button>
                  </div>

                  <div className="grid gap-3">
                    {blogs.map((b) => (
                      <div key={b.id} className="flex items-center justify-between rounded-2xl bg-white p-4 text-xs">
                        <div>
                          <p className="font-semibold text-[#244D3D]">{b.title}</p>
                          <p className="text-[#202A25]/65">{b.categoryName} · /blogs/{b.slug}</p>
                        </div>
                        <span className="rounded-full bg-[#A8BFA3]/25 px-3 py-1 font-semibold text-[#244D3D]">
                          {b.isPublished ? "Published" : "Draft"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. TESTIMONIALS CMS (CONSENT GATED) */}
              {tab === "testimonials" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">
                      Add Verified Client Testimonial (Explicit Consent Required)
                    </h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Client Name (with consent)"
                        value={newTestimonial.clientName}
                        onChange={(e) =>
                          setNewTestimonial({ ...newTestimonial, clientName: e.target.value })
                        }
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Program Tag"
                        value={newTestimonial.programTag}
                        onChange={(e) =>
                          setNewTestimonial({ ...newTestimonial, programTag: e.target.value })
                        }
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                      <textarea
                        rows={3}
                        placeholder="Genuine Client Feedback Quote"
                        value={newTestimonial.quote}
                        onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                      />
                      <input
                        type="url"
                        placeholder="Optional Video Testimonial URL"
                        value={newTestimonial.videoUrl}
                        onChange={(e) => setNewTestimonial({ ...newTestimonial, videoUrl: e.target.value })}
                        className="rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs sm:col-span-2"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newTestimonial.hasExplicitConsent}
                          onChange={(e) =>
                            setNewTestimonial({
                              ...newTestimonial,
                              hasExplicitConsent: e.target.checked,
                              isPublished: e.target.checked ? newTestimonial.isPublished : false,
                            })
                          }
                        />
                        Written client consent on file
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          disabled={!newTestimonial.hasExplicitConsent}
                          checked={newTestimonial.isPublished}
                          onChange={(e) =>
                            setNewTestimonial({ ...newTestimonial, isPublished: e.target.checked })
                          }
                        />
                        Publish publicly
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!newTestimonial.clientName.trim() || !newTestimonial.quote.trim()) return;
                        saveCms("testimonial", newTestimonial, "Testimonial saved");
                      }}
                      className="mt-4 rounded-full bg-[#244D3D] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Save Testimonial
                    </button>
                  </div>

                  {testimonials.map((t) => (
                    <div key={t.id} className="rounded-2xl bg-white p-4 text-xs">
                      <p className="font-semibold text-[#244D3D]">
                        {t.clientName} · {t.programTag}
                      </p>
                      <p className="mt-1 text-[#202A25]/80">&ldquo;{t.quote}&rdquo;</p>
                    </div>
                  ))}
                </div>
              )}

              {/* 8. GALLERY CMS */}
              {tab === "gallery" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {gallery.map((g, idx) => (
                    <div key={g.id} className="rounded-2xl border border-[#244D3D]/10 bg-white p-4 text-xs">
                      <input
                        type="text"
                        value={g.title}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = { ...g, title: e.target.value };
                          setGallery(next);
                        }}
                        className="w-full rounded-lg border border-[#244D3D]/20 px-3 py-1.5 font-semibold"
                      />
                      <input
                        type="text"
                        value={g.imageUrl}
                        onChange={(e) => {
                          const next = [...gallery];
                          next[idx] = { ...g, imageUrl: e.target.value };
                          setGallery(next);
                        }}
                        className="mt-2 w-full rounded-lg border border-[#244D3D]/20 px-3 py-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => saveCms("gallery", g, "Gallery item updated")}
                        className="mt-3 rounded-full bg-[#244D3D] px-4 py-1.5 font-semibold text-white"
                      >
                        Save
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* 9. BRAND, SEO, INTEGRATIONS & E-COMMERCE SETTINGS */}
              {tab === "settings" && brandConfig && (
                <div className="space-y-6 rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                  <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                    Centralized Brand, Contact, SEO & Integration Settings
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Brand Name</label>
                      <input
                        type="text"
                        value={brandConfig.brandName}
                        onChange={(e) => setBrandConfig({ ...brandConfig, brandName: e.target.value })}
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">WhatsApp Business Number</label>
                      <input
                        type="text"
                        value={brandConfig.whatsAppNumber}
                        onChange={(e) =>
                          setBrandConfig({ ...brandConfig, whatsAppNumber: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Support Email</label>
                      <input
                        type="email"
                        value={brandConfig.supportEmail}
                        onChange={(e) =>
                          setBrandConfig({ ...brandConfig, supportEmail: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Phone Display</label>
                      <input
                        type="text"
                        value={brandConfig.phoneDisplay}
                        onChange={(e) =>
                          setBrandConfig({ ...brandConfig, phoneDisplay: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">GA4 Measurement ID</label>
                      <input
                        type="text"
                        placeholder="G-XXXXXXXXXX"
                        value={brandConfig.ga4MeasurementId}
                        onChange={(e) =>
                          setBrandConfig({ ...brandConfig, ga4MeasurementId: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Meta Pixel ID</label>
                      <input
                        type="text"
                        placeholder="Pixel ID (Never receives BMI/PII)"
                        value={brandConfig.metaPixelId}
                        onChange={(e) => setBrandConfig({ ...brandConfig, metaPixelId: e.target.value })}
                        className="w-full rounded-xl border border-[#244D3D]/20 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 rounded-2xl bg-[#F8F5ED] p-4 text-xs sm:grid-cols-3">
                    <div>
                      <span className="font-semibold text-[#244D3D]">Razorpay Payments:</span>{" "}
                      {brandConfig.razorpayConfigured ? "Configured" : "Pending Merchant Keys"}
                    </div>
                    <div>
                      <span className="font-semibold text-[#244D3D]">SMTP Mailer:</span>{" "}
                      {brandConfig.smtpConfigured ? "Configured" : "Pending SMTP Env"}
                    </div>
                    <div>
                      <span className="font-semibold text-[#244D3D]">WhatsApp Cloud API:</span>{" "}
                      {brandConfig.whatsAppCloudApiConfigured ? "Configured" : "Click-to-Chat Active"}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={brandConfig.ecommerceEnabled}
                      onChange={(e) =>
                        setBrandConfig({ ...brandConfig, ecommerceEnabled: e.target.checked })
                      }
                    />
                    Enable Paid Programs & Checkout Module (recommended only after Razorpay credentials are set)
                  </label>

                  <button
                    type="button"
                    onClick={() => saveCms("brandConfig", brandConfig, "Brand & SEO settings saved")}
                    className="rounded-full bg-[#244D3D] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Save All Settings
                  </button>
                </div>
              )}

              {/* 10. USERS & AUDIT LOGS */}
              {tab === "audit" && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">
                      Admin Users & Role-Based Access
                    </h2>
                    <div className="mt-3 space-y-2 text-xs">
                      {adminUsers.map((u) => (
                        <div key={u.id} className="flex items-center justify-between rounded-xl bg-[#F8F5ED] p-3">
                          <span>
                            <strong>{u.fullName}</strong> ({u.email})
                          </span>
                          <span className="rounded-full bg-[#244D3D] px-3 py-0.5 font-semibold text-white">
                            {u.role}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-6">
                    <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">
                      Recent Security & Admin Audit Logs
                    </h2>
                    <div className="mt-3 max-h-96 space-y-2 overflow-y-auto text-xs">
                      {auditLogs.map((log) => (
                        <div key={log.id} className="flex flex-wrap justify-between gap-2 rounded-xl border border-[#244D3D]/10 p-3">
                          <div>
                            <span className="font-semibold text-[#244D3D]">{log.action}</span> · {log.entityType}{" "}
                            {log.detailsSummary && `(${log.detailsSummary})`}
                          </div>
                          <span className="text-[#202A25]/60">
                            {log.actorEmail} · {new Date(log.createdAtUtc).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
