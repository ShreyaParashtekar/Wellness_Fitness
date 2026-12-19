"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Clock, MessageCircle, RefreshCw, XCircle } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { captureAndGetAttribution, trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import type { AvailableSlot, Consultation, WellnessGoal } from "@/types/wellness";

const CONSULTATION_TYPES = [
  "Discovery Wellness Consultation (1-on-1)",
  "Weight Loss Goal Planning Session",
  "Healthy Weight Gain Strategy Session",
  "Fitness & Lifestyle Routine Review",
];

function getDefaultDateString(): string {
  const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
  // If Sunday (0), advance to Monday
  if (d.getUTCDay() === 0) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function ConsultationBookingWidget({ manageToken }: { manageToken?: string }) {
  const { brand, lang, t, pt } = useApp();
  const [selectedDate, setSelectedDate] = useState(getDefaultDateString);
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [consultationType, setConsultationType] = useState(CONSULTATION_TYPES[0]);

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [wellnessGoal, setWellnessGoal] = useState<WellnessGoal>("GeneralWellness");
  const [clientNotes, setClientNotes] = useState("");
  const [consentToContact, setConsentToContact] = useState(false);
  const [whatsAppOptIn, setWhatsAppOptIn] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<Consultation | null>(null);
  const [managedBooking, setManagedBooking] = useState<Consultation | null>(null);

  const loadSlots = async (date: string) => {
    setLoadingSlots(true);
    setSelectedSlot(null);
    try {
      const res = await fetch(`/api/consultations/slots?date=${encodeURIComponent(date)}`);
      const json = await res.json();
      if (json.success) setSlots(json.data || []);
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    loadSlots(selectedDate);
  }, [selectedDate]);

  useEffect(() => {
    if (!manageToken) return;
    fetch(`/api/consultations?token=${encodeURIComponent(manageToken)}`)
      .then((r) => r.json())
      .then((j) => {
        if (j.success) setManagedBooking(j.data);
      });
  }, [manageToken]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setError("Please select an available time slot.");
      return;
    }
    if (!consentToContact) {
      setError("Please consent to be contacted to confirm your booking.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const attr = captureAndGetAttribution();
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          mobileNumber,
          email: email || undefined,
          city,
          preferredLanguage: lang,
          wellnessGoal,
          consultationType,
          scheduledStartUtc: selectedSlot.startUtc,
          clientNotes: clientNotes || undefined,
          consentToContact: true,
          whatsAppOptIn,
          ...attr,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || "Could not complete booking.");
        await loadSlots(selectedDate);
        return;
      }
      setConfirmed(json.data);
      trackConversionEvent("consultation_booked", { source: "booking_page" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleManageAction = async (action: "cancel" | "reschedule") => {
    if (!managedBooking) return;
    if (action === "reschedule" && !selectedSlot) {
      setError("Select a new available date and slot below before rescheduling.");
      return;
    }
    const res = await fetch("/api/consultations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        token: managedBooking.manageToken,
        newStartUtc: selectedSlot?.startUtc,
      }),
    });
    const json = await res.json();
    if (json.success) {
      setManagedBooking(json.data);
      await loadSlots(selectedDate);
    } else {
      setError(json.message);
    }
  };

  const activeConfirmation = confirmed || managedBooking;

  if (confirmed) {
    const manageHref = `/book-consultation?token=${confirmed.manageToken}`;
    return (
      <div className="rounded-3xl border border-[#A8BFA3]/50 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-3 text-[#244D3D]">
          <CheckCircle2 className="h-8 w-8" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3D]/70">
              {pt.bookingPage.confirmedEyebrow}
            </p>
            <h3 className="font-editorial text-2xl font-semibold">
              {pt.bookingPage.confirmedTitlePrefix} {confirmed.clientName}
            </h3>
          </div>
        </div>
        <div className="mt-6 grid gap-4 rounded-2xl bg-[#F8F5ED] p-5 text-sm sm:grid-cols-3">
          <div>
            <span className="block text-xs text-[#202A25]/65">{pt.bookingPage.typeLabel}</span>
            <span className="font-semibold text-[#244D3D]">{confirmed.consultationType}</span>
          </div>
          <div>
            <span className="block text-xs text-[#202A25]/65">{pt.bookingPage.timeLabel}</span>
            <span className="font-semibold text-[#244D3D]">
              {new Date(confirmed.scheduledStartUtc).toLocaleString()}
            </span>
          </div>
          <div>
            <span className="block text-xs text-[#202A25]/65">{pt.bookingPage.feeLabel}</span>
            <span className="font-semibold text-[#244D3D]">
              {confirmed.feeInr === 0 ? pt.bookingPage.complimentary : `₹${confirmed.feeInr}`}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppUrl(
              brand.whatsAppNumber,
              `Hello, I just booked a ${confirmed.consultationType} for ${new Date(confirmed.scheduledStartUtc).toLocaleString()}. Looking forward to speaking!`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4 text-[#D8B58A]" />
            {pt.bookingPage.shareWhatsapp}
          </a>
          <a
            href={manageHref}
            className="rounded-full border border-[#244D3D]/20 px-5 py-3 text-sm font-medium text-[#244D3D] hover:bg-[#F8F5ED]"
          >
            {pt.bookingPage.manageLink}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {activeConfirmation && (
        <div className="rounded-3xl border border-[#D8B58A] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="rounded-full bg-[#A8BFA3]/30 px-3 py-1 text-xs font-semibold text-[#244D3D]">
                Status: {activeConfirmation.status}
              </span>
              <h3 className="font-editorial mt-2 text-xl font-semibold text-[#244D3D]">
                Manage Booking for {activeConfirmation.clientName}
              </h3>
              <p className="text-sm text-[#202A25]/75">
                {activeConfirmation.consultationType} ·{" "}
                {new Date(activeConfirmation.scheduledStartUtc).toLocaleString()}
              </p>
            </div>
            {activeConfirmation.status !== "Cancelled" && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleManageAction("reschedule")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#244D3D] px-4 py-2 text-xs font-semibold text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Reschedule to Selected Slot
                </button>
                <button
                  type="button"
                  onClick={() => handleManageAction("cancel")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Cancel Booking
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-3xl border border-[#244D3D]/10 bg-white p-6 shadow-sm lg:col-span-5">
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
              <Calendar className="h-4 w-4 text-[#D8B58A]" />
              {pt.bookingPage.step1Label}
            </label>
            <select
              value={consultationType}
              onChange={(e) => setConsultationType(e.target.value)}
              className="mb-4 w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
            >
              {CONSULTATION_TYPES.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>

            <input
              type="date"
              value={selectedDate}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full min-w-0 rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-base font-medium sm:text-sm"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
              <Clock className="h-4 w-4 text-[#D8B58A]" />
              {pt.bookingPage.step2Label}
            </label>

            {loadingSlots ? (
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="h-10 animate-pulse rounded-xl bg-[#F8F5ED]" />
                ))}
              </div>
            ) : slots.length === 0 ? (
              <p className="rounded-2xl bg-[#F8F5ED] p-4 text-xs text-[#202A25]/75">
                {pt.bookingPage.noSlots}
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {slots.map((slot) => {
                  const isSelected = selectedSlot?.startUtc === slot.startUtc;
                  return (
                    <button
                      key={slot.startUtc}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        !slot.isAvailable
                          ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through"
                          : isSelected
                          ? "border-[#244D3D] bg-[#244D3D] text-white"
                          : "border-[#244D3D]/20 bg-[#F8F5ED]/60 text-[#244D3D] hover:border-[#244D3D]"
                      }`}
                    >
                      {slot.displayTimeLocal}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={handleBook}
          className="rounded-3xl border border-[#244D3D]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
            {pt.bookingPage.step3Title}
          </h3>
          <p className="mt-1 text-xs text-[#202A25]/70">
            {selectedSlot
              ? `${selectedDate} · ${selectedSlot.displayTimeLocal} (${
                  selectedSlot.feeInr === 0 ? pt.bookingPage.complimentary : `₹${selectedSlot.feeInr}`
                })`
              : pt.bookingPage.step2Label}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input
              required
              type="text"
              placeholder={`${t.form.fullName} *`}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="tel"
              placeholder={`${t.form.mobileNumber} *`}
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
            />
            <input
              type="email"
              placeholder={t.form.emailOptional}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="text"
              placeholder={`${t.form.city} *`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
            />
            <select
              value={wellnessGoal}
              onChange={(e) => setWellnessGoal(e.target.value as WellnessGoal)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm sm:col-span-2"
            >
              <option value="WeightLoss">{pt.goals.WeightLoss}</option>
              <option value="WeightGain">{pt.goals.WeightGain}</option>
              <option value="FitnessImprovement">{pt.goals.FitnessImprovement}</option>
              <option value="HealthyLifestyle">{pt.goals.HealthyLifestyle}</option>
              <option value="NutritionGuidance">{pt.goals.NutritionGuidance}</option>
              <option value="GeneralWellness">{pt.goals.GeneralWellness}</option>
            </select>
            <textarea
              rows={3}
              placeholder={t.form.messageOptional}
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
              className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm sm:col-span-2"
            />
          </div>

          <div className="mt-4 space-y-2 text-xs text-[#202A25]/80">
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={consentToContact}
                onChange={(e) => setConsentToContact(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#244D3D]"
              />
              <span>{pt.bookingPage.consentText}</span>
            </label>
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={whatsAppOptIn}
                onChange={(e) => setWhatsAppOptIn(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#244D3D]"
              />
              <span>{pt.bookingPage.whatsappOptIn}</span>
            </label>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !selectedSlot}
            className="mt-6 w-full rounded-full bg-[#244D3D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3a2e] disabled:opacity-50"
          >
            {submitting ? pt.bookingPage.confirming : pt.bookingPage.confirmBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
