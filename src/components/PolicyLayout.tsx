import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PolicySection {
  heading: string;
  body: string;
}

export default function PolicyLayout({
  title,
  updatedAt,
  intro,
  sections,
}: {
  title: string;
  updatedAt: string;
  intro: string;
  sections: PolicySection[];
}) {
  return (
    <div className="bg-slate-50 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
            Last Updated: {updatedAt}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{intro}</p>

          <div className="mt-8 space-y-7 border-t border-slate-100 pt-8">
            {sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
