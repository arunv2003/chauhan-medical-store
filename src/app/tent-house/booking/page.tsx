"use client";

import React, { useState } from "react";
import { Calendar, Users, CheckCircle2, MessageCircle, Send, Loader2 } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";
import { submitEnquiry } from "@/lib/submitEnquiry";

const EVENT_TYPES = [
  "Wedding & Reception",
  "Haldi / Mehndi / Engagement",
  "German Hanger / VIP Tent",
  "Birthday / Anniversary Party",
  "Corporate / School Function",
  "Religious / Festival Event",
];

const GUEST_COUNTS = [
  "100 – 250 Guests",
  "250 – 500 Guests",
  "500 – 1,000 Guests",
  "1,000 – 2,000+ Guests",
];

export default function TentBookingPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState(GUEST_COUNTS[1]);
  const [venue, setVenue] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!name.trim() || phone.trim().length < 10 || !eventDate) {
      setError(
        "Please enter your full name, a valid 10-digit phone number, and select an event date."
      );
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        enquiryType: "Tent House Booking Enquiry",
        name: name.trim(),
        phone: phone.trim(),
        serviceOrProduct: eventType,
        message: notes.trim() || `Booking enquiry for ${eventType} on ${eventDate}`,
        website: honeypot,
        additionalFields: {
          "Event Date": eventDate,
          "Event Type": eventType,
          "Guest Count": guestCount,
          "Event Venue / Location": venue.trim() || "Not provided",
        },
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your booking enquiry right now. Please try again or use WhatsApp Direct."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Chauhan Tent House! Event Enquiry:\nName: ${name || "Customer"}\nPhone: ${phone}\nEvent Type: ${eventType}\nDate: ${eventDate}\nGuests: ${guestCount}\nVenue: ${venue}`
  );

  return (
    <div className="bg-[#fffbeb] py-8 text-[#451a03] sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-[#451a03] sm:text-3xl">
            Book Chauhan Tent House for Your Event
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Select your event date, celebration type, and expected guest count.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="mt-3 text-xl font-extrabold text-slate-900">
                Booking Enquiry Recorded!
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Thank you, <strong>{name}</strong>. Your enquiry for{" "}
                <strong>{eventType}</strong> on <strong>{eventDate}</strong> (
                {guestCount}) is ready. You can also send this directly on
                WhatsApp for instant confirmation.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700"
                >
                  New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#451a03]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-amber-200 px-4 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#451a03]">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-xl border border-amber-200 px-4 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="flex items-center gap-1 text-xs font-bold uppercase text-[#451a03]">
                    <Calendar className="h-3.5 w-3.5 text-[#7f1d1d]" /> Event Date *
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-amber-200 px-3 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#451a03]">
                    Event Type
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1 text-xs font-bold uppercase text-[#451a03]">
                    <Users className="h-3.5 w-3.5 text-[#7f1d1d]" /> Guest Count
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                  >
                    {GUEST_COUNTS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#451a03]">
                  Event Venue / Location
                </label>
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Paremnagar, Kasia, Kushinagar"
                  className="mt-1.5 w-full rounded-xl border border-amber-200 px-4 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#451a03]">
                  Requirements (Tent, Mandap, Catering, DJ, LED Wall...)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your requirements..."
                  className="mt-1.5 w-full rounded-xl border border-amber-200 px-4 py-2.5 text-sm outline-none focus:border-[#7f1d1d]"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#7f1d1d] px-6 py-3 text-sm font-bold text-amber-100 hover:bg-[#5f1313] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Booking Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Booking Enquiry
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Direct
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
