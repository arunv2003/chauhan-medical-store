"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Navigation } from "lucide-react";
import { SITE_DATA } from "@/data";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 10 || !message.trim()) {
      setError("Please enter your name, a valid 10-digit phone number, and your message.");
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
            Visit or Contact {SITE_DATA.store.name}
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Have a question about medicine availability or healthcare products?
            Reach out to our Paremnagar, Kasia pharmacy team.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Store Address</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_DATA.store.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Phone Number</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {SITE_DATA.store.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Email Address</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_DATA.store.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Business Hours</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {SITE_DATA.store.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-sky-50 to-emerald-50 p-6 text-center shadow-sm">
              <MapPin className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-2 text-base font-bold text-slate-900">
                Paremnagar, Kasia, Kushinagar (UP)
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Interactive map location for Chauhan Medical Store
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                <Navigation className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
              <h2 className="text-xl font-extrabold text-slate-900">
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                We respond promptly during store hours (8:00 AM – 10:00 PM).
              </p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    Message Received!
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Thank you, {name}. Our pharmacist team in Paremnagar will
                    assist you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Message / Medicine Inquiry *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your query or list medicines needed..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-sky-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700"
                  >
                    <Send className="h-4 w-4" />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
