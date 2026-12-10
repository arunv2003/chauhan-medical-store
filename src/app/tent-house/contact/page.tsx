import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react";
import { GROUP_CONTACT } from "@/data/tentHouseData";

export default function TentContactPage() {
  return (
    <div className="bg-[#fffbeb] py-12 text-[#451a03] sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-amber-200 bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-flex rounded-full bg-[#7f1d1d] px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
            Contact Tent House
          </span>
          <h1 className="mt-3 text-3xl font-extrabold">
            Contact Chauhan Tent House
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Visit our Paremnagar, Kasia office or message us on WhatsApp to
            check wedding date availability.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#fffbeb] p-5">
              <MapPin className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-bold">Office Address</h2>
              <p className="mt-1 text-xs text-slate-700">{GROUP_CONTACT.address}</p>
            </div>
            <div className="rounded-2xl bg-[#fffbeb] p-5">
              <Clock className="h-5 w-5 text-[#7f1d1d]" />
              <h2 className="mt-2 text-sm font-bold">Booking Hours</h2>
              <p className="mt-1 text-xs text-slate-700">
                {GROUP_CONTACT.tentHouse.hours}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-5">
              <Phone className="h-5 w-5 text-amber-700" />
              <h2 className="mt-2 text-sm font-bold">Phone</h2>
              <p className="mt-1 text-sm font-bold">
                {GROUP_CONTACT.tentHouse.phone}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-5">
              <Mail className="h-5 w-5 text-amber-700" />
              <h2 className="mt-2 text-sm font-bold">Email</h2>
              <p className="mt-1 text-xs font-semibold">
                {GROUP_CONTACT.tentHouse.email}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tent-house/booking"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-extrabold text-[#451a03] hover:bg-amber-400"
            >
              <Calendar className="h-4 w-4" />
              Booking Enquiry Form
            </Link>
            <a
              href={`https://wa.me/${GROUP_CONTACT.tentHouse.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Tent House
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
