import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function PharmaContactPage() {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sky-200 bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
            Chauhan Pharma Contact
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
            Contact Chauhan Pharma
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Reach our pharmacy counter in Paremnagar, Kasia, Kushinagar for
            medicine availability and healthcare inquiries.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-sky-50/60 p-5">
              <MapPin className="h-5 w-5 text-sky-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900">Address</h2>
              <p className="mt-1 text-xs text-slate-600">{GROUP_CONTACT.address}</p>
            </div>
            <div className="rounded-2xl bg-sky-50/60 p-5">
              <Clock className="h-5 w-5 text-sky-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900">Store Hours</h2>
              <p className="mt-1 text-xs text-slate-600">
                {GROUP_CONTACT.pharma.hours}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50/60 p-5">
              <Phone className="h-5 w-5 text-emerald-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900">Phone</h2>
              <p className="mt-1 text-sm font-bold text-slate-800">
                {GROUP_CONTACT.pharma.phone}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50/60 p-5">
              <Mail className="h-5 w-5 text-emerald-600" />
              <h2 className="mt-2 text-sm font-bold text-slate-900">Email</h2>
              <p className="mt-1 text-xs font-semibold text-slate-800">
                {GROUP_CONTACT.pharma.email}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${GROUP_CONTACT.pharma.whatsappNumber}?text=Hello%20Chauhan%20Pharma%2C%20I%20want%20to%20enquire%20about%20medicines.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Chauhan Pharma
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Chauhan Group Contact Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
