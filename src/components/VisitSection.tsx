"use client";

import { useState, FormEvent } from "react";
import { MapPin, Clock, Navigation, Send, CheckCircle2, PhoneCall } from "lucide-react";

export default function VisitSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [medicineNote, setMedicineNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="visit" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Store Location & Info Card */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
              Visit Our Pharmacy
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Find Chauhan Medical Store in Paremnagar, Kasia
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Conveniently located in Paremnagar, Kasia, serving families across
              Kushinagar district with genuine medicines and caring guidance.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Store Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    Chauhan Medical Store
                    <br />
                    Paremnagar, Kasia, District Kushinagar
                    <br />
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">
                    Monday – Sunday: 8:00 AM – 10:00 PM
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-emerald-700">
                    Open all 7 days for your family&apos;s healthcare needs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    In-Store Counter Support
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">
                    Walk in with your prescription or ask our pharmacist for OTC &amp;
                    wellness guidance.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Paremnagar+Kasia+Kushinagar+Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
                >
                  <Navigation className="h-4 w-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Medicine Availability Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">
                Check Medicine Availability
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Planning to visit? Note down the medicines or health products you
                need before coming to our Paremnagar counter.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="mt-3 text-lg font-bold text-slate-900">
                    Inquiry Noted!
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Thank you, <span className="font-semibold">{name}</span>. Please
                    visit Chauhan Medical Store at Paremnagar, Kasia, Kushinagar with
                    your prescription for quick counter pickup.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMedicineNote("");
                    }}
                    className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Submit Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Rajesh Kumar"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +91 98XXXXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">
                      Medicines / Category Needed
                    </label>
                    <textarea
                      rows={4}
                      value={medicineNote}
                      onChange={(e) => setMedicineNote(e.target.value)}
                      placeholder="List medicine names, health devices, or baby care items..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <Send className="h-4 w-4" />
                    Send Availability Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
