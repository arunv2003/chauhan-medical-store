"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Navigation,
  Pill,
  Sparkles,
} from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function ContactGroupPage() {
  const [division, setDivision] = useState<"Chauhan Pharma" | "Chauhan Tent House">(
    "Chauhan Pharma"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 10 || !message.trim()) {
      setError("Please enter your name, a 10-digit phone number, and your message.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Get in Touch with Our Divisions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {GROUP_CONTACT.address}
          </p>
        </div>

        {/* Three Contact Cards: Common, Pharma, Tent House */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Common Group */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              CHAUHAN GROUP (Head Office)
            </h2>
            <div className="mt-4 space-y-2.5 text-xs text-slate-600">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" />
                <span>{GROUP_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-2 font-bold text-slate-800">
                <Phone className="h-4 w-4 text-slate-700" />
                {GROUP_CONTACT.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-700" />
                {GROUP_CONTACT.email}
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
            >
              <Navigation className="h-3.5 w-3.5" /> Open Google Maps
            </a>
          </div>

          {/* Chauhan Pharma */}
          <div className="rounded-3xl border border-sky-200 bg-sky-50/50 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sky-800">
              <Pill className="h-5 w-5" />
              <h2 className="text-lg font-extrabold">CHAUHAN PHARMA</h2>
            </div>
            <div className="mt-4 space-y-2.5 text-xs text-slate-700">
              <p className="flex items-center gap-2 font-bold">
                <Phone className="h-4 w-4 text-sky-600" />
                {GROUP_CONTACT.pharma.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky-600" />
                {GROUP_CONTACT.pharma.email}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-600" />
                {GROUP_CONTACT.pharma.hours}
              </p>
            </div>
            <a
              href={`https://wa.me/${GROUP_CONTACT.pharma.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Pharma
            </a>
          </div>

          {/* Chauhan Tent House */}
          <div className="rounded-3xl border border-amber-300 bg-[#fffbeb] p-6 shadow-sm">
            <div className="flex items-center gap-2 text-[#7f1d1d]">
              <Sparkles className="h-5 w-5" />
              <h2 className="text-lg font-extrabold">CHAUHAN TENT HOUSE</h2>
            </div>
            <div className="mt-4 space-y-2.5 text-xs text-[#451a03]">
              <p className="flex items-center gap-2 font-bold">
                <Phone className="h-4 w-4 text-[#7f1d1d]" />
                {GROUP_CONTACT.tentHouse.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#7f1d1d]" />
                {GROUP_CONTACT.tentHouse.email}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#7f1d1d]" />
                {GROUP_CONTACT.tentHouse.hours}
              </p>
            </div>
            <a
              href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#7f1d1d] px-4 py-2 text-xs font-bold text-amber-100 hover:bg-[#5f1313]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Tent House
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-xl font-extrabold text-slate-900">
            Send a Direct Enquiry
          </h2>
          {sent ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Enquiry Submitted for {division}!
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Thank you, {name}. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setPhone("");
                  setMessage("");
                }}
                className="mt-4 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">
                  Select Division
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  {(["Chauhan Pharma", "Chauhan Tent House"] as const).map(
                    (div) => (
                      <button
                        key={div}
                        type="button"
                        onClick={() => setDivision(div)}
                        className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                          division === div
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {div}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Mobile Number *"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                />
              </div>

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your medicine or event enquiry *"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
              />

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
              >
                <Send className="h-4 w-4" />
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
